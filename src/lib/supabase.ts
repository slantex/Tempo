import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
          subscription_status: string;
          subscription_plan: string;
          trial_ends_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          avatar_url?: string | null;
          subscription_status?: string;
          subscription_plan?: string;
          trial_ends_at?: string | null;
        };
        Update: {
          full_name?: string | null;
          avatar_url?: string | null;
          subscription_status?: string;
          subscription_plan?: string;
          trial_ends_at?: string | null;
        };
      };
      customers: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          email: string | null;
          phone: string | null;
          address: string | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          name: string;
          email?: string | null;
          phone?: string | null;
          address?: string | null;
          notes?: string | null;
        };
        Update: {
          name?: string;
          email?: string | null;
          phone?: string | null;
          address?: string | null;
          notes?: string | null;
        };
      };
      equipment: {
        Row: {
          id: string;
          customer_id: string;
          user_id: string;
          name: string;
          model: string | null;
          serial_number: string | null;
          manufacturer: string | null;
          installation_date: string | null;
          warranty_expires: string | null;
          maintenance_interval_days: number;
          last_service_date: string | null;
          next_service_due: string | null;
          status: 'good' | 'due_soon' | 'overdue' | 'needs_attention';
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          customer_id: string;
          user_id: string;
          name: string;
          model?: string | null;
          serial_number?: string | null;
          manufacturer?: string | null;
          installation_date?: string | null;
          warranty_expires?: string | null;
          maintenance_interval_days?: number;
          last_service_date?: string | null;
          next_service_due?: string | null;
          status?: 'good' | 'due_soon' | 'overdue' | 'needs_attention';
          notes?: string | null;
        };
        Update: {
          name?: string;
          model?: string | null;
          serial_number?: string | null;
          manufacturer?: string | null;
          installation_date?: string | null;
          warranty_expires?: string | null;
          maintenance_interval_days?: number;
          last_service_date?: string | null;
          next_service_due?: string | null;
          status?: 'good' | 'due_soon' | 'overdue' | 'needs_attention';
          notes?: string | null;
        };
      };
      service_logs: {
        Row: {
          id: string;
          equipment_id: string;
          user_id: string;
          service_date: string;
          service_type: string;
          description: string;
          parts_used: string | null;
          labor_hours: number | null;
          cost: number | null;
          photos: string[] | null;
          next_service_date: string | null;
          technician_name: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          equipment_id: string;
          user_id: string;
          service_date?: string;
          service_type: string;
          description: string;
          parts_used?: string | null;
          labor_hours?: number | null;
          cost?: number | null;
          photos?: string[] | null;
          next_service_date?: string | null;
          technician_name?: string | null;
        };
        Update: {
          service_date?: string;
          service_type?: string;
          description?: string;
          parts_used?: string | null;
          labor_hours?: number | null;
          cost?: number | null;
          photos?: string[] | null;
          next_service_date?: string | null;
          technician_name?: string | null;
        };
      };
      maintenance_reminders: {
        Row: {
          id: string;
          equipment_id: string;
          user_id: string;
          reminder_date: string;
          reminder_type: 'maintenance' | 'warranty' | 'inspection';
          message: string | null;
          is_sent: boolean;
          notification_method: 'email' | 'sms' | 'both';
          created_at: string;
        };
        Insert: {
          equipment_id: string;
          user_id: string;
          reminder_date: string;
          reminder_type?: 'maintenance' | 'warranty' | 'inspection';
          message?: string | null;
          is_sent?: boolean;
          notification_method?: 'email' | 'sms' | 'both';
        };
        Update: {
          reminder_date?: string;
          reminder_type?: 'maintenance' | 'warranty' | 'inspection';
          message?: string | null;
          is_sent?: boolean;
          notification_method?: 'email' | 'sms' | 'both';
        };
      };
    };
  };
};