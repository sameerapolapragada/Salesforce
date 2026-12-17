export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      blog_categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          display_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Record<string, never>;
        Update: Record<string, never>;
        Relationships: [];
      };
      blog_posts: {
        Row: {
          id: string;
          category_id: string;
          title: string;
          slug: string;
          excerpt: string;
          content: string;
          cover_image_url: string | null;
          cover_image_alt: string | null;
          author_name: string;
          tags: string[];
          seo_title: string | null;
          seo_description: string | null;
          canonical_url: string | null;
          reading_time_minutes: number | null;
          related_service_id: string | null;
          is_featured: boolean;
          status: "draft" | "published" | "archived";
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Record<string, never>;
        Update: Record<string, never>;
        Relationships: [];
      };
      subscriptions: {
        Row: { id: string; contact_id: string; status: string; provider_contact_id: string | null };
        Insert: Record<string, never>;
        Update: { provider_contact_id?: string | null };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      consume_rate_limit: {
        Args: { p_key_hash: string; p_action: string; p_limit: number; p_window_seconds: number };
        Returns: boolean;
      };
      request_subscription: {
        Args: {
          p_email: string;
          p_first_name: string;
          p_consent_text: string;
          p_consent_version: string;
          p_source_page: string;
          p_source_article_id: string | null;
          p_utm_source: string;
          p_utm_medium: string;
          p_utm_campaign: string;
          p_token_hash: string;
          p_encrypted_payload: string;
          p_idempotency_key: string;
        };
        Returns: string;
      };
      confirm_subscription: {
        Args: {
          p_token_hash: string;
          p_unsubscribe_token_hash: string;
          p_welcome_payload: string;
          p_welcome_idempotency_key: string;
          p_recipient_email: string;
        };
        Returns: string;
      };
      lookup_confirmation_recipient: {
        Args: { p_token_hash: string };
        Returns: { email: string; first_name: string }[];
      };
      lookup_unsubscribe_recipient: {
        Args: { p_token_hash: string };
        Returns: string;
      };
      unsubscribe_subscription: { Args: { p_token_hash: string }; Returns: string };
      record_consultation_booking: {
        Args: {
          p_provider_booking_id: string;
          p_email: string;
          p_full_name: string;
          p_status: string;
          p_meeting_start: string | null;
          p_meeting_end: string | null;
          p_meeting_url: string;
          p_service_interest: string;
        };
        Returns: string;
      };
      create_consulting_inquiry: {
        Args: {
          p_email: string;
          p_full_name: string;
          p_company_name: string;
          p_service: string;
          p_description: string;
          p_budget: string;
          p_source_page: string;
          p_source_article_id: string | null;
          p_utm_source: string;
          p_utm_medium: string;
          p_utm_campaign: string;
          p_idempotency_key: string;
          p_notification_payload: string;
          p_acknowledgment_payload: string;
        };
        Returns: Json;
      };
      claim_email_jobs: {
        Args: { p_limit: number };
        Returns: {
          id: string;
          contact_id: string | null;
          subscription_id: string | null;
          inquiry_id: string | null;
          email_type: string;
          status: string;
          idempotency_key: string;
          attempt_count: number;
          max_attempts: number;
          encrypted_payload: string | null;
          provider_message_id: string | null;
          created_at: string;
        }[];
      };
      record_email_event: {
        Args: {
          p_provider_event_id: string;
          p_provider_message_id: string;
          p_email: string;
          p_event_type: string;
          p_occurred_at: string;
          p_action: string;
        };
        Returns: string;
      };
      complete_email_job: { Args: { p_id: string; p_provider_message_id: string }; Returns: undefined };
      fail_email_job: { Args: { p_id: string; p_error_code: string }; Returns: undefined };
      suppress_subscription: { Args: { p_subscription_id: string; p_event: string }; Returns: undefined };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
