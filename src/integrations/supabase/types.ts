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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      account_requests: {
        Row: {
          admin_notes: string | null
          created_at: string
          email: string
          full_name: string
          id: string
          message: string | null
          resolved_at: string | null
          resolved_by: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          created_at?: string
          email: string
          full_name: string
          id?: string
          message?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          message?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      activity_organizers: {
        Row: {
          added_by: string | null
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          added_by?: string | null
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      activity_responses: {
        Row: {
          activity_id: string
          created_at: string
          id: string
          response: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_id: string
          created_at?: string
          id?: string
          response?: string
          user_id: string
        }
        Update: {
          activity_id?: string
          created_at?: string
          id?: string
          response?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "activity_responses_activity_id_fkey"
            columns: ["activity_id"]
            isOneToOne: false
            referencedRelation: "recreational_activities"
            referencedColumns: ["id"]
          },
        ]
      }
      advent_messages: {
        Row: {
          body: string
          created_at: string
          id: number
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: number
        }
        Update: {
          body?: string
          created_at?: string
          id?: number
        }
        Relationships: []
      }
      advent_openings: {
        Row: {
          day: number
          id: string
          message_id: number
          opened_at: string
          user_id: string
          year: number
        }
        ComputedFields: never
        Insert: {
          day: number
          id?: string
          message_id: number
          opened_at?: string
          user_id: string
          year: number
        }
        Update: {
          day?: number
          id?: string
          message_id?: number
          opened_at?: string
          user_id?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "advent_openings_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "advent_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      after_hours_presence: {
        Row: {
          checked_in_at: string
          checked_out_at: string | null
          checked_out_by: string | null
          created_at: string
          expected_leave: string
          full_name: string
          id: string
          location: string | null
          presence_date: string
          reason: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          checked_in_at?: string
          checked_out_at?: string | null
          checked_out_by?: string | null
          created_at?: string
          expected_leave: string
          full_name: string
          id?: string
          location?: string | null
          presence_date?: string
          reason?: string | null
          user_id: string
        }
        Update: {
          checked_in_at?: string
          checked_out_at?: string | null
          checked_out_by?: string | null
          created_at?: string
          expected_leave?: string
          full_name?: string
          id?: string
          location?: string | null
          presence_date?: string
          reason?: string | null
          user_id?: string
        }
        Relationships: []
      }
      analytics_events: {
        Row: {
          action: string | null
          created_at: string
          event_type: string
          id: string
          metadata: Json | null
          page: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action?: string | null
          created_at?: string
          event_type?: string
          id?: string
          metadata?: Json | null
          page: string
          user_id: string
        }
        Update: {
          action?: string | null
          created_at?: string
          event_type?: string
          id?: string
          metadata?: Json | null
          page?: string
          user_id?: string
        }
        Relationships: []
      }
      announcement_publishers: {
        Row: {
          added_by: string | null
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          added_by?: string | null
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      announcements: {
        Row: {
          attachments: Json | null
          author_id: string | null
          content: string
          created_at: string
          id: string
          is_pinned: boolean | null
          kiosk_until: string | null
          links: Json | null
          priority: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attachments?: Json | null
          author_id?: string | null
          content: string
          created_at?: string
          id?: string
          is_pinned?: boolean | null
          kiosk_until?: string | null
          links?: Json | null
          priority?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          attachments?: Json | null
          author_id?: string | null
          content?: string
          created_at?: string
          id?: string
          is_pinned?: boolean | null
          kiosk_until?: string | null
          links?: Json | null
          priority?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          key: string
          updated_at: string
          updated_by: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      approval_links: {
        Row: {
          approver_user_id: string
          created_at: string
          expires_at: string
          id: string
          request_id: string
          request_type: string
          token: string
          used_action: string | null
          used_at: string | null
          used_ip: string | null
        }
        ComputedFields: never
        Insert: {
          approver_user_id: string
          created_at?: string
          expires_at: string
          id?: string
          request_id: string
          request_type?: string
          token: string
          used_action?: string | null
          used_at?: string | null
          used_ip?: string | null
        }
        Update: {
          approver_user_id?: string
          created_at?: string
          expires_at?: string
          id?: string
          request_id?: string
          request_type?: string
          token?: string
          used_action?: string | null
          used_at?: string | null
          used_ip?: string | null
        }
        Relationships: []
      }
      approval_workflow_steps: {
        Row: {
          approver_role: string
          created_at: string
          id: string
          is_optional: boolean
          step_label: string
          step_order: number
          workflow_id: string
        }
        ComputedFields: never
        Insert: {
          approver_role: string
          created_at?: string
          id?: string
          is_optional?: boolean
          step_label: string
          step_order: number
          workflow_id: string
        }
        Update: {
          approver_role?: string
          created_at?: string
          id?: string
          is_optional?: boolean
          step_label?: string
          step_order?: number
          workflow_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "approval_workflow_steps_workflow_id_fkey"
            columns: ["workflow_id"]
            isOneToOne: false
            referencedRelation: "approval_workflows"
            referencedColumns: ["id"]
          },
        ]
      }
      approval_workflows: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          request_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          request_type: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          request_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      archive_access_log: {
        Row: {
          accessed_at: string
          action: string
          document_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accessed_at?: string
          action?: string
          document_id: string
          id?: string
          user_id: string
        }
        Update: {
          accessed_at?: string
          action?: string
          document_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "archive_access_log_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "archive_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      archive_documents: {
        Row: {
          archived_at: string
          created_at: string
          department: string
          description: string | null
          file_name: string | null
          file_size: number | null
          file_url: string | null
          id: string
          nomenclator_category: string
          registration_number: string | null
          retention_expires_at: string | null
          retention_years: number
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string
          created_at?: string
          department: string
          description?: string | null
          file_name?: string | null
          file_size?: number | null
          file_url?: string | null
          id?: string
          nomenclator_category: string
          registration_number?: string | null
          retention_expires_at?: string | null
          retention_years?: number
          uploaded_by?: string | null
        }
        Update: {
          archived_at?: string
          created_at?: string
          department?: string
          description?: string | null
          file_name?: string | null
          file_size?: number | null
          file_url?: string | null
          id?: string
          nomenclator_category?: string
          registration_number?: string | null
          retention_expires_at?: string | null
          retention_years?: number
          uploaded_by?: string | null
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          action: string
          created_at: string
          details: Json | null
          entity_id: string | null
          entity_type: string | null
          id: string
          role_at_time: string | null
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          role_at_time?: string | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          role_at_time?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      auth_login_logs: {
        Row: {
          device_summary: string | null
          id: string
          ip_address: string | null
          is_suspicious: boolean
          login_at: string
          status: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          device_summary?: string | null
          id?: string
          ip_address?: string | null
          is_suspicious?: boolean
          login_at?: string
          status?: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          device_summary?: string | null
          id?: string
          ip_address?: string | null
          is_suspicious?: boolean
          login_at?: string
          status?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      backup_logs: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          performed_by: string | null
          size_info: string | null
          status: string
          type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          performed_by?: string | null
          size_info?: string | null
          status?: string
          type?: string
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          performed_by?: string | null
          size_info?: string | null
          status?: string
          type?: string
        }
        Relationships: []
      }
      changelog_entries: {
        Row: {
          action_label: string | null
          action_url: string | null
          created_at: string
          created_by: string | null
          description: string
          id: string
          impact_level: string
          module: string | null
          target_roles: string[] | null
          title: string
          updated_at: string
          version: string
        }
        ComputedFields: never
        Insert: {
          action_label?: string | null
          action_url?: string | null
          created_at?: string
          created_by?: string | null
          description: string
          id?: string
          impact_level?: string
          module?: string | null
          target_roles?: string[] | null
          title: string
          updated_at?: string
          version: string
        }
        Update: {
          action_label?: string | null
          action_url?: string | null
          created_at?: string
          created_by?: string | null
          description?: string
          id?: string
          impact_level?: string
          module?: string | null
          target_roles?: string[] | null
          title?: string
          updated_at?: string
          version?: string
        }
        Relationships: []
      }
      chat_conversations: {
        Row: {
          admin_id: string | null
          created_at: string
          created_by: string | null
          department: string | null
          group_avatar_url: string | null
          id: string
          name: string | null
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_id?: string | null
          created_at?: string
          created_by?: string | null
          department?: string | null
          group_avatar_url?: string | null
          id?: string
          name?: string | null
          type?: string
          updated_at?: string
        }
        Update: {
          admin_id?: string | null
          created_at?: string
          created_by?: string | null
          department?: string | null
          group_avatar_url?: string | null
          id?: string
          name?: string | null
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          attachment_name: string | null
          attachment_type: string | null
          attachment_url: string | null
          content: string | null
          conversation_id: string
          created_at: string
          id: string
          is_edited: boolean
          sender_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attachment_name?: string | null
          attachment_type?: string | null
          attachment_url?: string | null
          content?: string | null
          conversation_id: string
          created_at?: string
          id?: string
          is_edited?: boolean
          sender_id: string
          updated_at?: string
        }
        Update: {
          attachment_name?: string | null
          attachment_type?: string | null
          attachment_url?: string | null
          content?: string | null
          conversation_id?: string
          created_at?: string
          id?: string
          is_edited?: boolean
          sender_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "chat_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_participants: {
        Row: {
          conversation_id: string
          id: string
          is_pinned: boolean
          joined_at: string
          last_read_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          conversation_id: string
          id?: string
          is_pinned?: boolean
          joined_at?: string
          last_read_at?: string | null
          user_id: string
        }
        Update: {
          conversation_id?: string
          id?: string
          is_pinned?: boolean
          joined_at?: string
          last_read_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_participants_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "chat_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_reactions: {
        Row: {
          created_at: string
          emoji: string
          id: string
          message_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          emoji: string
          id?: string
          message_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          emoji?: string
          id?: string
          message_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_reactions_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "chat_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      communities: {
        Row: {
          avatar_url: string | null
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_archived: boolean
          long_description: string | null
          name: string
          rules: string | null
          slug: string
          updated_at: string
          visibility: Database["public"]["Enums"]["community_visibility"]
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_archived?: boolean
          long_description?: string | null
          name: string
          rules?: string | null
          slug: string
          updated_at?: string
          visibility?: Database["public"]["Enums"]["community_visibility"]
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_archived?: boolean
          long_description?: string | null
          name?: string
          rules?: string | null
          slug?: string
          updated_at?: string
          visibility?: Database["public"]["Enums"]["community_visibility"]
        }
        Relationships: []
      }
      community_invitations: {
        Row: {
          community_id: string
          created_at: string
          id: string
          invitee_id: string
          inviter_id: string
          message: string | null
          responded_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          community_id: string
          created_at?: string
          id?: string
          invitee_id: string
          inviter_id: string
          message?: string | null
          responded_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          community_id?: string
          created_at?: string
          id?: string
          invitee_id?: string
          inviter_id?: string
          message?: string | null
          responded_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_invitations_community_id_fkey"
            columns: ["community_id"]
            isOneToOne: false
            referencedRelation: "communities"
            referencedColumns: ["id"]
          },
        ]
      }
      community_join_requests: {
        Row: {
          community_id: string
          created_at: string
          decided_at: string | null
          decided_by: string | null
          decision_reason: string | null
          id: string
          message: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          community_id: string
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision_reason?: string | null
          id?: string
          message?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          community_id?: string
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision_reason?: string | null
          id?: string
          message?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_join_requests_community_id_fkey"
            columns: ["community_id"]
            isOneToOne: false
            referencedRelation: "communities"
            referencedColumns: ["id"]
          },
        ]
      }
      community_members: {
        Row: {
          community_id: string
          id: string
          joined_at: string
          role: Database["public"]["Enums"]["community_member_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          community_id: string
          id?: string
          joined_at?: string
          role?: Database["public"]["Enums"]["community_member_role"]
          user_id: string
        }
        Update: {
          community_id?: string
          id?: string
          joined_at?: string
          role?: Database["public"]["Enums"]["community_member_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_members_community_id_fkey"
            columns: ["community_id"]
            isOneToOne: false
            referencedRelation: "communities"
            referencedColumns: ["id"]
          },
        ]
      }
      cron_secrets: {
        Row: {
          created_at: string
          name: string
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          name: string
          token: string
        }
        Update: {
          created_at?: string
          name?: string
          token?: string
        }
        Relationships: []
      }
      custom_holidays: {
        Row: {
          created_at: string
          created_by: string | null
          holiday_date: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          holiday_date: string
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          holiday_date?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      custom_roles: {
        Row: {
          color: string
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          key: string
          label: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          key: string
          label: string
          updated_at?: string
        }
        Update: {
          color?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          key?: string
          label?: string
          updated_at?: string
        }
        Relationships: []
      }
      data_correction_requests: {
        Row: {
          admin_notes: string | null
          created_at: string
          current_value: string | null
          field_name: string
          id: string
          reason: string | null
          requested_value: string
          resolved_at: string | null
          resolved_by: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          created_at?: string
          current_value?: string | null
          field_name: string
          id?: string
          reason?: string | null
          requested_value: string
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          admin_notes?: string | null
          created_at?: string
          current_value?: string | null
          field_name?: string
          id?: string
          reason?: string | null
          requested_value?: string
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      decision_registry: {
        Row: {
          author_initials: string | null
          cancel_reason: string | null
          created_at: string
          created_by: string | null
          decision_date: string | null
          edit_reason: string | null
          funding_source: string | null
          id: string
          month: number
          number: number
          status: string
          title: string
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          author_initials?: string | null
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          decision_date?: string | null
          edit_reason?: string | null
          funding_source?: string | null
          id?: string
          month: number
          number: number
          status?: string
          title: string
          updated_at?: string
          year: number
        }
        Update: {
          author_initials?: string | null
          cancel_reason?: string | null
          created_at?: string
          created_by?: string | null
          decision_date?: string | null
          edit_reason?: string | null
          funding_source?: string | null
          id?: string
          month?: number
          number?: number
          status?: string
          title?: string
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
      decision_registry_access: {
        Row: {
          created_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          user_id?: string
        }
        Relationships: []
      }
      doctoral_coordinators: {
        Row: {
          academic_title: string | null
          created_at: string
          created_by: string | null
          doctoral_school: string | null
          email: string | null
          full_name: string
          id: string
          is_active: boolean
          max_students: number | null
          research_field: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          academic_title?: string | null
          created_at?: string
          created_by?: string | null
          doctoral_school?: string | null
          email?: string | null
          full_name: string
          id?: string
          is_active?: boolean
          max_students?: number | null
          research_field?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          academic_title?: string | null
          created_at?: string
          created_by?: string | null
          doctoral_school?: string | null
          email?: string | null
          full_name?: string
          id?: string
          is_active?: boolean
          max_students?: number | null
          research_field?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      doctoral_documents: {
        Row: {
          created_at: string
          doctoral_profile_id: string
          document_type: string
          file_name: string
          file_size: number | null
          id: string
          milestone_id: string | null
          mime_type: string | null
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          storage_path: string
          title: string
          updated_at: string
          uploaded_by: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          doctoral_profile_id: string
          document_type?: string
          file_name: string
          file_size?: number | null
          id?: string
          milestone_id?: string | null
          mime_type?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          storage_path: string
          title: string
          updated_at?: string
          uploaded_by: string
        }
        Update: {
          created_at?: string
          doctoral_profile_id?: string
          document_type?: string
          file_name?: string
          file_size?: number | null
          id?: string
          milestone_id?: string | null
          mime_type?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          storage_path?: string
          title?: string
          updated_at?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "doctoral_documents_doctoral_profile_id_fkey"
            columns: ["doctoral_profile_id"]
            isOneToOne: false
            referencedRelation: "doctoral_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "doctoral_documents_milestone_id_fkey"
            columns: ["milestone_id"]
            isOneToOne: false
            referencedRelation: "doctoral_milestones"
            referencedColumns: ["id"]
          },
        ]
      }
      doctoral_forum_likes: {
        Row: {
          created_at: string
          topic_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          topic_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          topic_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "doctoral_forum_likes_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "doctoral_forum_topics"
            referencedColumns: ["id"]
          },
        ]
      }
      doctoral_forum_replies: {
        Row: {
          author_id: string
          body: string
          created_at: string
          id: string
          is_answer: boolean
          topic_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          body: string
          created_at?: string
          id?: string
          is_answer?: boolean
          topic_id: string
          updated_at?: string
        }
        Update: {
          author_id?: string
          body?: string
          created_at?: string
          id?: string
          is_answer?: boolean
          topic_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "doctoral_forum_replies_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "doctoral_forum_topics"
            referencedColumns: ["id"]
          },
        ]
      }
      doctoral_forum_topics: {
        Row: {
          author_id: string
          body: string
          category: string
          created_at: string
          id: string
          is_pinned: boolean
          is_resolved: boolean
          last_activity_at: string
          like_count: number
          reply_count: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          body: string
          category?: string
          created_at?: string
          id?: string
          is_pinned?: boolean
          is_resolved?: boolean
          last_activity_at?: string
          like_count?: number
          reply_count?: number
          title: string
          updated_at?: string
        }
        Update: {
          author_id?: string
          body?: string
          category?: string
          created_at?: string
          id?: string
          is_pinned?: boolean
          is_resolved?: boolean
          last_activity_at?: string
          like_count?: number
          reply_count?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      doctoral_milestones: {
        Row: {
          completed_at: string | null
          created_at: string
          created_by: string
          description: string | null
          doctoral_profile_id: string
          due_date: string | null
          id: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          created_by: string
          description?: string | null
          doctoral_profile_id: string
          due_date?: string | null
          id?: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          doctoral_profile_id?: string
          due_date?: string | null
          id?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "doctoral_milestones_doctoral_profile_id_fkey"
            columns: ["doctoral_profile_id"]
            isOneToOne: false
            referencedRelation: "doctoral_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      doctoral_notes: {
        Row: {
          author_id: string
          body: string
          created_at: string
          doctoral_profile_id: string
          id: string
          visibility: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          body: string
          created_at?: string
          doctoral_profile_id: string
          id?: string
          visibility?: string
        }
        Update: {
          author_id?: string
          body?: string
          created_at?: string
          doctoral_profile_id?: string
          id?: string
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "doctoral_notes_doctoral_profile_id_fkey"
            columns: ["doctoral_profile_id"]
            isOneToOne: false
            referencedRelation: "doctoral_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      doctoral_profiles: {
        Row: {
          admin_notes: string | null
          coordinator_name: string | null
          coordinator_user_id: string | null
          created_at: string
          doctoral_school: string | null
          email: string
          expected_completion_date: string | null
          full_name: string
          id: string
          phone: string | null
          progress_percent: number
          reviewed_at: string | null
          reviewed_by: string | null
          start_date: string | null
          status: string
          study_year: number | null
          thesis_title: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          coordinator_name?: string | null
          coordinator_user_id?: string | null
          created_at?: string
          doctoral_school?: string | null
          email: string
          expected_completion_date?: string | null
          full_name: string
          id?: string
          phone?: string | null
          progress_percent?: number
          reviewed_at?: string | null
          reviewed_by?: string | null
          start_date?: string | null
          status?: string
          study_year?: number | null
          thesis_title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          admin_notes?: string | null
          coordinator_name?: string | null
          coordinator_user_id?: string | null
          created_at?: string
          doctoral_school?: string | null
          email?: string
          expected_completion_date?: string | null
          full_name?: string
          id?: string
          phone?: string | null
          progress_percent?: number
          reviewed_at?: string | null
          reviewed_by?: string | null
          start_date?: string | null
          status?: string
          study_year?: number | null
          thesis_title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      documents: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          file_url: string | null
          id: string
          name: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          file_url?: string | null
          id?: string
          name: string
          uploaded_by?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          file_url?: string | null
          id?: string
          name?: string
          uploaded_by?: string | null
        }
        Relationships: []
      }
      email_outbox: {
        Row: {
          attempts: number
          created_at: string
          dedupe_key: string
          id: string
          kind: string
          last_error: string | null
          next_attempt_at: string
          payload: NonNullable<Json>
          sent_at: string | null
          status: string
          to_email: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          dedupe_key: string
          id?: string
          kind: string
          last_error?: string | null
          next_attempt_at?: string
          payload?: NonNullable<Json>
          sent_at?: string | null
          status?: string
          to_email: string
        }
        Update: {
          attempts?: number
          created_at?: string
          dedupe_key?: string
          id?: string
          kind?: string
          last_error?: string | null
          next_attempt_at?: string
          payload?: NonNullable<Json>
          sent_at?: string | null
          status?: string
          to_email?: string
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      employee_documents: {
        Row: {
          created_at: string
          description: string | null
          document_type: string
          file_url: string | null
          id: string
          name: string
          uploaded_by: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          document_type: string
          file_url?: string | null
          id?: string
          name: string
          uploaded_by?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          document_type?: string
          file_url?: string | null
          id?: string
          name?: string
          uploaded_by?: string | null
          user_id?: string
        }
        Relationships: []
      }
      employee_personal_data: {
        Row: {
          address_apartment: string | null
          address_block: string | null
          address_city: string | null
          address_county: string | null
          address_floor: string | null
          address_number: string | null
          address_street: string | null
          archive_reason: string | null
          archived_at: string | null
          archived_by: string | null
          ci_expiry_date: string | null
          ci_issued_by: string | null
          ci_issued_date: string | null
          ci_number: string | null
          ci_scan_uploaded_at: string | null
          ci_scan_url: string | null
          ci_series: string | null
          cnp: string
          contract_type: string | null
          created_at: string
          department: string | null
          email: string
          employee_record_id: string | null
          employment_date: string
          first_name: string
          grade: string | null
          id: string
          is_archived: boolean
          last_name: string
          last_updated_by: string | null
          original_id: string | null
          position: string | null
          total_leave_days: number | null
          updated_at: string
          used_leave_days: number | null
        }
        ComputedFields: never
        Insert: {
          address_apartment?: string | null
          address_block?: string | null
          address_city?: string | null
          address_county?: string | null
          address_floor?: string | null
          address_number?: string | null
          address_street?: string | null
          archive_reason?: string | null
          archived_at?: string | null
          archived_by?: string | null
          ci_expiry_date?: string | null
          ci_issued_by?: string | null
          ci_issued_date?: string | null
          ci_number?: string | null
          ci_scan_uploaded_at?: string | null
          ci_scan_url?: string | null
          ci_series?: string | null
          cnp: string
          contract_type?: string | null
          created_at?: string
          department?: string | null
          email: string
          employee_record_id?: string | null
          employment_date: string
          first_name: string
          grade?: string | null
          id?: string
          is_archived?: boolean
          last_name: string
          last_updated_by?: string | null
          original_id?: string | null
          position?: string | null
          total_leave_days?: number | null
          updated_at?: string
          used_leave_days?: number | null
        }
        Update: {
          address_apartment?: string | null
          address_block?: string | null
          address_city?: string | null
          address_county?: string | null
          address_floor?: string | null
          address_number?: string | null
          address_street?: string | null
          archive_reason?: string | null
          archived_at?: string | null
          archived_by?: string | null
          ci_expiry_date?: string | null
          ci_issued_by?: string | null
          ci_issued_date?: string | null
          ci_number?: string | null
          ci_scan_uploaded_at?: string | null
          ci_scan_url?: string | null
          ci_series?: string | null
          cnp?: string
          contract_type?: string | null
          created_at?: string
          department?: string | null
          email?: string
          employee_record_id?: string | null
          employment_date?: string
          first_name?: string
          grade?: string | null
          id?: string
          is_archived?: boolean
          last_name?: string
          last_updated_by?: string | null
          original_id?: string | null
          position?: string | null
          total_leave_days?: number | null
          updated_at?: string
          used_leave_days?: number | null
        }
        Relationships: []
      }
      employee_records: {
        Row: {
          contract_type: string | null
          created_at: string
          hire_date: string | null
          id: string
          remaining_leave_days: number | null
          total_leave_days: number
          updated_at: string
          used_leave_days: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contract_type?: string | null
          created_at?: string
          hire_date?: string | null
          id?: string
          remaining_leave_days?: never
          total_leave_days?: number
          updated_at?: string
          used_leave_days?: number
          user_id: string
        }
        Update: {
          contract_type?: string | null
          created_at?: string
          hire_date?: string | null
          id?: string
          remaining_leave_days?: never
          total_leave_days?: number
          updated_at?: string
          used_leave_days?: number
          user_id?: string
        }
        Relationships: []
      }
      equipment_history: {
        Row: {
          action: string
          created_at: string
          equipment_id: string
          from_user_id: string | null
          id: string
          notes: string | null
          performed_by: string | null
          to_user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          equipment_id: string
          from_user_id?: string | null
          id?: string
          notes?: string | null
          performed_by?: string | null
          to_user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          equipment_id?: string
          from_user_id?: string | null
          id?: string
          notes?: string | null
          performed_by?: string | null
          to_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "equipment_history_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment_items"
            referencedColumns: ["id"]
          },
        ]
      }
      equipment_items: {
        Row: {
          assigned_at: string | null
          assigned_to_user_id: string | null
          brand_model: string | null
          building: string | null
          category: string | null
          created_at: string
          created_by: string | null
          description: string | null
          floor: number | null
          id: string
          inventory_number: string | null
          name: string
          qr_pin_hash: string | null
          room: string | null
          serial_number: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string | null
          assigned_to_user_id?: string | null
          brand_model?: string | null
          building?: string | null
          category?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          floor?: number | null
          id?: string
          inventory_number?: string | null
          name: string
          qr_pin_hash?: string | null
          room?: string | null
          serial_number?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          assigned_at?: string | null
          assigned_to_user_id?: string | null
          brand_model?: string | null
          building?: string | null
          category?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          floor?: number | null
          id?: string
          inventory_number?: string | null
          name?: string
          qr_pin_hash?: string | null
          room?: string | null
          serial_number?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      equipment_pin_settings: {
        Row: {
          created_at: string
          global_pin_hash: string | null
          id: string
          lockout_minutes: number
          max_attempts: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          global_pin_hash?: string | null
          id?: string
          lockout_minutes?: number
          max_attempts?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          global_pin_hash?: string | null
          id?: string
          lockout_minutes?: number
          max_attempts?: number
          updated_at?: string
        }
        Relationships: []
      }
      equipment_software: {
        Row: {
          activity_type: string | null
          antivirus: string | null
          antivirus_year: number | null
          created_at: string
          equipment_id: string
          id: string
          installed_apps: string | null
          license_type: string | null
          license_year: number | null
          licensed_count: string | null
          notes: string | null
          os: string | null
          pc_name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activity_type?: string | null
          antivirus?: string | null
          antivirus_year?: number | null
          created_at?: string
          equipment_id: string
          id?: string
          installed_apps?: string | null
          license_type?: string | null
          license_year?: number | null
          licensed_count?: string | null
          notes?: string | null
          os?: string | null
          pc_name?: string | null
          updated_at?: string
        }
        Update: {
          activity_type?: string | null
          antivirus?: string | null
          antivirus_year?: number | null
          created_at?: string
          equipment_id?: string
          id?: string
          installed_apps?: string | null
          license_type?: string | null
          license_year?: number | null
          licensed_count?: string | null
          notes?: string | null
          os?: string | null
          pc_name?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "equipment_software_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment_items"
            referencedColumns: ["id"]
          },
        ]
      }
      event_publishers: {
        Row: {
          added_by: string | null
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          added_by?: string | null
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      events: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          end_date: string | null
          id: string
          location: string | null
          start_date: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_date?: string | null
          id?: string
          location?: string | null
          start_date: string
          title: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_date?: string | null
          id?: string
          location?: string | null
          start_date?: string
          title?: string
        }
        Relationships: []
      }
      feature_flags: {
        Row: {
          description: string | null
          enabled: boolean
          key: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          enabled?: boolean
          key: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          description?: string | null
          enabled?: boolean
          key?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      gate_presence_access: {
        Row: {
          created_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          user_id?: string
        }
        Relationships: []
      }
      gdpr_officers: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          notes: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          notes?: string | null
          user_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          notes?: string | null
          user_id?: string
        }
        Relationships: []
      }
      gdpr_requests: {
        Row: {
          closed_at: string | null
          created_at: string
          description: string | null
          handled_by: string | null
          id: string
          request_type: string
          response: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          closed_at?: string | null
          created_at?: string
          description?: string | null
          handled_by?: string | null
          id?: string
          request_type: string
          response?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          closed_at?: string | null
          created_at?: string
          description?: string | null
          handled_by?: string | null
          id?: string
          request_type?: string
          response?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      health_check_logs: {
        Row: {
          checked_at: string
          checks: NonNullable<Json>
          id: string
          overall: string
        }
        ComputedFields: never
        Insert: {
          checked_at?: string
          checks?: NonNullable<Json>
          id?: string
          overall?: string
        }
        Update: {
          checked_at?: string
          checks?: NonNullable<Json>
          id?: string
          overall?: string
        }
        Relationships: []
      }
      helpdesk_tickets: {
        Row: {
          admin_notes: string | null
          created_at: string
          email: string
          id: string
          message: string
          metadata: NonNullable<Json>
          name: string
          priority: string
          related_user_id: string | null
          resolved_at: string | null
          resolved_by: string | null
          status: string
          subject: string
          ticket_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          created_at?: string
          email: string
          id?: string
          message: string
          metadata?: NonNullable<Json>
          name: string
          priority?: string
          related_user_id?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          subject?: string
          ticket_type?: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          created_at?: string
          email?: string
          id?: string
          message?: string
          metadata?: NonNullable<Json>
          name?: string
          priority?: string
          related_user_id?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          subject?: string
          ticket_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      hr_requests: {
        Row: {
          approver_id: string | null
          approver_notes: string | null
          created_at: string
          department_head_id: string | null
          department_head_signature: string | null
          department_head_signed_at: string | null
          details: NonNullable<Json>
          employee_signature: string | null
          employee_signed_at: string | null
          generated_content: string | null
          id: string
          request_type: Database["public"]["Enums"]["hr_request_type"]
          status: Database["public"]["Enums"]["hr_request_status"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approver_id?: string | null
          approver_notes?: string | null
          created_at?: string
          department_head_id?: string | null
          department_head_signature?: string | null
          department_head_signed_at?: string | null
          details?: NonNullable<Json>
          employee_signature?: string | null
          employee_signed_at?: string | null
          generated_content?: string | null
          id?: string
          request_type: Database["public"]["Enums"]["hr_request_type"]
          status?: Database["public"]["Enums"]["hr_request_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          approver_id?: string | null
          approver_notes?: string | null
          created_at?: string
          department_head_id?: string | null
          department_head_signature?: string | null
          department_head_signed_at?: string | null
          details?: NonNullable<Json>
          employee_signature?: string | null
          employee_signed_at?: string | null
          generated_content?: string | null
          id?: string
          request_type?: Database["public"]["Enums"]["hr_request_type"]
          status?: Database["public"]["Enums"]["hr_request_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      inventory_pin_attempts: {
        Row: {
          created_at: string
          equipment_id: string | null
          id: string
          ip: string
          success: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          equipment_id?: string | null
          id?: string
          ip: string
          success?: boolean
        }
        Update: {
          created_at?: string
          equipment_id?: string | null
          id?: string
          ip?: string
          success?: boolean
        }
        Relationships: []
      }
      ip_bypass_users: {
        Row: {
          added_by: string | null
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          added_by?: string | null
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      iris_feedback: {
        Row: {
          comment: string | null
          conversation: NonNullable<Json>
          created_at: string
          id: string
          rating: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          conversation?: NonNullable<Json>
          created_at?: string
          id?: string
          rating: number
          user_id: string
        }
        Update: {
          comment?: string | null
          conversation?: NonNullable<Json>
          created_at?: string
          id?: string
          rating?: number
          user_id?: string
        }
        Relationships: []
      }
      leave_approval_delegates: {
        Row: {
          created_at: string
          deactivated_at: string | null
          deactivated_by_user_id: string | null
          delegate_user_id: string
          delegator_user_id: string
          department: string | null
          end_date: string
          id: string
          is_active: boolean
          reason: string | null
          start_date: string
          transferred_at: string | null
          transferred_by_user_id: string | null
          transferred_from_delegation_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deactivated_at?: string | null
          deactivated_by_user_id?: string | null
          delegate_user_id: string
          delegator_user_id: string
          department?: string | null
          end_date: string
          id?: string
          is_active?: boolean
          reason?: string | null
          start_date: string
          transferred_at?: string | null
          transferred_by_user_id?: string | null
          transferred_from_delegation_id?: string | null
        }
        Update: {
          created_at?: string
          deactivated_at?: string | null
          deactivated_by_user_id?: string | null
          delegate_user_id?: string
          delegator_user_id?: string
          department?: string | null
          end_date?: string
          id?: string
          is_active?: boolean
          reason?: string | null
          start_date?: string
          transferred_at?: string | null
          transferred_by_user_id?: string | null
          transferred_from_delegation_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "leave_approval_delegates_transferred_from_delegation_id_fkey"
            columns: ["transferred_from_delegation_id"]
            isOneToOne: false
            referencedRelation: "leave_approval_delegates"
            referencedColumns: ["id"]
          },
        ]
      }
      leave_approvers: {
        Row: {
          approver_email: string | null
          approver_user_id: string | null
          created_at: string
          created_by: string | null
          employee_email: string | null
          employee_user_id: string | null
          id: string
          notes: string | null
        }
        ComputedFields: never
        Insert: {
          approver_email?: string | null
          approver_user_id?: string | null
          created_at?: string
          created_by?: string | null
          employee_email?: string | null
          employee_user_id?: string | null
          id?: string
          notes?: string | null
        }
        Update: {
          approver_email?: string | null
          approver_user_id?: string | null
          created_at?: string
          created_by?: string | null
          employee_email?: string | null
          employee_user_id?: string | null
          id?: string
          notes?: string | null
        }
        Relationships: []
      }
      leave_bonus: {
        Row: {
          bonus_days: number
          created_at: string
          created_by: string | null
          employee_personal_data_id: string
          id: string
          legal_basis: string | null
          reason: string
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          bonus_days?: number
          created_at?: string
          created_by?: string | null
          employee_personal_data_id: string
          id?: string
          legal_basis?: string | null
          reason: string
          updated_at?: string
          year: number
        }
        Update: {
          bonus_days?: number
          created_at?: string
          created_by?: string | null
          employee_personal_data_id?: string
          id?: string
          legal_basis?: string | null
          reason?: string
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
      leave_carryover: {
        Row: {
          close_reason: string | null
          closed_at: string | null
          closed_by: string | null
          created_at: string
          created_by: string | null
          employee_personal_data_id: string
          expires_at: string | null
          from_year: number
          id: string
          initial_days: number
          notes: string | null
          remaining_days: number
          to_year: number
          updated_at: string
          used_days: number
        }
        ComputedFields: never
        Insert: {
          close_reason?: string | null
          closed_at?: string | null
          closed_by?: string | null
          created_at?: string
          created_by?: string | null
          employee_personal_data_id: string
          expires_at?: string | null
          from_year: number
          id?: string
          initial_days?: number
          notes?: string | null
          remaining_days?: number
          to_year: number
          updated_at?: string
          used_days?: number
        }
        Update: {
          close_reason?: string | null
          closed_at?: string | null
          closed_by?: string | null
          created_at?: string
          created_by?: string | null
          employee_personal_data_id?: string
          expires_at?: string | null
          from_year?: number
          id?: string
          initial_days?: number
          notes?: string | null
          remaining_days?: number
          to_year?: number
          updated_at?: string
          used_days?: number
        }
        Relationships: []
      }
      leave_department_approvers: {
        Row: {
          approver_email: string | null
          approver_user_id: string | null
          created_at: string
          created_by: string | null
          department: string
          id: string
          notes: string | null
        }
        ComputedFields: never
        Insert: {
          approver_email?: string | null
          approver_user_id?: string | null
          created_at?: string
          created_by?: string | null
          department: string
          id?: string
          notes?: string | null
        }
        Update: {
          approver_email?: string | null
          approver_user_id?: string | null
          created_at?: string
          created_by?: string | null
          department?: string
          id?: string
          notes?: string | null
        }
        Relationships: []
      }
      leave_replacement_overrides: {
        Row: {
          created_at: string
          created_by: string | null
          employee_epd_id: string
          id: string
          replacement_epd_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          employee_epd_id: string
          id?: string
          replacement_epd_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          employee_epd_id?: string
          id?: string
          replacement_epd_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "leave_replacement_overrides_employee_epd_id_fkey"
            columns: ["employee_epd_id"]
            isOneToOne: false
            referencedRelation: "employee_directory_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_replacement_overrides_employee_epd_id_fkey"
            columns: ["employee_epd_id"]
            isOneToOne: false
            referencedRelation: "employee_personal_data"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_replacement_overrides_replacement_epd_id_fkey"
            columns: ["replacement_epd_id"]
            isOneToOne: false
            referencedRelation: "employee_directory_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_replacement_overrides_replacement_epd_id_fkey"
            columns: ["replacement_epd_id"]
            isOneToOne: false
            referencedRelation: "employee_personal_data"
            referencedColumns: ["id"]
          },
        ]
      }
      leave_requests: {
        Row: {
          approver_id: string | null
          created_at: string
          dept_head_approved_at: string | null
          dept_head_id: string | null
          dept_head_ip: string | null
          dept_head_notes: string | null
          dept_head_signature: string | null
          director_approved_at: string | null
          director_id: string | null
          director_notes: string | null
          edit_reason: string | null
          employee_signature: string | null
          employee_signed_at: string | null
          end_date: string
          epd_id: string | null
          id: string
          is_demo: boolean
          rejected_at: string | null
          rejected_by: string | null
          rejection_reason: string | null
          replacement_epd_id: string | null
          replacement_name: string
          replacement_position: string | null
          request_number: string
          srus_ip: string | null
          srus_officer_name: string | null
          srus_signature: string | null
          srus_signed_at: string | null
          start_date: string
          status: Database["public"]["Enums"]["leave_request_status"]
          updated_at: string
          user_id: string
          working_days: number
          year: number
        }
        ComputedFields: never
        Insert: {
          approver_id?: string | null
          created_at?: string
          dept_head_approved_at?: string | null
          dept_head_id?: string | null
          dept_head_ip?: string | null
          dept_head_notes?: string | null
          dept_head_signature?: string | null
          director_approved_at?: string | null
          director_id?: string | null
          director_notes?: string | null
          edit_reason?: string | null
          employee_signature?: string | null
          employee_signed_at?: string | null
          end_date: string
          epd_id?: string | null
          id?: string
          is_demo?: boolean
          rejected_at?: string | null
          rejected_by?: string | null
          rejection_reason?: string | null
          replacement_epd_id?: string | null
          replacement_name: string
          replacement_position?: string | null
          request_number?: string
          srus_ip?: string | null
          srus_officer_name?: string | null
          srus_signature?: string | null
          srus_signed_at?: string | null
          start_date: string
          status?: Database["public"]["Enums"]["leave_request_status"]
          updated_at?: string
          user_id: string
          working_days?: number
          year?: number
        }
        Update: {
          approver_id?: string | null
          created_at?: string
          dept_head_approved_at?: string | null
          dept_head_id?: string | null
          dept_head_ip?: string | null
          dept_head_notes?: string | null
          dept_head_signature?: string | null
          director_approved_at?: string | null
          director_id?: string | null
          director_notes?: string | null
          edit_reason?: string | null
          employee_signature?: string | null
          employee_signed_at?: string | null
          end_date?: string
          epd_id?: string | null
          id?: string
          is_demo?: boolean
          rejected_at?: string | null
          rejected_by?: string | null
          rejection_reason?: string | null
          replacement_epd_id?: string | null
          replacement_name?: string
          replacement_position?: string | null
          request_number?: string
          srus_ip?: string | null
          srus_officer_name?: string | null
          srus_signature?: string | null
          srus_signed_at?: string | null
          start_date?: string
          status?: Database["public"]["Enums"]["leave_request_status"]
          updated_at?: string
          user_id?: string
          working_days?: number
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "leave_requests_epd_id_fkey"
            columns: ["epd_id"]
            isOneToOne: false
            referencedRelation: "employee_directory_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_requests_epd_id_fkey"
            columns: ["epd_id"]
            isOneToOne: false
            referencedRelation: "employee_personal_data"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_requests_replacement_epd_id_fkey"
            columns: ["replacement_epd_id"]
            isOneToOne: false
            referencedRelation: "employee_directory_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_requests_replacement_epd_id_fkey"
            columns: ["replacement_epd_id"]
            isOneToOne: false
            referencedRelation: "employee_personal_data"
            referencedColumns: ["id"]
          },
        ]
      }
      leave_year_closures: {
        Row: {
          closed_at: string
          closed_by: string | null
          employees_count: number
          reason: string
          year: number
        }
        ComputedFields: never
        Insert: {
          closed_at?: string
          closed_by?: string | null
          employees_count?: number
          reason: string
          year: number
        }
        Update: {
          closed_at?: string
          closed_by?: string | null
          employees_count?: number
          reason?: string
          year?: number
        }
        Relationships: []
      }
      leave_year_entitlements: {
        Row: {
          created_at: string
          days: number
          employee_personal_data_id: string
          id: string
          reason: string | null
          updated_at: string
          updated_by: string | null
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          days: number
          employee_personal_data_id: string
          id?: string
          reason?: string | null
          updated_at?: string
          updated_by?: string | null
          year: number
        }
        Update: {
          created_at?: string
          days?: number
          employee_personal_data_id?: string
          id?: string
          reason?: string | null
          updated_at?: string
          updated_by?: string | null
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "leave_year_entitlements_employee_personal_data_id_fkey"
            columns: ["employee_personal_data_id"]
            isOneToOne: false
            referencedRelation: "employee_directory_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_year_entitlements_employee_personal_data_id_fkey"
            columns: ["employee_personal_data_id"]
            isOneToOne: false
            referencedRelation: "employee_personal_data"
            referencedColumns: ["id"]
          },
        ]
      }
      leave_year_openings: {
        Row: {
          details: Json | null
          employees_count: number
          opened_at: string
          opened_by: string | null
          year: number
        }
        ComputedFields: never
        Insert: {
          details?: Json | null
          employees_count?: number
          opened_at?: string
          opened_by?: string | null
          year: number
        }
        Update: {
          details?: Json | null
          employees_count?: number
          opened_at?: string
          opened_by?: string | null
          year?: number
        }
        Relationships: []
      }
      library_books: {
        Row: {
          autor: string
          borrowed_at: string | null
          borrowed_by: string | null
          cota: string
          created_at: string
          id: string
          inventar: string
          location_status: string
          returned_at: string | null
          titlu: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          autor: string
          borrowed_at?: string | null
          borrowed_by?: string | null
          cota: string
          created_at?: string
          id?: string
          inventar: string
          location_status?: string
          returned_at?: string | null
          titlu: string
          updated_at?: string
        }
        Update: {
          autor?: string
          borrowed_at?: string | null
          borrowed_by?: string | null
          cota?: string
          created_at?: string
          id?: string
          inventar?: string
          location_status?: string
          returned_at?: string | null
          titlu?: string
          updated_at?: string
        }
        Relationships: []
      }
      library_borrow_history: {
        Row: {
          action: string
          created_at: string
          employee_id: string | null
          employee_name: string | null
          id: string
          item_id: string
          item_type: string
          performed_by: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          employee_id?: string | null
          employee_name?: string | null
          id?: string
          item_id: string
          item_type: string
          performed_by?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          employee_id?: string | null
          employee_name?: string | null
          id?: string
          item_id?: string
          item_type?: string
          performed_by?: string | null
        }
        Relationships: []
      }
      library_magazines: {
        Row: {
          an: number
          borrowed_at: string | null
          borrowed_by: string | null
          created_at: string
          id: string
          location_status: string
          numar: string | null
          returned_at: string | null
          titlu: string
          updated_at: string
          volum: string | null
        }
        ComputedFields: never
        Insert: {
          an: number
          borrowed_at?: string | null
          borrowed_by?: string | null
          created_at?: string
          id?: string
          location_status?: string
          numar?: string | null
          returned_at?: string | null
          titlu: string
          updated_at?: string
          volum?: string | null
        }
        Update: {
          an?: number
          borrowed_at?: string | null
          borrowed_by?: string | null
          created_at?: string
          id?: string
          location_status?: string
          numar?: string | null
          returned_at?: string | null
          titlu?: string
          updated_at?: string
          volum?: string | null
        }
        Relationships: []
      }
      maintenance_subscribers: {
        Row: {
          created_at: string
          email: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
        }
        Relationships: []
      }
      medical_consultations: {
        Row: {
          consultation_date: string
          consultation_type: Database["public"]["Enums"]["consultation_type"]
          created_at: string
          diagnosis: string | null
          doctor_id: string | null
          id: string
          medical_record_id: string
          next_consultation_date: string | null
          recommendations: string | null
        }
        ComputedFields: never
        Insert: {
          consultation_date?: string
          consultation_type?: Database["public"]["Enums"]["consultation_type"]
          created_at?: string
          diagnosis?: string | null
          doctor_id?: string | null
          id?: string
          medical_record_id: string
          next_consultation_date?: string | null
          recommendations?: string | null
        }
        Update: {
          consultation_date?: string
          consultation_type?: Database["public"]["Enums"]["consultation_type"]
          created_at?: string
          diagnosis?: string | null
          doctor_id?: string | null
          id?: string
          medical_record_id?: string
          next_consultation_date?: string | null
          recommendations?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "medical_consultations_medical_record_id_fkey"
            columns: ["medical_record_id"]
            isOneToOne: false
            referencedRelation: "medical_records"
            referencedColumns: ["id"]
          },
        ]
      }
      medical_documents: {
        Row: {
          created_at: string
          document_type: string
          file_name: string | null
          file_url: string
          id: string
          medical_record_id: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document_type?: string
          file_name?: string | null
          file_url: string
          id?: string
          medical_record_id: string
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          document_type?: string
          file_name?: string | null
          file_url?: string
          id?: string
          medical_record_id?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "medical_documents_medical_record_id_fkey"
            columns: ["medical_record_id"]
            isOneToOne: false
            referencedRelation: "medical_records"
            referencedColumns: ["id"]
          },
        ]
      }
      medical_dossier_data: {
        Row: {
          alcohol: string | null
          created_at: string
          created_by: string | null
          current_activities: string | null
          epd_id: string
          family_doctor: string | null
          heredo_collateral: string | null
          id: string
          personal_pathological: string | null
          personal_physiological: string | null
          professional_diseases: boolean | null
          professional_diseases_details: string | null
          professional_route: string | null
          professional_training: string | null
          smoking: string | null
          updated_at: string
          work_accidents: boolean | null
          work_accidents_details: string | null
          work_history: Json | null
        }
        ComputedFields: never
        Insert: {
          alcohol?: string | null
          created_at?: string
          created_by?: string | null
          current_activities?: string | null
          epd_id: string
          family_doctor?: string | null
          heredo_collateral?: string | null
          id?: string
          personal_pathological?: string | null
          personal_physiological?: string | null
          professional_diseases?: boolean | null
          professional_diseases_details?: string | null
          professional_route?: string | null
          professional_training?: string | null
          smoking?: string | null
          updated_at?: string
          work_accidents?: boolean | null
          work_accidents_details?: string | null
          work_history?: Json | null
        }
        Update: {
          alcohol?: string | null
          created_at?: string
          created_by?: string | null
          current_activities?: string | null
          epd_id?: string
          family_doctor?: string | null
          heredo_collateral?: string | null
          id?: string
          personal_pathological?: string | null
          personal_physiological?: string | null
          professional_diseases?: boolean | null
          professional_diseases_details?: string | null
          professional_route?: string | null
          professional_training?: string | null
          smoking?: string | null
          updated_at?: string
          work_accidents?: boolean | null
          work_accidents_details?: string | null
          work_history?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "medical_dossier_data_epd_id_fkey"
            columns: ["epd_id"]
            isOneToOne: true
            referencedRelation: "employee_directory_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "medical_dossier_data_epd_id_fkey"
            columns: ["epd_id"]
            isOneToOne: true
            referencedRelation: "employee_personal_data"
            referencedColumns: ["id"]
          },
        ]
      }
      medical_records: {
        Row: {
          chronic_conditions: string | null
          created_at: string
          created_by: string | null
          epd_id: string
          fitness_valid_until: string | null
          id: string
          medical_fitness: Database["public"]["Enums"]["medical_fitness_status"]
          notes: string | null
          restrictions: string | null
          risk_category: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chronic_conditions?: string | null
          created_at?: string
          created_by?: string | null
          epd_id: string
          fitness_valid_until?: string | null
          id?: string
          medical_fitness?: Database["public"]["Enums"]["medical_fitness_status"]
          notes?: string | null
          restrictions?: string | null
          risk_category?: string | null
          updated_at?: string
        }
        Update: {
          chronic_conditions?: string | null
          created_at?: string
          created_by?: string | null
          epd_id?: string
          fitness_valid_until?: string | null
          id?: string
          medical_fitness?: Database["public"]["Enums"]["medical_fitness_status"]
          notes?: string | null
          restrictions?: string | null
          risk_category?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "medical_records_epd_id_fkey"
            columns: ["epd_id"]
            isOneToOne: true
            referencedRelation: "employee_directory_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "medical_records_epd_id_fkey"
            columns: ["epd_id"]
            isOneToOne: true
            referencedRelation: "employee_personal_data"
            referencedColumns: ["id"]
          },
        ]
      }
      medical_scheduled_exams: {
        Row: {
          created_at: string
          created_by: string | null
          epd_id: string
          exam_type: string
          id: string
          notes: string | null
          scheduled_date: string
          status: Database["public"]["Enums"]["exam_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          epd_id: string
          exam_type?: string
          id?: string
          notes?: string | null
          scheduled_date: string
          status?: Database["public"]["Enums"]["exam_status"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          epd_id?: string
          exam_type?: string
          id?: string
          notes?: string | null
          scheduled_date?: string
          status?: Database["public"]["Enums"]["exam_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "medical_scheduled_exams_epd_id_fkey"
            columns: ["epd_id"]
            isOneToOne: false
            referencedRelation: "employee_directory_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "medical_scheduled_exams_epd_id_fkey"
            columns: ["epd_id"]
            isOneToOne: false
            referencedRelation: "employee_personal_data"
            referencedColumns: ["id"]
          },
        ]
      }
      meeting_reminder_logs: {
        Row: {
          attempted_at: string
          created_at: string
          details: NonNullable<Json>
          error_message: string | null
          id: string
          meeting_id: string
          recipients_sent: number
          recipients_total: number
          status_code: number | null
          success: boolean
        }
        ComputedFields: never
        Insert: {
          attempted_at?: string
          created_at?: string
          details?: NonNullable<Json>
          error_message?: string | null
          id?: string
          meeting_id: string
          recipients_sent?: number
          recipients_total?: number
          status_code?: number | null
          success?: boolean
        }
        Update: {
          attempted_at?: string
          created_at?: string
          details?: NonNullable<Json>
          error_message?: string | null
          id?: string
          meeting_id?: string
          recipients_sent?: number
          recipients_total?: number
          status_code?: number | null
          success?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "meeting_reminder_logs_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "meetings"
            referencedColumns: ["id"]
          },
        ]
      }
      meetings: {
        Row: {
          created_at: string
          created_by: string | null
          end_at: string
          id: string
          location: string | null
          notes: string | null
          participants: string | null
          reminder_emails: string[]
          reminder_enabled: boolean
          reminder_offset_minutes: number
          reminder_sent_at: string | null
          start_at: string
          status: Database["public"]["Enums"]["meeting_status"]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          end_at: string
          id?: string
          location?: string | null
          notes?: string | null
          participants?: string | null
          reminder_emails?: string[]
          reminder_enabled?: boolean
          reminder_offset_minutes?: number
          reminder_sent_at?: string | null
          start_at: string
          status?: Database["public"]["Enums"]["meeting_status"]
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          end_at?: string
          id?: string
          location?: string | null
          notes?: string | null
          participants?: string | null
          reminder_emails?: string[]
          reminder_enabled?: boolean
          reminder_offset_minutes?: number
          reminder_sent_at?: string | null
          start_at?: string
          status?: Database["public"]["Enums"]["meeting_status"]
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      mfa_recovery_codes: {
        Row: {
          batch_id: string
          code_hash: string
          created_at: string
          id: string
          used_at: string | null
          used_ip: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          batch_id: string
          code_hash: string
          created_at?: string
          id?: string
          used_at?: string | null
          used_ip?: string | null
          user_id: string
        }
        Update: {
          batch_id?: string
          code_hash?: string
          created_at?: string
          id?: string
          used_at?: string | null
          used_ip?: string | null
          user_id?: string
        }
        Relationships: []
      }
      notification_rules: {
        Row: {
          channel: string
          created_at: string
          id: string
          is_active: boolean
          message_template: string | null
          name: string
          recipient_role: string | null
          recipient_type: string
          trigger_event: string
          trigger_label: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel?: string
          created_at?: string
          id?: string
          is_active?: boolean
          message_template?: string | null
          name: string
          recipient_role?: string | null
          recipient_type?: string
          trigger_event: string
          trigger_label: string
          updated_at?: string
        }
        Update: {
          channel?: string
          created_at?: string
          id?: string
          is_active?: boolean
          message_template?: string | null
          name?: string
          recipient_role?: string | null
          recipient_type?: string
          trigger_event?: string
          trigger_label?: string
          updated_at?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          message: string
          read: boolean
          related_id: string | null
          related_type: string | null
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message: string
          read?: boolean
          related_id?: string | null
          related_type?: string | null
          title: string
          type?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          read?: boolean
          related_id?: string | null
          related_type?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      ops_failures: {
        Row: {
          created_at: string
          error: string | null
          id: string
          kind: string
          last_retry_at: string | null
          resolved_at: string | null
          resolved_by: string | null
          retry_body: Json | null
          retry_count: number
          retry_function: string | null
          source: string
          status: string
          subject: string | null
          target: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error?: string | null
          id?: string
          kind?: string
          last_retry_at?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          retry_body?: Json | null
          retry_count?: number
          retry_function?: string | null
          source: string
          status?: string
          subject?: string | null
          target?: string | null
        }
        Update: {
          created_at?: string
          error?: string | null
          id?: string
          kind?: string
          last_retry_at?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          retry_body?: Json | null
          retry_count?: number
          retry_function?: string | null
          source?: string
          status?: string
          subject?: string | null
          target?: string | null
        }
        Relationships: []
      }
      org_nodes: {
        Row: {
          avatar_url: string | null
          created_at: string
          created_by: string | null
          department: string | null
          id: string
          is_root: boolean
          name: string
          order_index: number
          parent_id: string | null
          position: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          created_by?: string | null
          department?: string | null
          id?: string
          is_root?: boolean
          name: string
          order_index?: number
          parent_id?: string | null
          position?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          created_by?: string | null
          department?: string | null
          id?: string
          is_root?: boolean
          name?: string
          order_index?: number
          parent_id?: string | null
          position?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "org_nodes_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "org_nodes"
            referencedColumns: ["id"]
          },
        ]
      }
      payslip_audit_log: {
        Row: {
          action: string
          batch_id: string | null
          created_at: string
          details: Json | null
          id: string
          ip: string | null
          payslip_id: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          batch_id?: string | null
          created_at?: string
          details?: Json | null
          id?: string
          ip?: string | null
          payslip_id?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          batch_id?: string | null
          created_at?: string
          details?: Json | null
          id?: string
          ip?: string | null
          payslip_id?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payslip_audit_log_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "payslip_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payslip_audit_log_payslip_id_fkey"
            columns: ["payslip_id"]
            isOneToOne: false
            referencedRelation: "payslips"
            referencedColumns: ["id"]
          },
        ]
      }
      payslip_batches: {
        Row: {
          car_attached_count: number
          car_filename: string | null
          created_at: string
          distributed_at: string | null
          error: string | null
          id: string
          last_heartbeat: string | null
          matched_count: number
          month: number
          notes: string | null
          original_file_path: string | null
          original_filename: string
          phase: string | null
          processed_count: number
          status: Database["public"]["Enums"]["payslip_batch_status"]
          total_slips: number
          unmatched_count: number
          updated_at: string
          uploaded_by: string
          year: number
        }
        ComputedFields: never
        Insert: {
          car_attached_count?: number
          car_filename?: string | null
          created_at?: string
          distributed_at?: string | null
          error?: string | null
          id?: string
          last_heartbeat?: string | null
          matched_count?: number
          month: number
          notes?: string | null
          original_file_path?: string | null
          original_filename: string
          phase?: string | null
          processed_count?: number
          status?: Database["public"]["Enums"]["payslip_batch_status"]
          total_slips?: number
          unmatched_count?: number
          updated_at?: string
          uploaded_by: string
          year: number
        }
        Update: {
          car_attached_count?: number
          car_filename?: string | null
          created_at?: string
          distributed_at?: string | null
          error?: string | null
          id?: string
          last_heartbeat?: string | null
          matched_count?: number
          month?: number
          notes?: string | null
          original_file_path?: string | null
          original_filename?: string
          phase?: string | null
          processed_count?: number
          status?: Database["public"]["Enums"]["payslip_batch_status"]
          total_slips?: number
          unmatched_count?: number
          updated_at?: string
          uploaded_by?: string
          year?: number
        }
        Relationships: []
      }
      payslip_issue_reports: {
        Row: {
          created_at: string
          id: string
          payslip_id: string
          reason: string
          reported_by: string
          resolution_notes: string | null
          resolved_at: string | null
          resolved_by: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          payslip_id: string
          reason: string
          reported_by: string
          resolution_notes?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          payslip_id?: string
          reason?: string
          reported_by?: string
          resolution_notes?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payslip_issue_reports_payslip_id_fkey"
            columns: ["payslip_id"]
            isOneToOne: false
            referencedRelation: "payslips"
            referencedColumns: ["id"]
          },
        ]
      }
      payslip_pilot_users: {
        Row: {
          added_by: string | null
          created_at: string
          email: string
          id: string
          notes: string | null
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          created_at?: string
          email: string
          id?: string
          notes?: string | null
        }
        Update: {
          added_by?: string | null
          created_at?: string
          email?: string
          id?: string
          notes?: string | null
        }
        Relationships: []
      }
      payslips: {
        Row: {
          batch_id: string
          car_attached: boolean
          created_at: string
          distributed_at: string | null
          download_count: number
          email_notified_at: string | null
          employee_epd_id: string | null
          file_path: string | null
          file_path_encrypted: string | null
          first_downloaded_at: string | null
          id: string
          marca_detected: string | null
          match_notes: string | null
          match_status: Database["public"]["Enums"]["payslip_match_status"]
          month: number
          name_detected: string
          name_normalized: string
          net_amount: number | null
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          batch_id: string
          car_attached?: boolean
          created_at?: string
          distributed_at?: string | null
          download_count?: number
          email_notified_at?: string | null
          employee_epd_id?: string | null
          file_path?: string | null
          file_path_encrypted?: string | null
          first_downloaded_at?: string | null
          id?: string
          marca_detected?: string | null
          match_notes?: string | null
          match_status?: Database["public"]["Enums"]["payslip_match_status"]
          month: number
          name_detected: string
          name_normalized: string
          net_amount?: number | null
          updated_at?: string
          year: number
        }
        Update: {
          batch_id?: string
          car_attached?: boolean
          created_at?: string
          distributed_at?: string | null
          download_count?: number
          email_notified_at?: string | null
          employee_epd_id?: string | null
          file_path?: string | null
          file_path_encrypted?: string | null
          first_downloaded_at?: string | null
          id?: string
          marca_detected?: string | null
          match_notes?: string | null
          match_status?: Database["public"]["Enums"]["payslip_match_status"]
          month?: number
          name_detected?: string
          name_normalized?: string
          net_amount?: number | null
          updated_at?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "payslips_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "payslip_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payslips_employee_epd_id_fkey"
            columns: ["employee_epd_id"]
            isOneToOne: false
            referencedRelation: "employee_directory_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payslips_employee_epd_id_fkey"
            columns: ["employee_epd_id"]
            isOneToOne: false
            referencedRelation: "employee_personal_data"
            referencedColumns: ["id"]
          },
        ]
      }
      pre_assigned_roles: {
        Row: {
          assigned_by: string | null
          created_at: string
          email: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
        }
        ComputedFields: never
        Insert: {
          assigned_by?: string | null
          created_at?: string
          email: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
        }
        Update: {
          assigned_by?: string | null
          created_at?: string
          email?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
        }
        Relationships: []
      }
      procurement_requests: {
        Row: {
          approver_signature: string | null
          approver_signed_at: string | null
          budget_source: string | null
          category: Database["public"]["Enums"]["procurement_category"]
          cfp_approved_at: string | null
          cfp_notes: string | null
          cfp_officer_id: string | null
          created_at: string
          currency: string
          department: string
          department_head_approved_at: string | null
          department_head_id: string | null
          department_head_notes: string | null
          description: string
          director_approved_at: string | null
          director_id: string | null
          director_notes: string | null
          employee_signature: string | null
          employee_signed_at: string | null
          estimated_value: number
          id: string
          items: NonNullable<Json>
          justification: string
          procurement_approved_at: string | null
          procurement_notes: string | null
          procurement_officer_id: string | null
          rejected_at: string | null
          rejected_by: string | null
          rejection_reason: string | null
          request_number: string
          status: Database["public"]["Enums"]["procurement_status"]
          title: string
          updated_at: string
          urgency: Database["public"]["Enums"]["procurement_urgency"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approver_signature?: string | null
          approver_signed_at?: string | null
          budget_source?: string | null
          category?: Database["public"]["Enums"]["procurement_category"]
          cfp_approved_at?: string | null
          cfp_notes?: string | null
          cfp_officer_id?: string | null
          created_at?: string
          currency?: string
          department: string
          department_head_approved_at?: string | null
          department_head_id?: string | null
          department_head_notes?: string | null
          description: string
          director_approved_at?: string | null
          director_id?: string | null
          director_notes?: string | null
          employee_signature?: string | null
          employee_signed_at?: string | null
          estimated_value: number
          id?: string
          items?: NonNullable<Json>
          justification: string
          procurement_approved_at?: string | null
          procurement_notes?: string | null
          procurement_officer_id?: string | null
          rejected_at?: string | null
          rejected_by?: string | null
          rejection_reason?: string | null
          request_number: string
          status?: Database["public"]["Enums"]["procurement_status"]
          title: string
          updated_at?: string
          urgency?: Database["public"]["Enums"]["procurement_urgency"]
          user_id: string
        }
        Update: {
          approver_signature?: string | null
          approver_signed_at?: string | null
          budget_source?: string | null
          category?: Database["public"]["Enums"]["procurement_category"]
          cfp_approved_at?: string | null
          cfp_notes?: string | null
          cfp_officer_id?: string | null
          created_at?: string
          currency?: string
          department?: string
          department_head_approved_at?: string | null
          department_head_id?: string | null
          department_head_notes?: string | null
          description?: string
          director_approved_at?: string | null
          director_id?: string | null
          director_notes?: string | null
          employee_signature?: string | null
          employee_signed_at?: string | null
          estimated_value?: number
          id?: string
          items?: NonNullable<Json>
          justification?: string
          procurement_approved_at?: string | null
          procurement_notes?: string | null
          procurement_officer_id?: string | null
          rejected_at?: string | null
          rejected_by?: string | null
          rejection_reason?: string | null
          request_number?: string
          status?: Database["public"]["Enums"]["procurement_status"]
          title?: string
          updated_at?: string
          urgency?: Database["public"]["Enums"]["procurement_urgency"]
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          birth_date: string | null
          created_at: string
          department: string | null
          force_mfa_reason: string | null
          force_mfa_reenroll: boolean
          force_mfa_set_at: string | null
          full_name: string
          hire_date: string | null
          id: string
          phone: string | null
          position: string | null
          show_birthday_public: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          birth_date?: string | null
          created_at?: string
          department?: string | null
          force_mfa_reason?: string | null
          force_mfa_reenroll?: boolean
          force_mfa_set_at?: string | null
          full_name: string
          hire_date?: string | null
          id?: string
          phone?: string | null
          position?: string | null
          show_birthday_public?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          birth_date?: string | null
          created_at?: string
          department?: string | null
          force_mfa_reason?: string | null
          force_mfa_reenroll?: boolean
          force_mfa_set_at?: string | null
          full_name?: string
          hire_date?: string | null
          id?: string
          phone?: string | null
          position?: string | null
          show_birthday_public?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      public_profile_settings: {
        Row: {
          bio: string | null
          bio_en: string | null
          created_at: string
          department_en: string | null
          epd_id: string
          facebook_url: string | null
          google_scholar_url: string | null
          id: string
          instagram_url: string | null
          linkedin_url: string | null
          orcid_url: string | null
          phone: string | null
          position_en: string | null
          researchgate_url: string | null
          show_department: boolean
          show_email: boolean
          show_phone: boolean
          show_position: boolean
          tagline: string | null
          tagline_en: string | null
          updated_at: string
          website_url: string | null
          x_url: string | null
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          bio_en?: string | null
          created_at?: string
          department_en?: string | null
          epd_id: string
          facebook_url?: string | null
          google_scholar_url?: string | null
          id?: string
          instagram_url?: string | null
          linkedin_url?: string | null
          orcid_url?: string | null
          phone?: string | null
          position_en?: string | null
          researchgate_url?: string | null
          show_department?: boolean
          show_email?: boolean
          show_phone?: boolean
          show_position?: boolean
          tagline?: string | null
          tagline_en?: string | null
          updated_at?: string
          website_url?: string | null
          x_url?: string | null
        }
        Update: {
          bio?: string | null
          bio_en?: string | null
          created_at?: string
          department_en?: string | null
          epd_id?: string
          facebook_url?: string | null
          google_scholar_url?: string | null
          id?: string
          instagram_url?: string | null
          linkedin_url?: string | null
          orcid_url?: string | null
          phone?: string | null
          position_en?: string | null
          researchgate_url?: string | null
          show_department?: boolean
          show_email?: boolean
          show_phone?: boolean
          show_position?: boolean
          tagline?: string | null
          tagline_en?: string | null
          updated_at?: string
          website_url?: string | null
          x_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "public_profile_settings_epd_id_fkey"
            columns: ["epd_id"]
            isOneToOne: true
            referencedRelation: "employee_directory_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "public_profile_settings_epd_id_fkey"
            columns: ["epd_id"]
            isOneToOne: true
            referencedRelation: "employee_personal_data"
            referencedColumns: ["id"]
          },
        ]
      }
      push_subscriptions: {
        Row: {
          auth_key: string
          created_at: string | null
          device_name: string | null
          endpoint: string
          id: string
          p256dh_key: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth_key: string
          created_at?: string | null
          device_name?: string | null
          endpoint: string
          id?: string
          p256dh_key: string
          user_id: string
        }
        Update: {
          auth_key?: string
          created_at?: string | null
          device_name?: string | null
          endpoint?: string
          id?: string
          p256dh_key?: string
          user_id?: string
        }
        Relationships: []
      }
      push_tokens: {
        Row: {
          created_at: string
          id: string
          platform: string
          token: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          platform?: string
          token: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          platform?: string
          token?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      recreational_activities: {
        Row: {
          category: Database["public"]["Enums"]["activity_category"]
          created_at: string
          created_by: string
          description: string | null
          id: string
          image_url: string | null
          location: string | null
          max_participants: number | null
          scheduled_at: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: Database["public"]["Enums"]["activity_category"]
          created_at?: string
          created_by: string
          description?: string | null
          id?: string
          image_url?: string | null
          location?: string | null
          max_participants?: number | null
          scheduled_at?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          category?: Database["public"]["Enums"]["activity_category"]
          created_at?: string
          created_by?: string
          description?: string | null
          id?: string
          image_url?: string | null
          location?: string | null
          max_participants?: number | null
          scheduled_at?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      registry_assignments: {
        Row: {
          assigned_by: string | null
          assigned_department_key: string | null
          assigned_user_id: string | null
          completed_at: string | null
          created_at: string
          due_date: string | null
          entry_id: string
          id: string
          instructions: string | null
          is_active: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_by?: string | null
          assigned_department_key?: string | null
          assigned_user_id?: string | null
          completed_at?: string | null
          created_at?: string
          due_date?: string | null
          entry_id: string
          id?: string
          instructions?: string | null
          is_active?: boolean
          updated_at?: string
        }
        Update: {
          assigned_by?: string | null
          assigned_department_key?: string | null
          assigned_user_id?: string | null
          completed_at?: string | null
          created_at?: string
          due_date?: string | null
          entry_id?: string
          id?: string
          instructions?: string | null
          is_active?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      registry_entry_links: {
        Row: {
          created_at: string
          created_by: string | null
          from_entry_id: string
          id: string
          link_type: string
          note: string | null
          to_entry_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          from_entry_id: string
          id?: string
          link_type?: string
          note?: string | null
          to_entry_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          from_entry_id?: string
          id?: string
          link_type?: string
          note?: string | null
          to_entry_id?: string
        }
        Relationships: []
      }
      request_routing_rules: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          request_label: string
          request_type: string
          target_department: string | null
          target_role: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          request_label: string
          request_type: string
          target_department?: string | null
          target_role: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          request_label?: string
          request_type?: string
          target_department?: string | null
          target_role?: string
          updated_at?: string
        }
        Relationships: []
      }
      role_page_permissions: {
        Row: {
          can_access: boolean
          created_at: string
          id: string
          page_key: string
          role_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          can_access?: boolean
          created_at?: string
          id?: string
          page_key: string
          role_key: string
          updated_at?: string
        }
        Update: {
          can_access?: boolean
          created_at?: string
          id?: string
          page_key?: string
          role_key?: string
          updated_at?: string
        }
        Relationships: []
      }
      room_bookings: {
        Row: {
          booked_by: string
          created_at: string
          description: string | null
          end_time: string
          id: string
          room: string
          start_time: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          booked_by: string
          created_at?: string
          description?: string | null
          end_time: string
          id?: string
          room: string
          start_time: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          booked_by?: string
          created_at?: string
          description?: string | null
          end_time?: string
          id?: string
          room?: string
          start_time?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      school_visits: {
        Row: {
          approval_no: string | null
          cancelled_at: string | null
          class_level: string | null
          created_at: string
          created_by: string | null
          id: string
          institution: string
          notes: string | null
          participants: number | null
          request_no: string | null
          show_on_kiosk: boolean
          status: string
          teachers: string | null
          updated_at: string
          updated_by: string | null
          visit_date: string
          visit_time: string | null
        }
        ComputedFields: never
        Insert: {
          approval_no?: string | null
          cancelled_at?: string | null
          class_level?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          institution?: string
          notes?: string | null
          participants?: number | null
          request_no?: string | null
          show_on_kiosk?: boolean
          status?: string
          teachers?: string | null
          updated_at?: string
          updated_by?: string | null
          visit_date: string
          visit_time?: string | null
        }
        Update: {
          approval_no?: string | null
          cancelled_at?: string | null
          class_level?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          institution?: string
          notes?: string | null
          participants?: number | null
          request_no?: string | null
          show_on_kiosk?: boolean
          status?: string
          teachers?: string | null
          updated_at?: string
          updated_by?: string | null
          visit_date?: string
          visit_time?: string | null
        }
        Relationships: []
      }
      school_visits_access: {
        Row: {
          created_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          user_id?: string
        }
        Relationships: []
      }
      security_alert_preferences: {
        Row: {
          alert_on_critical_action: boolean | null
          alert_on_new_device: boolean | null
          alert_on_new_ip: boolean | null
          alert_on_role_change: boolean | null
          alert_on_suspicious_login: boolean | null
          created_at: string | null
          email_enabled: boolean | null
          id: string
          push_enabled: boolean | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          alert_on_critical_action?: boolean | null
          alert_on_new_device?: boolean | null
          alert_on_new_ip?: boolean | null
          alert_on_role_change?: boolean | null
          alert_on_suspicious_login?: boolean | null
          created_at?: string | null
          email_enabled?: boolean | null
          id?: string
          push_enabled?: boolean | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          alert_on_critical_action?: boolean | null
          alert_on_new_device?: boolean | null
          alert_on_new_ip?: boolean | null
          alert_on_role_change?: boolean | null
          alert_on_suspicious_login?: boolean | null
          created_at?: string | null
          email_enabled?: boolean | null
          id?: string
          push_enabled?: boolean | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      security_events: {
        Row: {
          acknowledged: boolean
          created_at: string
          details: Json | null
          event_type: string
          id: string
          ip_address: string | null
          severity: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          acknowledged?: boolean
          created_at?: string
          details?: Json | null
          event_type: string
          id?: string
          ip_address?: string | null
          severity?: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          acknowledged?: boolean
          created_at?: string
          details?: Json | null
          event_type?: string
          id?: string
          ip_address?: string | null
          severity?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      security_incidents: {
        Row: {
          assigned_to: string | null
          attachment_path: string | null
          created_at: string
          description: string
          hr_relevant: boolean
          id: string
          incident_type: string
          occurred_at: string
          reporter_user_id: string
          resolution_notes: string | null
          severity: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          attachment_path?: string | null
          created_at?: string
          description: string
          hr_relevant?: boolean
          id?: string
          incident_type: string
          occurred_at?: string
          reporter_user_id: string
          resolution_notes?: string | null
          severity?: string
          status?: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          attachment_path?: string | null
          created_at?: string
          description?: string
          hr_relevant?: boolean
          id?: string
          incident_type?: string
          occurred_at?: string
          reporter_user_id?: string
          resolution_notes?: string | null
          severity?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      security_quiz_attempts: {
        Row: {
          answers: NonNullable<Json>
          completed_at: string
          created_at: string
          id: string
          risk_level: string
          score: number
          total_questions: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          completed_at?: string
          created_at?: string
          id?: string
          risk_level?: string
          score?: number
          total_questions?: number
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          completed_at?: string
          created_at?: string
          id?: string
          risk_level?: string
          score?: number
          total_questions?: number
          user_id?: string
        }
        Relationships: []
      }
      security_quiz_questions: {
        Row: {
          category: string
          correct_answers: NonNullable<Json>
          created_at: string
          created_by: string | null
          difficulty: string
          explanation: string | null
          id: string
          is_active: boolean
          options: NonNullable<Json>
          order_index: number
          question_text: string
          question_type: string
          scenario_text: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          correct_answers?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          difficulty?: string
          explanation?: string | null
          id?: string
          is_active?: boolean
          options?: NonNullable<Json>
          order_index?: number
          question_text: string
          question_type?: string
          scenario_text?: string | null
          updated_at?: string
        }
        Update: {
          category?: string
          correct_answers?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          difficulty?: string
          explanation?: string | null
          id?: string
          is_active?: boolean
          options?: NonNullable<Json>
          order_index?: number
          question_text?: string
          question_type?: string
          scenario_text?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      social_comment_reactions: {
        Row: {
          comment_id: string
          created_at: string
          reaction: Database["public"]["Enums"]["social_reaction_type"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comment_id: string
          created_at?: string
          reaction?: Database["public"]["Enums"]["social_reaction_type"]
          user_id: string
        }
        Update: {
          comment_id?: string
          created_at?: string
          reaction?: Database["public"]["Enums"]["social_reaction_type"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "social_comment_reactions_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "social_post_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      social_post_attachments: {
        Row: {
          created_at: string
          file_name: string
          file_size: number
          id: string
          kind: string
          mime_type: string
          post_id: string
          storage_path: string
          uploader_id: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          file_size?: number
          id?: string
          kind: string
          mime_type: string
          post_id: string
          storage_path: string
          uploader_id: string
          url: string
        }
        Update: {
          created_at?: string
          file_name?: string
          file_size?: number
          id?: string
          kind?: string
          mime_type?: string
          post_id?: string
          storage_path?: string
          uploader_id?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "social_post_attachments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "social_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      social_post_bookmarks: {
        Row: {
          created_at: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "social_post_bookmarks_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "social_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      social_post_comments: {
        Row: {
          author_id: string
          content: string
          created_at: string
          edited_at: string | null
          id: string
          parent_comment_id: string | null
          post_id: string
          reaction_count: number
        }
        ComputedFields: never
        Insert: {
          author_id: string
          content: string
          created_at?: string
          edited_at?: string | null
          id?: string
          parent_comment_id?: string | null
          post_id: string
          reaction_count?: number
        }
        Update: {
          author_id?: string
          content?: string
          created_at?: string
          edited_at?: string | null
          id?: string
          parent_comment_id?: string | null
          post_id?: string
          reaction_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "social_post_comments_parent_comment_id_fkey"
            columns: ["parent_comment_id"]
            isOneToOne: false
            referencedRelation: "social_post_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "social_post_comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "social_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      social_post_likes: {
        Row: {
          created_at: string
          post_id: string
          reaction: Database["public"]["Enums"]["social_reaction_type"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          post_id: string
          reaction?: Database["public"]["Enums"]["social_reaction_type"]
          user_id: string
        }
        Update: {
          created_at?: string
          post_id?: string
          reaction?: Database["public"]["Enums"]["social_reaction_type"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "social_post_likes_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "social_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      social_post_mentions: {
        Row: {
          comment_id: string | null
          created_at: string
          id: string
          mentioned_by: string
          mentioned_user_id: string
          post_id: string | null
        }
        ComputedFields: never
        Insert: {
          comment_id?: string | null
          created_at?: string
          id?: string
          mentioned_by: string
          mentioned_user_id: string
          post_id?: string | null
        }
        Update: {
          comment_id?: string | null
          created_at?: string
          id?: string
          mentioned_by?: string
          mentioned_user_id?: string
          post_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "social_post_mentions_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "social_post_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "social_post_mentions_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "social_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      social_posts: {
        Row: {
          author_id: string
          comment_count: number
          community_id: string | null
          content: string
          created_at: string
          edited_at: string | null
          id: string
          is_pinned: boolean
          like_count: number
          pinned_at: string | null
          pinned_by: string | null
          shared_from_post_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          comment_count?: number
          community_id?: string | null
          content: string
          created_at?: string
          edited_at?: string | null
          id?: string
          is_pinned?: boolean
          like_count?: number
          pinned_at?: string | null
          pinned_by?: string | null
          shared_from_post_id?: string | null
          updated_at?: string
        }
        Update: {
          author_id?: string
          comment_count?: number
          community_id?: string | null
          content?: string
          created_at?: string
          edited_at?: string | null
          id?: string
          is_pinned?: boolean
          like_count?: number
          pinned_at?: string | null
          pinned_by?: string | null
          shared_from_post_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "social_posts_community_id_fkey"
            columns: ["community_id"]
            isOneToOne: false
            referencedRelation: "communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "social_posts_shared_from_post_id_fkey"
            columns: ["shared_from_post_id"]
            isOneToOne: false
            referencedRelation: "social_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      social_settings: {
        Row: {
          key: string
          updated_at: string
          updated_by: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      suggestion_comments: {
        Row: {
          content: string
          created_at: string
          id: string
          is_admin_reply: boolean
          suggestion_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          is_admin_reply?: boolean
          suggestion_id: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          is_admin_reply?: boolean
          suggestion_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "suggestion_comments_suggestion_id_fkey"
            columns: ["suggestion_id"]
            isOneToOne: false
            referencedRelation: "suggestions"
            referencedColumns: ["id"]
          },
        ]
      }
      suggestion_votes: {
        Row: {
          created_at: string
          id: string
          suggestion_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          suggestion_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          suggestion_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "suggestion_votes_suggestion_id_fkey"
            columns: ["suggestion_id"]
            isOneToOne: false
            referencedRelation: "suggestions"
            referencedColumns: ["id"]
          },
        ]
      }
      suggestions: {
        Row: {
          admin_responded_at: string | null
          admin_responded_by: string | null
          admin_response: string | null
          category: string
          comment_count: number
          created_at: string
          description: string
          id: string
          is_anonymous: boolean
          priority: Database["public"]["Enums"]["suggestion_priority"]
          status: Database["public"]["Enums"]["suggestion_status"]
          target_module: string | null
          title: string
          type: Database["public"]["Enums"]["suggestion_type"]
          updated_at: string
          user_id: string | null
          vote_count: number
        }
        ComputedFields: never
        Insert: {
          admin_responded_at?: string | null
          admin_responded_by?: string | null
          admin_response?: string | null
          category?: string
          comment_count?: number
          created_at?: string
          description: string
          id?: string
          is_anonymous?: boolean
          priority?: Database["public"]["Enums"]["suggestion_priority"]
          status?: Database["public"]["Enums"]["suggestion_status"]
          target_module?: string | null
          title: string
          type?: Database["public"]["Enums"]["suggestion_type"]
          updated_at?: string
          user_id?: string | null
          vote_count?: number
        }
        Update: {
          admin_responded_at?: string | null
          admin_responded_by?: string | null
          admin_response?: string | null
          category?: string
          comment_count?: number
          created_at?: string
          description?: string
          id?: string
          is_anonymous?: boolean
          priority?: Database["public"]["Enums"]["suggestion_priority"]
          status?: Database["public"]["Enums"]["suggestion_status"]
          target_module?: string | null
          title?: string
          type?: Database["public"]["Enums"]["suggestion_type"]
          updated_at?: string
          user_id?: string | null
          vote_count?: number
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      system_incidents: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          resolved_at: string | null
          severity: string
          started_at: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          resolved_at?: string | null
          severity?: string
          started_at?: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          resolved_at?: string | null
          severity?: string
          started_at?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      trusted_auth_devices: {
        Row: {
          created_at: string
          created_ip: string | null
          device_token_hash: string
          expires_at: string
          friendly_name: string | null
          id: string
          last_ip: string | null
          last_used_at: string | null
          revoked_at: string | null
          revoked_reason: string | null
          user_agent_summary: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_ip?: string | null
          device_token_hash: string
          expires_at: string
          friendly_name?: string | null
          id?: string
          last_ip?: string | null
          last_used_at?: string | null
          revoked_at?: string | null
          revoked_reason?: string | null
          user_agent_summary?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          created_ip?: string | null
          device_token_hash?: string
          expires_at?: string
          friendly_name?: string | null
          id?: string
          last_ip?: string | null
          last_used_at?: string | null
          revoked_at?: string | null
          revoked_reason?: string | null
          user_agent_summary?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_custom_roles: {
        Row: {
          assigned_by: string | null
          created_at: string
          custom_role_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_by?: string | null
          created_at?: string
          custom_role_id: string
          id?: string
          user_id: string
        }
        Update: {
          assigned_by?: string | null
          created_at?: string
          custom_role_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_custom_roles_custom_role_id_fkey"
            columns: ["custom_role_id"]
            isOneToOne: false
            referencedRelation: "custom_roles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_dashboard_layouts: {
        Row: {
          updated_at: string
          user_id: string
          widgets: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          updated_at?: string
          user_id: string
          widgets?: NonNullable<Json>
        }
        Update: {
          updated_at?: string
          user_id?: string
          widgets?: NonNullable<Json>
        }
        Relationships: []
      }
      user_onboarding: {
        Row: {
          completed_at: string | null
          created_at: string
          id: string
          tour_completed: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          id?: string
          tour_completed?: boolean
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          id?: string
          tour_completed?: boolean
          user_id?: string
        }
        Relationships: []
      }
      user_presence: {
        Row: {
          is_online: boolean
          last_seen_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          is_online?: boolean
          last_seen_at?: string
          user_id: string
        }
        Update: {
          is_online?: boolean
          last_seen_at?: string
          user_id?: string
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
      user_signatures: {
        Row: {
          created_at: string
          id: string
          is_default: boolean
          label: string
          signature_data: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_default?: boolean
          label?: string
          signature_data: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_default?: boolean
          label?: string
          signature_data?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      employee_directory: {
        Row: {
          avatar_url: string | null
          birth_date: string | null
          created_at: string | null
          department: string | null
          full_name: string | null
          id: string | null
          position: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          birth_date?: string | null
          created_at?: string | null
          department?: string | null
          full_name?: string | null
          id?: string | null
          position?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          avatar_url?: string | null
          birth_date?: string | null
          created_at?: string | null
          department?: string | null
          full_name?: string | null
          id?: string | null
          position?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      employee_directory_full: {
        Row: {
          avatar_url: string | null
          department: string | null
          email: string | null
          first_name: string | null
          full_name: string | null
          id: string | null
          last_name: string | null
          position: string | null
          user_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      profiles_chat_safe: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          department: string | null
          full_name: string | null
          id: string | null
          position: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          department?: string | null
          full_name?: string | null
          id?: string | null
          position?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          department?: string | null
          full_name?: string | null
          id?: string | null
          position?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      public_profiles_safe: {
        Row: {
          bio: string | null
          bio_en: string | null
          created_at: string | null
          department_en: string | null
          epd_id: string | null
          facebook_url: string | null
          google_scholar_url: string | null
          id: string | null
          instagram_url: string | null
          linkedin_url: string | null
          orcid_url: string | null
          phone: string | null
          position_en: string | null
          researchgate_url: string | null
          show_department: boolean | null
          show_email: boolean | null
          show_phone: boolean | null
          show_position: boolean | null
          tagline: string | null
          tagline_en: string | null
          updated_at: string | null
          website_url: string | null
          x_url: string | null
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          bio_en?: string | null
          created_at?: string | null
          department_en?: never
          epd_id?: string | null
          facebook_url?: string | null
          google_scholar_url?: string | null
          id?: string | null
          instagram_url?: string | null
          linkedin_url?: string | null
          orcid_url?: string | null
          phone?: never
          position_en?: never
          researchgate_url?: string | null
          show_department?: boolean | null
          show_email?: boolean | null
          show_phone?: boolean | null
          show_position?: boolean | null
          tagline?: string | null
          tagline_en?: string | null
          updated_at?: string | null
          website_url?: string | null
          x_url?: string | null
        }
        Update: {
          bio?: string | null
          bio_en?: string | null
          created_at?: string | null
          department_en?: never
          epd_id?: string | null
          facebook_url?: string | null
          google_scholar_url?: string | null
          id?: string | null
          instagram_url?: string | null
          linkedin_url?: string | null
          orcid_url?: string | null
          phone?: never
          position_en?: never
          researchgate_url?: string | null
          show_department?: boolean | null
          show_email?: boolean | null
          show_phone?: boolean | null
          show_position?: boolean | null
          tagline?: string | null
          tagline_en?: string | null
          updated_at?: string | null
          website_url?: string | null
          x_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "public_profile_settings_epd_id_fkey"
            columns: ["epd_id"]
            isOneToOne: true
            referencedRelation: "employee_directory_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "public_profile_settings_epd_id_fkey"
            columns: ["epd_id"]
            isOneToOne: true
            referencedRelation: "employee_personal_data"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      _submit_registry_request_verified: {
        Args: {
          _actor_ip: unknown
          _actor_user_agent: string
          _actor_user_id: string
          _payload: Json
        }
        Returns: string
      }
      approve_registry_request: {
        Args: {
          _override_date?: string
          _override_reason?: string
          _request_id: string
        }
        Returns: string
      }
      archive_same_department: {
        Args: { _doc_department: string }
        Returns: boolean
      }
      assign_registry_entry: {
        Args: {
          _department_key?: string
          _due_date?: string
          _entry_id: string
          _instructions?: string
          _user_id?: string
        }
        Returns: string
      }
      can_access_decision_registry: {
        Args: { _user_id: string }
        Returns: boolean
      }
      can_access_doctoral_forum: {
        Args: { _user_id: string }
        Returns: boolean
      }
      can_access_school_visits: { Args: { _user_id: string }; Returns: boolean }
      can_manage_communities: { Args: { _user_id: string }; Returns: boolean }
      can_manage_content: { Args: { _user_id: string }; Returns: boolean }
      can_manage_doctoral: { Args: { _user_id: string }; Returns: boolean }
      can_manage_hr: { Args: { _user_id: string }; Returns: boolean }
      can_manage_library: { Args: { _user_id: string }; Returns: boolean }
      can_manage_medical: { Args: { _user_id: string }; Returns: boolean }
      can_manage_meetings: { Args: { _user_id: string }; Returns: boolean }
      can_manage_procurement: { Args: { _user_id: string }; Returns: boolean }
      can_manage_salarizare: { Args: { _user_id: string }; Returns: boolean }
      can_publish_announcements: {
        Args: { _user_id: string }
        Returns: boolean
      }
      can_publish_events: { Args: { _user_id: string }; Returns: boolean }
      can_view_gate_presence: { Args: { _user_id: string }; Returns: boolean }
      can_view_institute_leave: { Args: { _user_id: string }; Returns: boolean }
      can_view_medical_status: { Args: { _user_id: string }; Returns: boolean }
      can_view_restricted_management: {
        Args: { _user_id: string }
        Returns: boolean
      }
      can_view_sensitive_profile_data: {
        Args: { _profile_user_id: string; _viewer_id: string }
        Returns: boolean
      }
      cancel_registry_entry: {
        Args: { _entry_id: string; _reason: string }
        Returns: undefined
      }
      close_leave_carryover: {
        Args: { _from_year: number; _reason: string; _to_year: number }
        Returns: number
      }
      close_leave_year: {
        Args: { _reason: string; _year: number }
        Returns: number
      }
      ensure_department_group: { Args: { _user_id: string }; Returns: string }
      ensure_registry_temp_sequence: {
        Args: { _department_key: string }
        Returns: undefined
      }
      epd_same_department: { Args: { _epd_id: string }; Returns: boolean }
      generate_leave_request_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_procurement_request_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_delegated_leave_calendar: { Args: { _month: string }; Returns: Json }
      get_hr_leave_requests: {
        Args: { p_field?: string; p_from?: string; p_to?: string }
        Returns: {
          approver_id: string | null
          created_at: string
          dept_head_approved_at: string | null
          dept_head_id: string | null
          dept_head_ip: string | null
          dept_head_notes: string | null
          dept_head_signature: string | null
          director_approved_at: string | null
          director_id: string | null
          director_notes: string | null
          edit_reason: string | null
          employee_signature: string | null
          employee_signed_at: string | null
          end_date: string
          epd_id: string | null
          id: string
          is_demo: boolean
          rejected_at: string | null
          rejected_by: string | null
          rejection_reason: string | null
          replacement_epd_id: string | null
          replacement_name: string
          replacement_position: string | null
          request_number: string
          srus_ip: string | null
          srus_officer_name: string | null
          srus_signature: string | null
          srus_signed_at: string | null
          start_date: string
          status: Database["public"]["Enums"]["leave_request_status"]
          updated_at: string
          user_id: string
          working_days: number
          year: number
        }[]
        SetofOptions: {
          from: "*"
          to: "leave_requests"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_leave_replacement_options: {
        Args: { _employee_epd_id: string }
        Returns: {
          first_name: string
          id: string
          job_position: string
          last_name: string
        }[]
      }
      get_meeting_default_recipients: {
        Args: Record<PropertyKey, never>
        Returns: string[]
      }
      get_user_department: { Args: { _user_id: string }; Returns: string }
      get_user_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      grant_doctoral_access: {
        Args: {
          _coordinator_user_id?: string
          _study_year?: number
          _thesis_title?: string
          _user_id: string
        }
        Returns: string
      }
      has_leave_replacement_conflict: {
        Args: {
          _end_date: string
          _epd_id: string
          _exclude_leave_request_id?: string
          _start_date: string
        }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_activity_organizer: { Args: { _user_id: string }; Returns: boolean }
      is_chat_conversation_creator: {
        Args: { _conversation_id: string; _user_id: string }
        Returns: boolean
      }
      is_chat_participant: {
        Args: { _conversation_id: string; _user_id: string }
        Returns: boolean
      }
      is_community_admin: {
        Args: { _community_id: string; _user_id: string }
        Returns: boolean
      }
      is_community_member: {
        Args: { _community_id: string; _user_id: string }
        Returns: boolean
      }
      is_community_moderator: {
        Args: { _community_id: string; _user_id: string }
        Returns: boolean
      }
      is_doctoral_coordinator: { Args: { _user_id: string }; Returns: boolean }
      is_gdpr_officer: { Args: { _user_id: string }; Returns: boolean }
      is_ip_bypass_user: { Args: { _user_id: string }; Returns: boolean }
      is_leave_approver_for_epd: {
        Args: { _epd_id: string; _user_id: string }
        Returns: boolean
      }
      is_leave_approver_for_request: {
        Args: { _request_id: string; _user_id: string }
        Returns: boolean
      }
      is_payslip_pilot_user: { Args: { _user_id: string }; Returns: boolean }
      kiosk_today_visits: {
        Args: Record<PropertyKey, never>
        Returns: {
          class_level: string
          institution: string
          participants: number
          visit_time: string
        }[]
      }
      leave_standard_days: { Args: { _year: number }; Returns: number }
      link_registry_entries: {
        Args: {
          _from_entry_id: string
          _link_type?: string
          _to_entry_id: string
        }
        Returns: string
      }
      log_audit_event: {
        Args: {
          _action: string
          _details?: Json
          _entity_id?: string
          _entity_type?: string
          _user_id: string
        }
        Returns: undefined
      }
      notify_doctoral_student: {
        Args: {
          _message: string
          _profile_id: string
          _title: string
          _type?: string
        }
        Returns: undefined
      }
      open_advent_day: {
        Args: { _day: number }
        Returns: {
          advent_day: number
          message: string
          opened_on: string
        }[]
      }
      open_leave_year: {
        Args: { _force?: boolean; _year: number }
        Returns: number
      }
      recalculate_leave_balance: {
        Args: { target_epd_id?: string }
        Returns: {
          carryover_remaining: number
          carryover_used: number
          current_used: number
          employee_name: string
          epd_id: string
          total_co_days: number
        }[]
      }
      review_doctoral_application: {
        Args: { _decision: string; _notes?: string; _profile_id: string }
        Returns: undefined
      }
      revoke_all_trusted_devices: {
        Args: { _reason: string; _user_id: string }
        Returns: number
      }
      revoke_doctoral_access: { Args: { _user_id: string }; Returns: undefined }
      social_setting_enabled: {
        Args: { _default?: boolean; _key: string }
        Returns: boolean
      }
      storage_archive_department_match: {
        Args: { _name: string }
        Returns: boolean
      }
      sync_existing_employees: {
        Args: Record<PropertyKey, never>
        Returns: {
          emails_matched: string[]
          synced_count: number
        }[]
      }
      user_same_department: {
        Args: { _target_user_id: string }
        Returns: boolean
      }
    }
    Enums: {
      activity_category:
        | "film"
        | "muzica"
        | "jocuri"
        | "quiz"
        | "creativ"
        | "socializare"
        | "altele"
      app_role:
        | "admin"
        | "user"
        | "super_admin"
        | "department_head"
        | "secretariat"
        | "director"
        | "hr"
        | "achizitii_contabilitate"
        | "sef"
        | "sef_srus"
        | "director_institut"
        | "director_adjunct"
        | "secretar_stiintific"
        | "bibliotecar"
        | "salarizare"
        | "achizitii"
        | "contabilitate"
        | "oficiu_juridic"
        | "compartiment_comunicare"
        | "medic_medicina_muncii"
        | "pensionar_colaborator"
        | "doctorand"
        | "doctorand_pending"
      audience_status: "pending" | "confirmed" | "completed" | "cancelled"
      community_member_role: "admin" | "member" | "moderator"
      community_visibility: "public" | "private"
      consultation_type:
        | "angajare"
        | "periodic"
        | "reluare"
        | "urgenta"
        | "altele"
      document_direction: "incoming" | "outgoing"
      exam_status: "scheduled" | "completed" | "missed" | "cancelled"
      hr_request_status: "pending" | "approved" | "rejected"
      hr_request_type: "concediu" | "adeverinta" | "delegatie" | "demisie"
      leave_request_status:
        | "draft"
        | "pending_director"
        | "pending_department_head"
        | "pending_srus"
        | "approved"
        | "rejected"
      medical_fitness_status: "apt" | "apt_conditionat" | "inapt" | "pending"
      meeting_status: "scheduled" | "cancelled" | "completed"
      payslip_batch_status: "processing" | "ready" | "distributed" | "failed"
      payslip_match_status:
        | "matched"
        | "needs_confirm"
        | "unmatched"
        | "duplicate_name"
        | "distributed"
      procurement_category:
        | "consumabile_laborator"
        | "echipamente_it"
        | "birotica"
        | "echipamente_cercetare"
        | "servicii"
        | "mobilier"
        | "altele"
      procurement_status:
        | "draft"
        | "pending_department_head"
        | "pending_procurement"
        | "pending_director"
        | "pending_cfp"
        | "approved"
        | "rejected"
      procurement_urgency: "normal" | "urgent" | "foarte_urgent"
      social_reaction_type: "like" | "love" | "haha" | "wow" | "sad" | "angry"
      suggestion_priority: "low" | "medium" | "high"
      suggestion_status:
        | "new"
        | "in_review"
        | "approved"
        | "in_progress"
        | "implemented"
        | "rejected"
      suggestion_type: "idea" | "feedback" | "problem" | "improvement"
      visitor_status: "expected" | "checked_in" | "checked_out" | "cancelled"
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
      activity_category: [
        "film",
        "muzica",
        "jocuri",
        "quiz",
        "creativ",
        "socializare",
        "altele",
      ],
      app_role: [
        "admin",
        "user",
        "super_admin",
        "department_head",
        "secretariat",
        "director",
        "hr",
        "achizitii_contabilitate",
        "sef",
        "sef_srus",
        "director_institut",
        "director_adjunct",
        "secretar_stiintific",
        "bibliotecar",
        "salarizare",
        "achizitii",
        "contabilitate",
        "oficiu_juridic",
        "compartiment_comunicare",
        "medic_medicina_muncii",
        "pensionar_colaborator",
        "doctorand",
        "doctorand_pending",
      ],
      audience_status: ["pending", "confirmed", "completed", "cancelled"],
      community_member_role: ["admin", "member", "moderator"],
      community_visibility: ["public", "private"],
      consultation_type: [
        "angajare",
        "periodic",
        "reluare",
        "urgenta",
        "altele",
      ],
      document_direction: ["incoming", "outgoing"],
      exam_status: ["scheduled", "completed", "missed", "cancelled"],
      hr_request_status: ["pending", "approved", "rejected"],
      hr_request_type: ["concediu", "adeverinta", "delegatie", "demisie"],
      leave_request_status: [
        "draft",
        "pending_director",
        "pending_department_head",
        "pending_srus",
        "approved",
        "rejected",
      ],
      medical_fitness_status: ["apt", "apt_conditionat", "inapt", "pending"],
      meeting_status: ["scheduled", "cancelled", "completed"],
      payslip_batch_status: ["processing", "ready", "distributed", "failed"],
      payslip_match_status: [
        "matched",
        "needs_confirm",
        "unmatched",
        "duplicate_name",
        "distributed",
      ],
      procurement_category: [
        "consumabile_laborator",
        "echipamente_it",
        "birotica",
        "echipamente_cercetare",
        "servicii",
        "mobilier",
        "altele",
      ],
      procurement_status: [
        "draft",
        "pending_department_head",
        "pending_procurement",
        "pending_director",
        "pending_cfp",
        "approved",
        "rejected",
      ],
      procurement_urgency: ["normal", "urgent", "foarte_urgent"],
      social_reaction_type: ["like", "love", "haha", "wow", "sad", "angry"],
      suggestion_priority: ["low", "medium", "high"],
      suggestion_status: [
        "new",
        "in_review",
        "approved",
        "in_progress",
        "implemented",
        "rejected",
      ],
      suggestion_type: ["idea", "feedback", "problem", "improvement"],
      visitor_status: ["expected", "checked_in", "checked_out", "cancelled"],
    },
  },
} as const
