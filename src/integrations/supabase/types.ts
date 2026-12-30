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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      analysis_results: {
        Row: {
          claim_id: string
          contradictions: NonNullable<Json>
          created_at: string
          deadline_date: string | null
          deadline_note: string | null
          engine: string
          financial_amounts: NonNullable<Json>
          id: string
          important_dates: NonNullable<Json>
          key_clauses: NonNullable<Json>
          key_entities: Json | null
          missing_information: NonNullable<Json>
          next_steps: NonNullable<Json>
          rejection_reasons: NonNullable<Json>
          strength_improvements: NonNullable<Json>
          strength_level: string | null
          strength_reasons: NonNullable<Json>
          summary: string | null
          user_id: string
          user_rights: Json | null
        }
        ComputedFields: never
        Insert: {
          claim_id: string
          contradictions?: NonNullable<Json>
          created_at?: string
          deadline_date?: string | null
          deadline_note?: string | null
          engine?: string
          financial_amounts?: NonNullable<Json>
          id?: string
          important_dates?: NonNullable<Json>
          key_clauses?: NonNullable<Json>
          key_entities?: Json | null
          missing_information?: NonNullable<Json>
          next_steps?: NonNullable<Json>
          rejection_reasons?: NonNullable<Json>
          strength_improvements?: NonNullable<Json>
          strength_level?: string | null
          strength_reasons?: NonNullable<Json>
          summary?: string | null
          user_id: string
          user_rights?: Json | null
        }
        Update: {
          claim_id?: string
          contradictions?: NonNullable<Json>
          created_at?: string
          deadline_date?: string | null
          deadline_note?: string | null
          engine?: string
          financial_amounts?: NonNullable<Json>
          id?: string
          important_dates?: NonNullable<Json>
          key_clauses?: NonNullable<Json>
          key_entities?: Json | null
          missing_information?: NonNullable<Json>
          next_steps?: NonNullable<Json>
          rejection_reasons?: NonNullable<Json>
          strength_improvements?: NonNullable<Json>
          strength_level?: string | null
          strength_reasons?: NonNullable<Json>
          summary?: string | null
          user_id?: string
          user_rights?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "analysis_results_claim_id_fkey"
            columns: ["claim_id"]
            isOneToOne: false
            referencedRelation: "claims"
            referencedColumns: ["id"]
          },
        ]
      }
      claims: {
        Row: {
          category: string
          created_at: string
          deadline_at: string | null
          deadline_note: string | null
          deadline_notified_at: string | null
          id: string
          notes: string | null
          status: string
          status_updated_at: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          deadline_at?: string | null
          deadline_note?: string | null
          deadline_notified_at?: string | null
          id?: string
          notes?: string | null
          status?: string
          status_updated_at?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string
          deadline_at?: string | null
          deadline_note?: string | null
          deadline_notified_at?: string | null
          id?: string
          notes?: string | null
          status?: string
          status_updated_at?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      document_questions: {
        Row: {
          answer: string
          claim_id: string
          created_at: string
          id: string
          question: string
          sources: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answer: string
          claim_id: string
          created_at?: string
          id?: string
          question: string
          sources?: NonNullable<Json>
          user_id: string
        }
        Update: {
          answer?: string
          claim_id?: string
          created_at?: string
          id?: string
          question?: string
          sources?: NonNullable<Json>
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "document_questions_claim_id_fkey"
            columns: ["claim_id"]
            isOneToOne: false
            referencedRelation: "claims"
            referencedColumns: ["id"]
          },
        ]
      }
      documents: {
        Row: {
          claim_id: string | null
          created_at: string
          extracted_text: string | null
          facts: NonNullable<Json>
          file_name: string
          file_size: number
          file_type: string
          id: string
          status: string
          storage_path: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          claim_id?: string | null
          created_at?: string
          extracted_text?: string | null
          facts?: NonNullable<Json>
          file_name: string
          file_size?: number
          file_type: string
          id?: string
          status?: string
          storage_path: string
          user_id: string
        }
        Update: {
          claim_id?: string | null
          created_at?: string
          extracted_text?: string | null
          facts?: NonNullable<Json>
          file_name?: string
          file_size?: number
          file_type?: string
          id?: string
          status?: string
          storage_path?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "documents_claim_id_fkey"
            columns: ["claim_id"]
            isOneToOne: false
            referencedRelation: "claims"
            referencedColumns: ["id"]
          },
        ]
      }
      generated_letters: {
        Row: {
          body: string
          claim_id: string
          created_at: string
          id: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          claim_id: string
          created_at?: string
          id?: string
          title?: string
          user_id: string
        }
        Update: {
          body?: string
          claim_id?: string
          created_at?: string
          id?: string
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "generated_letters_claim_id_fkey"
            columns: ["claim_id"]
            isOneToOne: false
            referencedRelation: "claims"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          claim_id: string | null
          created_at: string
          id: string
          message: string
          read: boolean
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          claim_id?: string | null
          created_at?: string
          id?: string
          message: string
          read?: boolean
          title: string
          type?: string
          user_id: string
        }
        Update: {
          claim_id?: string | null
          created_at?: string
          id?: string
          message?: string
          read?: boolean
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_claim_id_fkey"
            columns: ["claim_id"]
            isOneToOne: false
            referencedRelation: "claims"
            referencedColumns: ["id"]
          },
        ]
      }
      plans: {
        Row: {
          advanced_analysis: boolean
          created_at: string
          exports: boolean
          id: string
          monthly_analyses: number
          monthly_letters: number
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          advanced_analysis?: boolean
          created_at?: string
          exports?: boolean
          id: string
          monthly_analyses?: number
          monthly_letters?: number
          sort_order?: number
          updated_at?: string
        }
        Update: {
          advanced_analysis?: boolean
          created_at?: string
          exports?: boolean
          id?: string
          monthly_analyses?: number
          monthly_letters?: number
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          full_name: string | null
          id: string
          language: string
          theme: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id: string
          language?: string
          theme?: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          language?: string
          theme?: string
          updated_at?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          created_at: string
          current_period_start: string
          plan: string
          provider: string | null
          provider_customer_id: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_period_start?: string
          plan?: string
          provider?: string | null
          provider_customer_id?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_period_start?: string
          plan?: string
          provider?: string | null
          provider_customer_id?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_plan_fkey"
            columns: ["plan"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          },
        ]
      }
      usage_counters: {
        Row: {
          analyses_used: number
          created_at: string
          id: string
          letters_used: number
          period_start: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          analyses_used?: number
          created_at?: string
          id?: string
          letters_used?: number
          period_start?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          analyses_used?: number
          created_at?: string
          id?: string
          letters_used?: number
          period_start?: string
          updated_at?: string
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
          role: Database["public"]["Enums"]["app_role"]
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
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      consume_quota: { Args: { _kind: string }; Returns: Json }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      subscription_summary: { Args: Record<PropertyKey, never>; Returns: Json }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
