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
      applications: {
        Row: {
          address: string | null
          created_at: string
          dob: string | null
          form_status: string
          id: string
          is_scholarship_applied: boolean
          parent_name: string | null
          physical_submission: boolean
          student_name: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          address?: string | null
          created_at?: string
          dob?: string | null
          form_status?: string
          id?: string
          is_scholarship_applied?: boolean
          parent_name?: string | null
          physical_submission?: boolean
          student_name?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          address?: string | null
          created_at?: string
          dob?: string | null
          form_status?: string
          id?: string
          is_scholarship_applied?: boolean
          parent_name?: string | null
          physical_submission?: boolean
          student_name?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          author_id: string | null
          categories: string[] | null
          content: string | null
          created_at: string
          featured_image: string | null
          id: string
          image_alt_text: string | null
          meta_description: string | null
          published_at: string | null
          slug: string
          sort_order: number | null
          status: string
          summary: string | null
          tags: string[] | null
          title: string
          updated_at: string
        }
        Insert: {
          author_id?: string | null
          categories?: string[] | null
          content?: string | null
          created_at?: string
          featured_image?: string | null
          id?: string
          image_alt_text?: string | null
          meta_description?: string | null
          published_at?: string | null
          slug: string
          sort_order?: number | null
          status?: string
          summary?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string
        }
        Update: {
          author_id?: string | null
          categories?: string[] | null
          content?: string | null
          created_at?: string
          featured_image?: string | null
          id?: string
          image_alt_text?: string | null
          meta_description?: string | null
          published_at?: string | null
          slug?: string
          sort_order?: number | null
          status?: string
          summary?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      contact_messages: {
        Row: {
          created_at: string
          email: string
          id: string
          nama: string
          pesan: string
          status: string
          subjek: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          nama: string
          pesan: string
          status?: string
          subjek: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          nama?: string
          pesan?: string
          status?: string
          subjek?: string
        }
        Relationships: []
      }
      documents: {
        Row: {
          application_id: string
          created_at: string
          doc_type: string
          file_url: string
          id: string
          lead_id: string | null
          whatsapp_number: string | null
        }
        Insert: {
          application_id: string
          created_at?: string
          doc_type: string
          file_url: string
          id?: string
          lead_id?: string | null
          whatsapp_number?: string | null
        }
        Update: {
          application_id?: string
          created_at?: string
          doc_type?: string
          file_url?: string
          id?: string
          lead_id?: string | null
          whatsapp_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "documents_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "spmb_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      extracurriculars: {
        Row: {
          bg_class: string | null
          category: string[]
          category_label: string | null
          color_class: string | null
          created_at: string
          description: string | null
          detail_desc: string | null
          icon_name: string | null
          id: string
          image_alt_text: string | null
          image_url: string | null
          is_active: boolean | null
          schedule: string | null
          sort_order: number | null
          title: string
          updated_at: string
        }
        Insert: {
          bg_class?: string | null
          category?: string[]
          category_label?: string | null
          color_class?: string | null
          created_at?: string
          description?: string | null
          detail_desc?: string | null
          icon_name?: string | null
          id?: string
          image_alt_text?: string | null
          image_url?: string | null
          is_active?: boolean | null
          schedule?: string | null
          sort_order?: number | null
          title: string
          updated_at?: string
        }
        Update: {
          bg_class?: string | null
          category?: string[]
          category_label?: string | null
          color_class?: string | null
          created_at?: string
          description?: string | null
          detail_desc?: string | null
          icon_name?: string | null
          id?: string
          image_alt_text?: string | null
          image_url?: string | null
          is_active?: boolean | null
          schedule?: string | null
          sort_order?: number | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      gallery_images: {
        Row: {
          category: string
          created_at: string
          description: string | null
          id: string
          image_alt_text: string | null
          image_url: string
          is_active: boolean | null
          sort_order: number | null
          tag: string | null
          title: string
        }
        Insert: {
          category: string
          created_at?: string
          description?: string | null
          id?: string
          image_alt_text?: string | null
          image_url: string
          is_active?: boolean | null
          sort_order?: number | null
          tag?: string | null
          title: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          image_alt_text?: string | null
          image_url?: string
          is_active?: boolean | null
          sort_order?: number | null
          tag?: string | null
          title?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          full_name: string | null
          has_set_password: boolean
          id: string
          is_paid: boolean
          phone_number: string | null
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          has_set_password?: boolean
          id: string
          is_paid?: boolean
          phone_number?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          has_set_password?: boolean
          id?: string
          is_paid?: boolean
          phone_number?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      registrations: {
        Row: {
          alamat: string
          asal_sekolah: string | null
          created_at: string
          email: string | null
          id: string
          informasi: string | null
          jenis_kelamin: string
          jenjang: string
          nama_anak: string
          nama_ayah: string
          nama_ibu: string
          no_hp: string
          program: string
          status: string
          tanggal_lahir: string
          tempat_lahir: string
        }
        Insert: {
          alamat: string
          asal_sekolah?: string | null
          created_at?: string
          email?: string | null
          id?: string
          informasi?: string | null
          jenis_kelamin: string
          jenjang: string
          nama_anak: string
          nama_ayah: string
          nama_ibu: string
          no_hp: string
          program: string
          status?: string
          tanggal_lahir: string
          tempat_lahir: string
        }
        Update: {
          alamat?: string
          asal_sekolah?: string | null
          created_at?: string
          email?: string | null
          id?: string
          informasi?: string | null
          jenis_kelamin?: string
          jenjang?: string
          nama_anak?: string
          nama_ayah?: string
          nama_ibu?: string
          no_hp?: string
          program?: string
          status?: string
          tanggal_lahir?: string
          tempat_lahir?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          key: string
          updated_at: string
          updated_by: string | null
          value: string | null
        }
        Insert: {
          key: string
          updated_at?: string
          updated_by?: string | null
          value?: string | null
        }
        Update: {
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: string | null
        }
        Relationships: []
      }
      spmb_leads: {
        Row: {
          created_at: string
          id: string
          parent_name: string
          status: string
          student_name: string
          updated_at: string
          whatsapp_number: string
        }
        Insert: {
          created_at?: string
          id?: string
          parent_name: string
          status?: string
          student_name: string
          updated_at?: string
          whatsapp_number: string
        }
        Update: {
          created_at?: string
          id?: string
          parent_name?: string
          status?: string
          student_name?: string
          updated_at?: string
          whatsapp_number?: string
        }
        Relationships: []
      }
      teachers: {
        Row: {
          achievements: string[] | null
          created_at: string
          department: string
          education: string | null
          experience: string | null
          id: string
          image_alt_text: string | null
          image_url: string | null
          is_active: boolean | null
          name: string
          position: string
          sort_order: number | null
          specialization: string | null
          updated_at: string
        }
        Insert: {
          achievements?: string[] | null
          created_at?: string
          department: string
          education?: string | null
          experience?: string | null
          id?: string
          image_alt_text?: string | null
          image_url?: string | null
          is_active?: boolean | null
          name: string
          position: string
          sort_order?: number | null
          specialization?: string | null
          updated_at?: string
        }
        Update: {
          achievements?: string[] | null
          created_at?: string
          department?: string
          education?: string | null
          experience?: string | null
          id?: string
          image_alt_text?: string | null
          image_url?: string | null
          is_active?: boolean | null
          name?: string
          position?: string
          sort_order?: number | null
          specialization?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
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
      has_password_by_phone: { Args: { _phone: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_whatsapp_paid: { Args: { _phone: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "moderator" | "editor" | "parent"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      app_role: ["admin", "moderator", "editor", "parent"],
    },
  },
} as const
