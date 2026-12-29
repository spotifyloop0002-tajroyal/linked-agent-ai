export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      admin_alert_settings: {
        Row: {
          created_at: string
          email: string
          id: string
          receive_critical_alerts: boolean
          receive_high_alerts: boolean
          receive_medium_alerts: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          receive_critical_alerts?: boolean
          receive_high_alerts?: boolean
          receive_medium_alerts?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          receive_critical_alerts?: boolean
          receive_high_alerts?: boolean
          receive_medium_alerts?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      affiliate_applications: {
        Row: {
          city: string
          country: string
          created_at: string
          email: string
          id: string
          instagram_url: string | null
          linkedin_url: string | null
          name: string
          phone: string
          reason: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          city: string
          country: string
          created_at?: string
          email: string
          id?: string
          instagram_url?: string | null
          linkedin_url?: string | null
          name: string
          phone: string
          reason?: string | null
          status?: string
        }
        Update: {
          city?: string
          country?: string
          created_at?: string
          email?: string
          id?: string
          instagram_url?: string | null
          linkedin_url?: string | null
          name?: string
          phone?: string
          reason?: string | null
          status?: string
        }
        Relationships: []
      }
      agent_reference_materials: {
        Row: {
          agent_id: string | null
          content: string
          created_at: string
          id: string
          title: string
          type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_id?: string | null
          content: string
          created_at?: string
          id?: string
          title: string
          type?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          agent_id?: string | null
          content?: string
          created_at?: string
          id?: string
          title?: string
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_reference_materials_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
        ]
      }
      agents: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          name: string
          posts_created: number
          posts_published: number
          posts_scheduled: number
          settings: Json | null
          success_rate: number
          type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          posts_created?: number
          posts_published?: number
          posts_scheduled?: number
          settings?: Json | null
          success_rate?: number
          type: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          posts_created?: number
          posts_published?: number
          posts_scheduled?: number
          settings?: Json | null
          success_rate?: number
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      analytics_queue: {
        Row: {
          attempts: number | null
          created_at: string | null
          error_message: string | null
          id: string
          last_attempt_at: string | null
          post_id: string | null
          post_url: string
          scheduled_for: string
          status: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          attempts?: number | null
          created_at?: string | null
          error_message?: string | null
          id?: string
          last_attempt_at?: string | null
          post_id?: string | null
          post_url: string
          scheduled_for: string
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          attempts?: number | null
          created_at?: string | null
          error_message?: string | null
          id?: string
          last_attempt_at?: string | null
          post_id?: string | null
          post_url?: string
          scheduled_for?: string
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "analytics_queue_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      campaigns: {
        Row: {
          agent_type: string | null
          auto_approve: boolean | null
          auto_best_time: boolean | null
          campaign_name: string | null
          content_length: string | null
          created_at: string
          duration_type: string
          emoji_level: string | null
          end_date: string
          fixed_hashtags: string[] | null
          footer_text: string | null
          hashtag_mode: string | null
          id: string
          image_option: string | null
          post_count: number
          posting_days: string[] | null
          posting_time: string | null
          posts_per_day: number
          research_mode: boolean | null
          second_posting_time: string | null
          start_date: string
          status: string
          tone_type: string | null
          topic: string
          updated_at: string
          uploaded_image_url: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_type?: string | null
          auto_approve?: boolean | null
          auto_best_time?: boolean | null
          campaign_name?: string | null
          content_length?: string | null
          created_at?: string
          duration_type?: string
          emoji_level?: string | null
          end_date: string
          fixed_hashtags?: string[] | null
          footer_text?: string | null
          hashtag_mode?: string | null
          id?: string
          image_option?: string | null
          post_count?: number
          posting_days?: string[] | null
          posting_time?: string | null
          posts_per_day?: number
          research_mode?: boolean | null
          second_posting_time?: string | null
          start_date: string
          status?: string
          tone_type?: string | null
          topic: string
          updated_at?: string
          uploaded_image_url?: string | null
          user_id: string
        }
        Update: {
          agent_type?: string | null
          auto_approve?: boolean | null
          auto_best_time?: boolean | null
          campaign_name?: string | null
          content_length?: string | null
          created_at?: string
          duration_type?: string
          emoji_level?: string | null
          end_date?: string
          fixed_hashtags?: string[] | null
          footer_text?: string | null
          hashtag_mode?: string | null
          id?: string
          image_option?: string | null
          post_count?: number
          posting_days?: string[] | null
          posting_time?: string | null
          posts_per_day?: number
          research_mode?: boolean | null
          second_posting_time?: string | null
          start_date?: string
          status?: string
          tone_type?: string | null
          topic?: string
          updated_at?: string
          uploaded_image_url?: string | null
          user_id?: string
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          agent_id: string | null
          content: string
          created_at: string
          id: string
          role: string
          uploaded_images: string[] | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_id?: string | null
          content: string
          created_at?: string
          id?: string
          role: string
          uploaded_images?: string[] | null
          user_id: string
        }
        Update: {
          agent_id?: string | null
          content?: string
          created_at?: string
          id?: string
          role?: string
          uploaded_images?: string[] | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
        ]
      }
      coupons: {
        Row: {
          code: string
          created_at: string
          current_uses: number
          duration_days: number
          id: string
          is_active: boolean
          max_uses: number | null
          plan: string | null
          type: string
          updated_at: string
          valid_from: string | null
          valid_until: string | null
          value: number
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          current_uses?: number
          duration_days?: number
          id?: string
          is_active?: boolean
          max_uses?: number | null
          plan?: string | null
          type?: string
          updated_at?: string
          valid_from?: string | null
          valid_until?: string | null
          value?: number
        }
        Update: {
          code?: string
          created_at?: string
          current_uses?: number
          duration_days?: number
          id?: string
          is_active?: boolean
          max_uses?: number | null
          plan?: string | null
          type?: string
          updated_at?: string
          valid_from?: string | null
          valid_until?: string | null
          value?: number
        }
        Relationships: []
      }
      custom_plan_requests: {
        Row: {
          company: string | null
          created_at: string
          email: string
          id: string
          message: string | null
          name: string
          phone: string
          status: string
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string
          email: string
          id?: string
          message?: string | null
          name: string
          phone: string
          status?: string
        }
        Update: {
          company?: string | null
          created_at?: string
          email?: string
          id?: string
          message?: string | null
          name?: string
          phone?: string
          status?: string
        }
        Relationships: []
      }
      email_otps: {
        Row: {
          created_at: string
          email: string
          expires_at: string
          id: string
          otp_code: string
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          expires_at: string
          id?: string
          otp_code: string
          verified?: boolean
        }
        Update: {
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          otp_code?: string
          verified?: boolean
        }
        Relationships: []
      }
      extension_alerts: {
        Row: {
          alert_type: string
          created_at: string
          details: Json | null
          email_sent: boolean
          email_sent_at: string | null
          id: string
          is_resolved: boolean
          message: string
          post_id: string | null
          resolved_at: string | null
          resolved_by: string | null
          severity: string
          title: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          alert_type: string
          created_at?: string
          details?: Json | null
          email_sent?: boolean
          email_sent_at?: string | null
          id?: string
          is_resolved?: boolean
          message: string
          post_id?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          severity?: string
          title: string
          user_id?: string | null
        }
        Update: {
          alert_type?: string
          created_at?: string
          details?: Json | null
          email_sent?: boolean
          email_sent_at?: string | null
          id?: string
          is_resolved?: boolean
          message?: string
          post_id?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          severity?: string
          title?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "extension_alerts_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      extension_posted_urls: {
        Row: {
          created_at: string | null
          error_message: string | null
          id: string
          post_id: string | null
          post_url: string
          status: string | null
          tracking_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          error_message?: string | null
          id?: string
          post_id?: string | null
          post_url: string
          status?: string | null
          tracking_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          error_message?: string | null
          id?: string
          post_id?: string | null
          post_url?: string
          status?: string | null
          tracking_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "extension_posted_urls_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      linkedin_analytics: {
        Row: {
          connections_count: number | null
          created_at: string
          followers_count: number | null
          id: string
          last_synced: string | null
          profile_url: string | null
          total_posts: number | null
          updated_at: string
          user_id: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          connections_count?: number | null
          created_at?: string
          followers_count?: number | null
          id?: string
          last_synced?: string | null
          profile_url?: string | null
          total_posts?: number | null
          updated_at?: string
          user_id: string
          username?: string | null
        }
        Update: {
          connections_count?: number | null
          created_at?: string
          followers_count?: number | null
          id?: string
          last_synced?: string | null
          profile_url?: string | null
          total_posts?: number | null
          updated_at?: string
          user_id?: string
          username?: string | null
        }
        Relationships: []
      }
      linkedin_post_history: {
        Row: {
          comments: number | null
          created_at: string
          id: string
          likes: number | null
          linkedin_url: string | null
          post_content: string
          post_date: string | null
          scraped_at: string | null
          shares: number | null
          user_id: string
          views: number | null
        }
        ComputedFields: never
        Insert: {
          comments?: number | null
          created_at?: string
          id?: string
          likes?: number | null
          linkedin_url?: string | null
          post_content: string
          post_date?: string | null
          scraped_at?: string | null
          shares?: number | null
          user_id: string
          views?: number | null
        }
        Update: {
          comments?: number | null
          created_at?: string
          id?: string
          likes?: number | null
          linkedin_url?: string | null
          post_content?: string
          post_date?: string | null
          scraped_at?: string | null
          shares?: number | null
          user_id?: string
          views?: number | null
        }
        Relationships: []
      }
      notification_log: {
        Row: {
          campaign_id: string | null
          created_at: string
          id: string
          message: string
          post_id: string | null
          sent_at: string | null
          status: string
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          campaign_id?: string | null
          created_at?: string
          id?: string
          message: string
          post_id?: string | null
          sent_at?: string | null
          status?: string
          title: string
          type?: string
          user_id: string
        }
        Update: {
          campaign_id?: string | null
          created_at?: string
          id?: string
          message?: string
          post_id?: string | null
          sent_at?: string | null
          status?: string
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_log_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notification_log_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          is_read: boolean
          message: string
          title: string
          type: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_read?: boolean
          message: string
          title: string
          type?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          is_read?: boolean
          message?: string
          title?: string
          type?: string
          user_id?: string | null
        }
        Relationships: []
      }
      page_views: {
        Row: {
          created_at: string
          id: string
          page_path: string
          referrer: string | null
          user_agent: string | null
          user_id: string | null
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          page_path: string
          referrer?: string | null
          user_agent?: string | null
          user_id?: string | null
          visitor_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          page_path?: string
          referrer?: string | null
          user_agent?: string | null
          user_id?: string | null
          visitor_id?: string | null
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount: number
          billing_period: string | null
          coupon_code: string | null
          coupon_id: string | null
          created_at: string
          currency: string
          discount_amount: number | null
          error_message: string | null
          final_amount: number
          id: string
          payment_method: string | null
          plan: string
          razorpay_order_id: string | null
          razorpay_payment_id: string | null
          razorpay_signature: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          billing_period?: string | null
          coupon_code?: string | null
          coupon_id?: string | null
          created_at?: string
          currency?: string
          discount_amount?: number | null
          error_message?: string | null
          final_amount: number
          id?: string
          payment_method?: string | null
          plan: string
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          razorpay_signature?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          billing_period?: string | null
          coupon_code?: string | null
          coupon_id?: string | null
          created_at?: string
          currency?: string
          discount_amount?: number | null
          error_message?: string | null
          final_amount?: number
          id?: string
          payment_method?: string | null
          plan?: string
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          razorpay_signature?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_coupon_id_fkey"
            columns: ["coupon_id"]
            isOneToOne: false
            referencedRelation: "coupons"
            referencedColumns: ["id"]
          },
        ]
      }
      post_analytics: {
        Row: {
          comments: number | null
          content_preview: string | null
          created_at: string
          id: string
          likes: number | null
          linkedin_url: string | null
          post_id: string
          post_timestamp: string | null
          scraped_at: string | null
          shares: number | null
          updated_at: string
          user_id: string
          views: number | null
        }
        ComputedFields: never
        Insert: {
          comments?: number | null
          content_preview?: string | null
          created_at?: string
          id?: string
          likes?: number | null
          linkedin_url?: string | null
          post_id: string
          post_timestamp?: string | null
          scraped_at?: string | null
          shares?: number | null
          updated_at?: string
          user_id: string
          views?: number | null
        }
        Update: {
          comments?: number | null
          content_preview?: string | null
          created_at?: string
          id?: string
          likes?: number | null
          linkedin_url?: string | null
          post_id?: string
          post_timestamp?: string | null
          scraped_at?: string | null
          shares?: number | null
          updated_at?: string
          user_id?: string
          views?: number | null
        }
        Relationships: []
      }
      post_analytics_history: {
        Row: {
          comments: number | null
          created_at: string | null
          id: string
          likes: number | null
          post_id: string | null
          shares: number | null
          synced_at: string | null
          user_id: string
          views: number | null
        }
        ComputedFields: never
        Insert: {
          comments?: number | null
          created_at?: string | null
          id?: string
          likes?: number | null
          post_id?: string | null
          shares?: number | null
          synced_at?: string | null
          user_id: string
          views?: number | null
        }
        Update: {
          comments?: number | null
          created_at?: string | null
          id?: string
          likes?: number | null
          post_id?: string | null
          shares?: number | null
          synced_at?: string | null
          user_id?: string
          views?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "post_analytics_history_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      posts: {
        Row: {
          agent_id: string | null
          agent_name: string | null
          approved: boolean | null
          campaign_id: string | null
          comments_count: number | null
          content: string
          content_with_tracking: string | null
          created_at: string
          extension_ack_at: string | null
          id: string
          image_skipped: boolean | null
          last_error: string | null
          last_synced_at: string | null
          likes_count: number | null
          linkedin_post_id: string | null
          linkedin_post_url: string | null
          next_retry_at: string | null
          photo_url: string | null
          posted_at: string | null
          queued_at: string | null
          retry_count: number | null
          scheduled_time: string | null
          sent_to_extension_at: string | null
          shares_count: number | null
          status: string | null
          tracking_id: string | null
          updated_at: string
          user_id: string
          verified: boolean | null
          views_count: number | null
        }
        ComputedFields: never
        Insert: {
          agent_id?: string | null
          agent_name?: string | null
          approved?: boolean | null
          campaign_id?: string | null
          comments_count?: number | null
          content: string
          content_with_tracking?: string | null
          created_at?: string
          extension_ack_at?: string | null
          id?: string
          image_skipped?: boolean | null
          last_error?: string | null
          last_synced_at?: string | null
          likes_count?: number | null
          linkedin_post_id?: string | null
          linkedin_post_url?: string | null
          next_retry_at?: string | null
          photo_url?: string | null
          posted_at?: string | null
          queued_at?: string | null
          retry_count?: number | null
          scheduled_time?: string | null
          sent_to_extension_at?: string | null
          shares_count?: number | null
          status?: string | null
          tracking_id?: string | null
          updated_at?: string
          user_id: string
          verified?: boolean | null
          views_count?: number | null
        }
        Update: {
          agent_id?: string | null
          agent_name?: string | null
          approved?: boolean | null
          campaign_id?: string | null
          comments_count?: number | null
          content?: string
          content_with_tracking?: string | null
          created_at?: string
          extension_ack_at?: string | null
          id?: string
          image_skipped?: boolean | null
          last_error?: string | null
          last_synced_at?: string | null
          likes_count?: number | null
          linkedin_post_id?: string | null
          linkedin_post_url?: string | null
          next_retry_at?: string | null
          photo_url?: string | null
          posted_at?: string | null
          queued_at?: string | null
          retry_count?: number | null
          scheduled_time?: string | null
          sent_to_extension_at?: string | null
          shares_count?: number | null
          status?: string | null
          tracking_id?: string | null
          updated_at?: string
          user_id?: string
          verified?: boolean | null
          views_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "posts_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "posts_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      research_cache: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          insights: string
          query_hash: string
          query_text: string
          source_count: number | null
          suggested_topics: string[] | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          id?: string
          insights: string
          query_hash: string
          query_text: string
          source_count?: number | null
          suggested_topics?: string[] | null
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          insights?: string
          query_hash?: string
          query_text?: string
          source_count?: number | null
          suggested_topics?: string[] | null
        }
        Relationships: []
      }
      support_conversations: {
        Row: {
          created_at: string
          id: string
          status: string
          subject: string | null
          updated_at: string
          user_email: string | null
          user_id: string
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          status?: string
          subject?: string | null
          updated_at?: string
          user_email?: string | null
          user_id: string
          user_name?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          status?: string
          subject?: string | null
          updated_at?: string
          user_email?: string | null
          user_id?: string
          user_name?: string | null
        }
        Relationships: []
      }
      support_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          sender_id: string
          sender_role: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          sender_id: string
          sender_role?: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          sender_id?: string
          sender_role?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "support_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      user_profiles: {
        Row: {
          background: string | null
          billing_period: string | null
          browser_detected_timezone: string | null
          city: string | null
          company_description: string | null
          company_name: string | null
          country: string | null
          created_at: string
          daily_post_count: number | null
          default_topics: string[] | null
          email: string | null
          id: string
          industry: string | null
          last_active_at: string | null
          last_post_date: string | null
          linkedin_access_token: string | null
          linkedin_id: string | null
          linkedin_profile_confirmed: boolean | null
          linkedin_profile_data: Json | null
          linkedin_profile_edit_count: number | null
          linkedin_profile_url: string | null
          linkedin_profile_url_locked: boolean | null
          linkedin_public_id: string | null
          linkedin_refresh_token: string | null
          linkedin_token_expires_at: string | null
          linkedin_username: string | null
          linkedin_verified: boolean | null
          linkedin_verified_at: string | null
          location: string | null
          name: string | null
          notify_before_post: boolean | null
          notify_campaign_complete: boolean | null
          notify_daily_digest: boolean | null
          notify_hours_before: number | null
          onboarding_completed: boolean | null
          phone_number: string | null
          post_frequency: string | null
          posting_goals: string[] | null
          posts_created_count: number | null
          posts_published_count: number | null
          posts_scheduled_count: number | null
          preferred_tone: string | null
          profile_last_scraped: string | null
          role: string | null
          subscription_expires_at: string | null
          subscription_plan: string | null
          target_audience: string | null
          timezone: string | null
          updated_at: string
          user_id: string
          user_type: string | null
        }
        ComputedFields: never
        Insert: {
          background?: string | null
          billing_period?: string | null
          browser_detected_timezone?: string | null
          city?: string | null
          company_description?: string | null
          company_name?: string | null
          country?: string | null
          created_at?: string
          daily_post_count?: number | null
          default_topics?: string[] | null
          email?: string | null
          id?: string
          industry?: string | null
          last_active_at?: string | null
          last_post_date?: string | null
          linkedin_access_token?: string | null
          linkedin_id?: string | null
          linkedin_profile_confirmed?: boolean | null
          linkedin_profile_data?: Json | null
          linkedin_profile_edit_count?: number | null
          linkedin_profile_url?: string | null
          linkedin_profile_url_locked?: boolean | null
          linkedin_public_id?: string | null
          linkedin_refresh_token?: string | null
          linkedin_token_expires_at?: string | null
          linkedin_username?: string | null
          linkedin_verified?: boolean | null
          linkedin_verified_at?: string | null
          location?: string | null
          name?: string | null
          notify_before_post?: boolean | null
          notify_campaign_complete?: boolean | null
          notify_daily_digest?: boolean | null
          notify_hours_before?: number | null
          onboarding_completed?: boolean | null
          phone_number?: string | null
          post_frequency?: string | null
          posting_goals?: string[] | null
          posts_created_count?: number | null
          posts_published_count?: number | null
          posts_scheduled_count?: number | null
          preferred_tone?: string | null
          profile_last_scraped?: string | null
          role?: string | null
          subscription_expires_at?: string | null
          subscription_plan?: string | null
          target_audience?: string | null
          timezone?: string | null
          updated_at?: string
          user_id: string
          user_type?: string | null
        }
        Update: {
          background?: string | null
          billing_period?: string | null
          browser_detected_timezone?: string | null
          city?: string | null
          company_description?: string | null
          company_name?: string | null
          country?: string | null
          created_at?: string
          daily_post_count?: number | null
          default_topics?: string[] | null
          email?: string | null
          id?: string
          industry?: string | null
          last_active_at?: string | null
          last_post_date?: string | null
          linkedin_access_token?: string | null
          linkedin_id?: string | null
          linkedin_profile_confirmed?: boolean | null
          linkedin_profile_data?: Json | null
          linkedin_profile_edit_count?: number | null
          linkedin_profile_url?: string | null
          linkedin_profile_url_locked?: boolean | null
          linkedin_public_id?: string | null
          linkedin_refresh_token?: string | null
          linkedin_token_expires_at?: string | null
          linkedin_username?: string | null
          linkedin_verified?: boolean | null
          linkedin_verified_at?: string | null
          location?: string | null
          name?: string | null
          notify_before_post?: boolean | null
          notify_campaign_complete?: boolean | null
          notify_daily_digest?: boolean | null
          notify_hours_before?: number | null
          onboarding_completed?: boolean | null
          phone_number?: string | null
          post_frequency?: string | null
          posting_goals?: string[] | null
          posts_created_count?: number | null
          posts_published_count?: number | null
          posts_scheduled_count?: number | null
          preferred_tone?: string | null
          profile_last_scraped?: string | null
          role?: string | null
          subscription_expires_at?: string | null
          subscription_plan?: string | null
          target_audience?: string | null
          timezone?: string | null
          updated_at?: string
          user_id?: string
          user_type?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_writing_profiles: {
        Row: {
          avg_post_length: number | null
          avg_sentence_length: string | null
          created_at: string
          emoji_frequency: string | null
          hook_style: string | null
          id: string
          sample_posts: Json | null
          signature_phrases: string[] | null
          tone_type: string | null
          topics_history: string[] | null
          updated_at: string
          user_id: string
          uses_bullet_points: boolean | null
          uses_emojis: boolean | null
          uses_numbered_lists: boolean | null
          voice_tags: Json | null
        }
        ComputedFields: never
        Insert: {
          avg_post_length?: number | null
          avg_sentence_length?: string | null
          created_at?: string
          emoji_frequency?: string | null
          hook_style?: string | null
          id?: string
          sample_posts?: Json | null
          signature_phrases?: string[] | null
          tone_type?: string | null
          topics_history?: string[] | null
          updated_at?: string
          user_id: string
          uses_bullet_points?: boolean | null
          uses_emojis?: boolean | null
          uses_numbered_lists?: boolean | null
          voice_tags?: Json | null
        }
        Update: {
          avg_post_length?: number | null
          avg_sentence_length?: string | null
          created_at?: string
          emoji_frequency?: string | null
          hook_style?: string | null
          id?: string
          sample_posts?: Json | null
          signature_phrases?: string[] | null
          tone_type?: string | null
          topics_history?: string[] | null
          updated_at?: string
          user_id?: string
          uses_bullet_points?: boolean | null
          uses_emojis?: boolean | null
          uses_numbered_lists?: boolean | null
          voice_tags?: Json | null
        }
        Relationships: []
      }
      user_writing_style: {
        Row: {
          avg_post_length: number | null
          common_topics: string[] | null
          created_at: string
          emoji_usage: boolean | null
          hashtag_style: string | null
          id: string
          tone_analysis: Json | null
          total_posts_analyzed: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avg_post_length?: number | null
          common_topics?: string[] | null
          created_at?: string
          emoji_usage?: boolean | null
          hashtag_style?: string | null
          id?: string
          tone_analysis?: Json | null
          total_posts_analyzed?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avg_post_length?: number | null
          common_topics?: string[] | null
          created_at?: string
          emoji_usage?: boolean | null
          hashtag_style?: string | null
          id?: string
          tone_analysis?: Json | null
          total_posts_analyzed?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      voice_notes: {
        Row: {
          created_at: string
          generated_post: string | null
          id: string
          status: string
          transcript: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          generated_post?: string | null
          id?: string
          status?: string
          transcript?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          generated_post?: string | null
          id?: string
          status?: string
          transcript?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      user_profiles_safe: {
        Row: {
          background: string | null
          browser_detected_timezone: string | null
          city: string | null
          company_description: string | null
          company_name: string | null
          country: string | null
          created_at: string | null
          daily_post_count: number | null
          default_topics: string[] | null
          email: string | null
          id: string | null
          industry: string | null
          last_active_at: string | null
          last_post_date: string | null
          linkedin_id: string | null
          linkedin_profile_confirmed: boolean | null
          linkedin_profile_data: Json | null
          linkedin_profile_edit_count: number | null
          linkedin_profile_url: string | null
          linkedin_profile_url_locked: boolean | null
          linkedin_public_id: string | null
          linkedin_username: string | null
          linkedin_verified: boolean | null
          linkedin_verified_at: string | null
          location: string | null
          name: string | null
          onboarding_completed: boolean | null
          phone_number: string | null
          post_frequency: string | null
          posting_goals: string[] | null
          posts_created_count: number | null
          posts_published_count: number | null
          posts_scheduled_count: number | null
          preferred_tone: string | null
          profile_last_scraped: string | null
          role: string | null
          subscription_expires_at: string | null
          subscription_plan: string | null
          target_audience: string | null
          timezone: string | null
          updated_at: string | null
          user_id: string | null
          user_type: string | null
        }
        ComputedFields: never
        Insert: {
          background?: string | null
          browser_detected_timezone?: string | null
          city?: string | null
          company_description?: string | null
          company_name?: string | null
          country?: string | null
          created_at?: string | null
          daily_post_count?: number | null
          default_topics?: string[] | null
          email?: string | null
          id?: string | null
          industry?: string | null
          last_active_at?: string | null
          last_post_date?: string | null
          linkedin_id?: string | null
          linkedin_profile_confirmed?: boolean | null
          linkedin_profile_data?: Json | null
          linkedin_profile_edit_count?: number | null
          linkedin_profile_url?: string | null
          linkedin_profile_url_locked?: boolean | null
          linkedin_public_id?: string | null
          linkedin_username?: string | null
          linkedin_verified?: boolean | null
          linkedin_verified_at?: string | null
          location?: string | null
          name?: string | null
          onboarding_completed?: boolean | null
          phone_number?: string | null
          post_frequency?: string | null
          posting_goals?: string[] | null
          posts_created_count?: number | null
          posts_published_count?: number | null
          posts_scheduled_count?: number | null
          preferred_tone?: string | null
          profile_last_scraped?: string | null
          role?: string | null
          subscription_expires_at?: string | null
          subscription_plan?: string | null
          target_audience?: string | null
          timezone?: string | null
          updated_at?: string | null
          user_id?: string | null
          user_type?: string | null
        }
        Update: {
          background?: string | null
          browser_detected_timezone?: string | null
          city?: string | null
          company_description?: string | null
          company_name?: string | null
          country?: string | null
          created_at?: string | null
          daily_post_count?: number | null
          default_topics?: string[] | null
          email?: string | null
          id?: string | null
          industry?: string | null
          last_active_at?: string | null
          last_post_date?: string | null
          linkedin_id?: string | null
          linkedin_profile_confirmed?: boolean | null
          linkedin_profile_data?: Json | null
          linkedin_profile_edit_count?: number | null
          linkedin_profile_url?: string | null
          linkedin_profile_url_locked?: boolean | null
          linkedin_public_id?: string | null
          linkedin_username?: string | null
          linkedin_verified?: boolean | null
          linkedin_verified_at?: string | null
          location?: string | null
          name?: string | null
          onboarding_completed?: boolean | null
          phone_number?: string | null
          post_frequency?: string | null
          posting_goals?: string[] | null
          posts_created_count?: number | null
          posts_published_count?: number | null
          posts_scheduled_count?: number | null
          preferred_tone?: string | null
          profile_last_scraped?: string | null
          role?: string | null
          subscription_expires_at?: string | null
          subscription_plan?: string | null
          target_audience?: string | null
          timezone?: string | null
          updated_at?: string | null
          user_id?: string | null
          user_type?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      get_admin_scheduled_posts: {
        Args: Record<PropertyKey, never>
        Returns: {
          content: string
          created_at: string
          photo_url: string
          post_id: string
          scheduled_time: string
          status: string
          tracking_id: string
          user_email: string
          user_id: string
          user_name: string
        }[]
      }
      get_admin_users_data: {
        Args: Record<PropertyKey, never>
        Returns: {
          background: string
          city: string
          company_description: string
          company_name: string
          country: string
          created_at: string
          default_topics: string[]
          email: string
          followers_count: number
          id: string
          industry: string
          last_active_at: string
          linkedin_id: string
          linkedin_profile_confirmed: boolean
          linkedin_profile_url: string
          linkedin_username: string
          linkedin_verified: boolean
          location: string
          name: string
          onboarding_completed: boolean
          phone_number: string
          post_frequency: string
          posting_goals: string[]
          posts_created_count: number
          posts_published_count: number
          posts_scheduled_count: number
          preferred_tone: string
          role: string
          subscription_expires_at: string
          subscription_plan: string
          target_audience: string
          user_id: string
          user_type: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_daily_post_count: {
        Args: { p_user_id: string }
        Returns: undefined
      }
      is_admin: { Args: { _user_id: string }; Returns: boolean }
      is_super_admin: { Args: { _user_id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user" | "super_admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user", "super_admin"],
    },
  },
} as const
