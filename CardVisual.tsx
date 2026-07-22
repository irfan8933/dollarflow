import {
  ExchangeRate,
  PaymentSetting,
  Order,
  UserProfile,
  SupportTicket,
  SupportMessage,
  AppNotification,
  AdminActivityLog,
} from '../types';

export const DEFAULT_EXCHANGE_RATE: ExchangeRate = {
  id: 'rate-1',
  usd_to_bdt: 123.0,
  service_fee_fixed: 20, // 20 BDT fixed operational processing fee
  service_fee_percent: 1.5, // 1.5% fee
  min_usd: 1.0,
  max_usd: 500.0,
  is_active: true,
  updated_at: new Date().toISOString(),
  updated_by: 'System Admin',
};

export const DEFAULT_BKASH_SETTING: PaymentSetting = {
  id: 'bkash-1',
  payment_method: 'bkash',
  account_number: '01616828106',
  account_type: 'Personal',
  instructions:
    'Send Money to our official bKash personal number: 01616828106. Enter the exact amount shown in your order summary, copy the Transaction ID from bKash app, and submit it below.',
  min_payment_bdt: 100,
  max_payment_bdt: 100000,
  is_active: true,
  updated_at: new Date().toISOString(),
};

export const INITIAL_PROFILES: UserProfile[] = [
  {
    id: 'user-admin-1',
    email: 'irfandeveloperbd@gmail.com',
    full_name: 'Irfan (Super Admin)',
    phone: '01616828106',
    role: 'super_admin',
    account_status: 'active',
    created_at: new Date(Date.now() - 30 * 24 * 3600 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const INITIAL_ORDERS: Order[] = [];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [];

export const INITIAL_TICKETS: SupportTicket[] = [];

export const INITIAL_MESSAGES: SupportMessage[] = [];

export const INITIAL_LOGS: AdminActivityLog[] = [
  {
    id: 'log-1',
    admin_id: 'user-admin-1',
    admin_name: 'Irfan (Super Admin)',
    action: 'Updated bKash Number to 01616828106',
    target_type: 'bkash',
    target_id: 'bkash-1',
    metadata: { new_number: '01616828106' },
    created_at: new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString(),
  },
];
