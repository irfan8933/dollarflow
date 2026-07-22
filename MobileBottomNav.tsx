import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Order,
  OrderStatus,
  ExchangeRate,
  PaymentSetting,
  AppNotification,
  SupportTicket,
  SupportMessage,
  AdminActivityLog,
  UserProfile,
  CardType,
  PaymentMethod,
  TicketCategory,
} from '../types';
import {
  DEFAULT_EXCHANGE_RATE,
  DEFAULT_BKASH_SETTING,
  INITIAL_ORDERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_TICKETS,
  INITIAL_MESSAGES,
  INITIAL_LOGS,
  INITIAL_PROFILES,
} from '../lib/initialData';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { useAuth } from './AuthContext';

interface DataContextType {
  // Exchange Rate & Fees
  exchangeRate: ExchangeRate;
  updateExchangeRate: (data: Partial<ExchangeRate>) => Promise<void>;

  // Payment Settings (bKash)
  bkashSetting: PaymentSetting;
  updateBkashSetting: (data: Partial<PaymentSetting>) => Promise<void>;

  // Orders
  orders: Order[];
  createOrder: (orderData: {
    cardType: CardType;
    cardholderName: string;
    maskedCardIdentifier: string;
    usdAmount: number;
    senderPhone: string;
    transactionId: string;
    screenshotUrl?: string;
    userNotes?: string;
  }) => Promise<{ success: boolean; order?: Order; error?: string }>;
  
  updateOrderStatus: (
    orderId: string,
    newStatus: OrderStatus,
    note?: string,
    isUserVisible?: boolean
  ) => Promise<void>;

  verifyPayment: (orderId: string, isApproved: boolean, note?: string) => Promise<void>;

  checkDuplicateTransactionId: (txId: string) => boolean;

  // Support Tickets
  tickets: SupportTicket[];
  ticketMessages: SupportMessage[];
  createTicket: (subject: string, category: TicketCategory, initialMessage: string) => Promise<SupportTicket>;
  sendTicketMessage: (ticketId: string, message: string, attachmentUrl?: string) => Promise<void>;
  updateTicketStatus: (ticketId: string, status: SupportTicket['status']) => Promise<void>;

  // Notifications
  notifications: AppNotification[];
  markNotificationRead: (notifId: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  sendNotification: (userId: string, title: string, message: string, link?: string, type?: AppNotification['type']) => Promise<void>;

  // Admin Logs & User Management
  activityLogs: AdminActivityLog[];
  allUsers: UserProfile[];
  updateUserStatus: (userId: string, status: UserProfile['account_status']) => Promise<void>;

  // Helpers
  calculateTotals: (usd: number) => {
    usdAmount: number;
    exchangeRate: number;
    subtotalBdt: number;
    serviceFeeBdt: number;
    totalBdt: number;
  };
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const KEYS = {
  RATE: 'dollarflow_exchange_rate',
  BKASH: 'dollarflow_bkash_setting',
  ORDERS: 'dollarflow_orders',
  NOTIFS: 'dollarflow_notifications',
  TICKETS: 'dollarflow_tickets',
  MSGS: 'dollarflow_messages',
  LOGS: 'dollarflow_activity_logs',
  PROFILES: 'dollarflow_all_profiles',
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();

  const [exchangeRate, setExchangeRate] = useState<ExchangeRate>(() => {
    const saved = localStorage.getItem(KEYS.RATE);
    return saved ? JSON.parse(saved) : DEFAULT_EXCHANGE_RATE;
  });

  const [bkashSetting, setBkashSetting] = useState<PaymentSetting>(() => {
    const saved = localStorage.getItem(KEYS.BKASH);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.account_number === '01881254309' || !parsed.account_number) {
          return DEFAULT_BKASH_SETTING;
        }
        return parsed;
      } catch (e) {
        return DEFAULT_BKASH_SETTING;
      }
    }
    return DEFAULT_BKASH_SETTING;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem(KEYS.ORDERS);
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem(KEYS.NOTIFS);
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [tickets, setTickets] = useState<SupportTicket[]>(() => {
    const saved = localStorage.getItem(KEYS.TICKETS);
    return saved ? JSON.parse(saved) : INITIAL_TICKETS;
  });

  const [ticketMessages, setTicketMessages] = useState<SupportMessage[]>(() => {
    const saved = localStorage.getItem(KEYS.MSGS);
    return saved ? JSON.parse(saved) : INITIAL_MESSAGES;
  });

  const [activityLogs, setActivityLogs] = useState<AdminActivityLog[]>(() => {
    const saved = localStorage.getItem(KEYS.LOGS);
    return saved ? JSON.parse(saved) : INITIAL_LOGS;
  });

  const [allUsers, setAllUsers] = useState<UserProfile[]>(() => {
    const saved = localStorage.getItem(KEYS.PROFILES);
    return saved ? JSON.parse(saved) : INITIAL_PROFILES;
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(KEYS.RATE, JSON.stringify(exchangeRate));
  }, [exchangeRate]);

  useEffect(() => {
    localStorage.setItem(KEYS.BKASH, JSON.stringify(bkashSetting));
  }, [bkashSetting]);

  useEffect(() => {
    localStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(KEYS.NOTIFS, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(KEYS.TICKETS, JSON.stringify(tickets));
  }, [tickets]);

  useEffect(() => {
    localStorage.setItem(KEYS.MSGS, JSON.stringify(ticketMessages));
  }, [ticketMessages]);

  useEffect(() => {
    localStorage.setItem(KEYS.LOGS, JSON.stringify(activityLogs));
  }, [activityLogs]);

  useEffect(() => {
    localStorage.setItem(KEYS.PROFILES, JSON.stringify(allUsers));
  }, [allUsers]);

  // Load from Supabase if configured
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    const fetchSupabaseData = async () => {
      try {
        const [
          { data: ratesData },
          { data: bkashData },
          { data: ordersData },
          { data: notifsData },
          { data: ticketsData },
        ] = await Promise.all([
          supabase.from('exchange_rates').select('*').eq('is_active', true).order('updated_at', { ascending: false }).limit(1),
          supabase.from('payment_settings').select('*').eq('payment_method', 'bkash').limit(1),
          supabase.from('orders').select('*').order('created_at', { ascending: false }),
          supabase.from('notifications').select('*').order('created_at', { ascending: false }),
          supabase.from('support_tickets').select('*').order('created_at', { ascending: false }),
        ]);

        if (ratesData && ratesData.length > 0) setExchangeRate(ratesData[0]);
        if (bkashData && bkashData.length > 0) setBkashSetting(bkashData[0]);
        if (ordersData) setOrders(ordersData);
        if (notifsData) setNotifications(notifsData);
        if (ticketsData) setTickets(ticketsData);
      } catch (err) {
        console.error('Error fetching Supabase data:', err);
      }
    };

    fetchSupabaseData();
  }, []);

  // Fee and BDT Calculator helper
  const calculateTotals = (usd: number) => {
    const rate = exchangeRate.usd_to_bdt;
    const subtotalBdt = usd * rate;
    const percentFee = (subtotalBdt * exchangeRate.service_fee_percent) / 100;
    const serviceFeeBdt = exchangeRate.service_fee_fixed + percentFee;
    const totalBdt = Math.round((subtotalBdt + serviceFeeBdt) * 100) / 100;

    return {
      usdAmount: usd,
      exchangeRate: rate,
      subtotalBdt,
      serviceFeeBdt: Math.round(serviceFeeBdt * 100) / 100,
      totalBdt,
    };
  };

  const checkDuplicateTransactionId = (txId: string): boolean => {
    if (!txId) return false;
    const clean = txId.trim().toUpperCase();
    return orders.some((o) => o.transaction_id && o.transaction_id.trim().toUpperCase() === clean);
  };

  const logAdminAction = (
    action: string,
    targetType: AdminActivityLog['target_type'],
    targetId: string,
    metadata?: Record<string, any>
  ) => {
    const newLog: AdminActivityLog = {
      id: `log-${Date.now()}`,
      admin_id: user?.id || 'admin-system',
      admin_name: user?.full_name || 'System Admin',
      action,
      target_type: targetType,
      target_id: targetId,
      metadata,
      created_at: new Date().toISOString(),
    };
    setActivityLogs((prev) => [newLog, ...prev]);

    if (isSupabaseConfigured && supabase) {
      supabase.from('admin_activity_logs').insert([{
        admin_id: user?.id || '00000000-0000-0000-0000-000000000000',
        admin_name: user?.full_name || 'System Admin',
        action,
        target_type: targetType,
        target_id: targetId,
        metadata,
      }]).then();
    }
  };

  const createOrder = async (orderData: {
    cardType: CardType;
    cardholderName: string;
    maskedCardIdentifier: string;
    usdAmount: number;
    senderPhone: string;
    transactionId: string;
    screenshotUrl?: string;
    userNotes?: string;
  }): Promise<{ success: boolean; order?: Order; error?: string }> => {
    if (!user) {
      return { success: false, error: 'You must be logged in to create an order.' };
    }

    const isDuplicate = checkDuplicateTransactionId(orderData.transactionId);
    const totals = calculateTotals(orderData.usdAmount);
    const randNum = Math.floor(1000 + Math.random() * 9000);
    const orderNum = `DF-2026-${randNum}`;

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      order_number: orderNum,
      user_id: user.id,
      user_name: user.full_name,
      user_email: user.email,
      card_type: orderData.cardType,
      masked_card_identifier: orderData.maskedCardIdentifier,
      cardholder_name: orderData.cardholderName,
      usd_amount: orderData.usdAmount,
      exchange_rate: totals.exchangeRate,
      service_fee_bdt: totals.serviceFeeBdt,
      total_bdt: totals.totalBdt,
      payment_method: 'bkash',
      payment_status: 'pending',
      order_status: 'Payment Verification',
      sender_bash_number: orderData.senderPhone,
      transaction_id: orderData.transactionId.trim().toUpperCase(),
      screenshot_url: orderData.screenshotUrl,
      is_duplicate_flagged: isDuplicate,
      user_notes: orderData.userNotes,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Send notification to user
    await sendNotification(
      user.id,
      'Order Submitted Successfully',
      `Order ${orderNum} for $${orderData.usdAmount} USD (${totals.totalBdt} BDT) submitted. Payment verification is in progress.`,
      `/orders/${newOrder.id}`,
      'order'
    );

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('orders').insert([{
          order_number: orderNum,
          user_id: user.id,
          card_type: orderData.cardType,
          masked_card_identifier: orderData.maskedCardIdentifier,
          cardholder_name: orderData.cardholderName,
          usd_amount: orderData.usdAmount,
          exchange_rate: totals.exchangeRate,
          service_fee_bdt: totals.serviceFeeBdt,
          total_bdt: totals.totalBdt,
          payment_method: 'bkash',
          payment_status: 'pending',
          order_status: 'Payment Verification',
          sender_bash_number: orderData.senderPhone,
          transaction_id: orderData.transactionId.trim().toUpperCase(),
          screenshot_url: orderData.screenshotUrl,
          is_duplicate_flagged: isDuplicate,
          user_notes: orderData.userNotes,
        }]);
      } catch (err) {
        console.error('Supabase create order error:', err);
      }
    }

    return { success: true, order: newOrder };
  };

  const updateOrderStatus = async (
    orderId: string,
    newStatus: OrderStatus,
    note?: string,
    isUserVisible: boolean = true
  ) => {
    let targetOrder: Order | undefined;

    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          targetOrder = o;
          const updated: Order = {
            ...o,
            order_status: newStatus,
            payment_status:
              newStatus === 'Payment Verified' || newStatus === 'Approved' || newStatus === 'Successful'
                ? 'verified'
                : newStatus === 'Rejected'
                ? 'rejected'
                : newStatus === 'Refunded'
                ? 'refunded'
                : o.payment_status,
            updated_at: new Date().toISOString(),
          };
          return updated;
        }
        return o;
      })
    );

    if (targetOrder) {
      logAdminAction(`Updated Order Status to ${newStatus}`, 'order', orderId, {
        order_number: targetOrder.order_number,
        old_status: targetOrder.order_status,
        new_status: newStatus,
        note,
      });

      // Send User Notification
      await sendNotification(
        targetOrder.user_id,
        `Order ${targetOrder.order_number} Update: ${newStatus}`,
        `Your USD funding order status is now: ${newStatus}.${note ? ` Note: ${note}` : ''}`,
        `/orders/${targetOrder.id}`,
        'order'
      );
    }

    if (isSupabaseConfigured && supabase) {
      await supabase
        .from('orders')
        .update({
          order_status: newStatus,
          updated_at: new Date().toISOString(),
        })
        .eq('id', orderId);
    }
  };

  const verifyPayment = async (orderId: string, isApproved: boolean, note?: string) => {
    const status = isApproved ? 'Payment Verified' : 'Rejected';
    await updateOrderStatus(orderId, status, note, true);
  };

  const updateExchangeRate = async (data: Partial<ExchangeRate>) => {
    const updated = { ...exchangeRate, ...data, updated_at: new Date().toISOString() };
    setExchangeRate(updated);

    logAdminAction(`Updated USD Exchange Rate to 1 USD = ৳${updated.usd_to_bdt}`, 'rate', updated.id, {
      usd_to_bdt: updated.usd_to_bdt,
      service_fee_fixed: updated.service_fee_fixed,
      service_fee_percent: updated.service_fee_percent,
    });

    if (isSupabaseConfigured && supabase) {
      await supabase.from('exchange_rates').update(data).eq('id', updated.id);
    }
  };

  const updateBkashSetting = async (data: Partial<PaymentSetting>) => {
    const updated = { ...bkashSetting, ...data, updated_at: new Date().toISOString() };
    setBkashSetting(updated);

    logAdminAction(`Updated bKash Payment Settings (Number: ${updated.account_number})`, 'bkash', updated.id, {
      account_number: updated.account_number,
      account_type: updated.account_type,
    });

    if (isSupabaseConfigured && supabase) {
      await supabase.from('payment_settings').update(data).eq('id', updated.id);
    }
  };

  const sendNotification = async (
    userId: string,
    title: string,
    message: string,
    link?: string,
    type: AppNotification['type'] = 'system'
  ) => {
    const notif: AppNotification = {
      id: `notif-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      user_id: userId,
      title,
      message,
      type,
      link,
      is_read: false,
      created_at: new Date().toISOString(),
    };

    setNotifications((prev) => [notif, ...prev]);

    if (isSupabaseConfigured && supabase) {
      await supabase.from('notifications').insert([{
        user_id: userId,
        title,
        message,
        type,
        link,
      }]);
    }
  };

  const markNotificationRead = async (notifId: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notifId ? { ...n, is_read: true } : n))
    );

    if (isSupabaseConfigured && supabase) {
      await supabase.from('notifications').update({ is_read: true }).eq('id', notifId);
    }
  };

  const markAllNotificationsRead = async () => {
    if (!user) return;
    setNotifications((prev) =>
      prev.map((n) => (n.user_id === user.id ? { ...n, is_read: true } : n))
    );

    if (isSupabaseConfigured && supabase) {
      await supabase.from('notifications').update({ is_read: true }).eq('user_id', user.id);
    }
  };

  const createTicket = async (
    subject: string,
    category: TicketCategory,
    initialMessage: string
  ): Promise<SupportTicket> => {
    const rand = Math.floor(1000 + Math.random() * 9000);
    const tktNum = `TKT-${rand}`;
    const newTkt: SupportTicket = {
      id: `tkt-${Date.now()}`,
      ticket_number: tktNum,
      user_id: user?.id || 'guest',
      user_name: user?.full_name || 'Guest User',
      user_email: user?.email || 'guest@dollarflow.com',
      subject,
      category,
      status: 'Open',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const firstMsg: SupportMessage = {
      id: `msg-${Date.now()}`,
      ticket_id: newTkt.id,
      sender_id: user?.id || 'guest',
      sender_name: user?.full_name || 'User',
      sender_role: user?.role || 'user',
      message: initialMessage,
      created_at: new Date().toISOString(),
    };

    setTickets((prev) => [newTkt, ...prev]);
    setTicketMessages((prev) => [...prev, firstMsg]);

    return newTkt;
  };

  const sendTicketMessage = async (ticketId: string, message: string, attachmentUrl?: string) => {
    const newMsg: SupportMessage = {
      id: `msg-${Date.now()}`,
      ticket_id: ticketId,
      sender_id: user?.id || 'user-system',
      sender_name: user?.full_name || 'User',
      sender_role: user?.role || 'user',
      message,
      attachment_url: attachmentUrl,
      created_at: new Date().toISOString(),
    };

    setTicketMessages((prev) => [...prev, newMsg]);

    // Update ticket updated_at
    setTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, updated_at: new Date().toISOString() } : t))
    );
  };

  const updateTicketStatus = async (ticketId: string, status: SupportTicket['status']) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, status, updated_at: new Date().toISOString() } : t))
    );
  };

  const updateUserStatus = async (userId: string, status: UserProfile['account_status']) => {
    setAllUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, account_status: status } : u))
    );
    logAdminAction(`Changed User Account Status to ${status}`, 'user', userId);
  };

  return (
    <DataContext.Provider
      value={{
        exchangeRate,
        updateExchangeRate,
        bkashSetting,
        updateBkashSetting,
        orders,
        createOrder,
        updateOrderStatus,
        verifyPayment,
        checkDuplicateTransactionId,
        tickets,
        ticketMessages,
        createTicket,
        sendTicketMessage,
        updateTicketStatus,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        sendNotification,
        activityLogs,
        allUsers,
        updateUserStatus,
        calculateTotals,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within a DataProvider');
  return context;
};
