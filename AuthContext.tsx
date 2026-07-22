export type UserRole = 'super_admin' | 'admin' | 'support_agent' | 'user';

export type AccountStatus = 'active' | 'suspended' | 'restricted';

export type CardType = 'visa' | 'mastercard';

export type OrderStatus =
  | 'Payment Verification'
  | 'Payment Verified'
  | 'Processing'
  | 'Approved'
  | 'Successful'
  | 'Cancelled'
  | 'Rejected'
  | 'Refunded';

export type PaymentMethod = 'bkash';

export type TicketCategory =
  | 'Payment Issue'
  | 'Order Issue'
  | 'Card Funding Issue'
  | 'Refund'
  | 'Account'
  | 'Other';

export type TicketStatus = 'Open' | 'In Progress' | 'Waiting for User' | 'Resolved' | 'Closed';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  phone: string;
  role: UserRole;
  account_status: AccountStatus;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  order_number: string;
  user_id: string;
  user_name?: string;
  user_email?: string;
  card_type: CardType;
  masked_card_identifier: string; // e.g. "•••• 4829" or "John Doe (Visa)"
  cardholder_name: string;
  usd_amount: number;
  exchange_rate: number;
  service_fee_bdt: number;
  total_bdt: number;
  payment_method: PaymentMethod;
  payment_status: 'pending' | 'verified' | 'rejected' | 'refunded';
  order_status: OrderStatus;
  sender_bash_number?: string;
  transaction_id?: string;
  screenshot_url?: string;
  is_duplicate_flagged?: boolean;
  user_notes?: string;
  created_at: string;
  updated_at: string;
}

export interface PaymentSubmission {
  id: string;
  order_id: string;
  sender_phone: string;
  transaction_id: string;
  screenshot_url?: string;
  submitted_at: string;
  verified_at?: string;
  verified_by?: string;
  status: 'pending' | 'verified' | 'rejected';
}

export interface OrderStatusHistory {
  id: string;
  order_id: string;
  old_status: OrderStatus;
  new_status: OrderStatus;
  note?: string;
  is_user_visible: boolean;
  changed_by: string;
  changed_by_name?: string;
  created_at: string;
}

export interface SupportTicket {
  id: string;
  ticket_number: string;
  user_id: string;
  user_name?: string;
  user_email?: string;
  subject: string;
  category: TicketCategory;
  status: TicketStatus;
  created_at: string;
  updated_at: string;
}

export interface SupportMessage {
  id: string;
  ticket_id: string;
  sender_id: string;
  sender_name: string;
  sender_role: UserRole;
  message: string;
  attachment_url?: string;
  created_at: string;
}

export interface AppNotification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'order' | 'payment' | 'support' | 'system';
  link?: string;
  is_read: boolean;
  created_at: string;
}

export interface ExchangeRate {
  id: string;
  usd_to_bdt: number;
  service_fee_fixed: number; // e.g. 50 BDT fixed fee
  service_fee_percent: number; // e.g. 2%
  min_usd: number;
  max_usd: number;
  is_active: boolean;
  updated_at: string;
  updated_by?: string;
}

export interface PaymentSetting {
  id: string;
  payment_method: PaymentMethod;
  account_number: string; // Default: '01616828106'
  account_type: 'Personal' | 'Merchant';
  instructions: string;
  min_payment_bdt: number;
  max_payment_bdt: number;
  is_active: boolean;
  updated_at: string;
}

export interface AdminActivityLog {
  id: string;
  admin_id: string;
  admin_name: string;
  action: string;
  target_type: 'order' | 'user' | 'rate' | 'bkash' | 'ticket' | 'system';
  target_id: string;
  metadata?: Record<string, any>;
  created_at: string;
}
