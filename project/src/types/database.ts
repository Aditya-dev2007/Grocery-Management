export interface Database {
  public: {
    Tables: {
      categories: {
        Row: {
          category_id: string;
          category_name: string;
          description: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          category_id?: string;
          category_name: string;
          description?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          category_id?: string;
          category_name?: string;
          description?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      products: {
        Row: {
          product_id: string;
          product_name: string;
          category_id: string | null;
          price: number;
          cost_price: number;
          currency_code: string;
          quantity: number;
          image_url: string;
          description: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          product_id?: string;
          product_name: string;
          category_id?: string | null;
          price: number;
          cost_price?: number;
          currency_code?: string;
          quantity: number;
          image_url?: string;
          description?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          product_id?: string;
          product_name?: string;
          category_id?: string | null;
          price?: number;
          cost_price?: number;
          currency_code?: string;
          quantity?: number;
          image_url?: string;
          description?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      orders: {
        Row: {
          order_id: string;
          customer_name: string;
          customer_email: string;
          customer_phone: string;
          total_amount: number;
          currency_code: string;
          status: string;
          order_date: string;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          order_id?: string;
          customer_name: string;
          customer_email?: string;
          customer_phone?: string;
          total_amount: number;
          currency_code?: string;
          status?: string;
          order_date?: string;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          order_id?: string;
          customer_name?: string;
          customer_email?: string;
          customer_phone?: string;
          total_amount?: number;
          currency_code?: string;
          status?: string;
          order_date?: string;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          product_id: string;
          quantity: number;
          price: number;
          subtotal: number;
          currency_code: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          order_id: string;
          product_id: string;
          quantity: number;
          price: number;
          subtotal: number;
          currency_code?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          order_id?: string;
          product_id?: string;
          quantity?: number;
          price?: number;
          subtotal?: number;
          currency_code?: string;
          created_at?: string;
        };
      };
    };
  };
}

export type Category = Database['public']['Tables']['categories']['Row'];
export type Product = Database['public']['Tables']['products']['Row'];
export type Order = Database['public']['Tables']['orders']['Row'];
export type OrderItem = Database['public']['Tables']['order_items']['Row'];
