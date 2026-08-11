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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      appointments: {
        Row: {
          appointment_date: string | null
          appointment_time: string | null
          created_at: string
          id: string
          notes: string | null
          patient_id: string | null
          staff_id: string | null
          status: string
          type: string | null
          updated_at: string
        }
        Insert: {
          appointment_date?: string | null
          appointment_time?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          patient_id?: string | null
          staff_id?: string | null
          status?: string
          type?: string | null
          updated_at?: string
        }
        Update: {
          appointment_date?: string | null
          appointment_time?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          patient_id?: string | null
          staff_id?: string | null
          status?: string
          type?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointments_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "staff"
            referencedColumns: ["id"]
          },
        ]
      }
      clinic_external_labs: {
        Row: {
          address: string | null
          contact: string | null
          created_at: string
          email: string | null
          id: string
          name: string
          notes: string | null
          phone: string | null
          status: string
          updated_at: string
        }
        Insert: {
          address?: string | null
          contact?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name: string
          notes?: string | null
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          contact?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      clinic_lab_work_types: {
        Row: {
          base_price: number | null
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          updated_at: string
        }
        Insert: {
          base_price?: number | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          base_price?: number | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      clinical_notes: {
        Row: {
          created_at: string
          id: string
          note: string | null
          patient_id: string | null
          staff_id: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          note?: string | null
          patient_id?: string | null
          staff_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          note?: string | null
          patient_id?: string | null
          staff_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "clinical_notes_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clinical_notes_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "staff"
            referencedColumns: ["id"]
          },
        ]
      }
      dental_chart_entries: {
        Row: {
          condition: string | null
          created_at: string
          id: string
          noted_by: string | null
          patient_id: string | null
          tooth_number: string | null
          treatment: string | null
          updated_at: string
        }
        Insert: {
          condition?: string | null
          created_at?: string
          id?: string
          noted_by?: string | null
          patient_id?: string | null
          tooth_number?: string | null
          treatment?: string | null
          updated_at?: string
        }
        Update: {
          condition?: string | null
          created_at?: string
          id?: string
          noted_by?: string | null
          patient_id?: string | null
          tooth_number?: string | null
          treatment?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "dental_chart_entries_noted_by_fkey"
            columns: ["noted_by"]
            isOneToOne: false
            referencedRelation: "staff"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dental_chart_entries_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_items: {
        Row: {
          created_at: string
          description: string | null
          id: string
          invoice_id: string | null
          quantity: number
          total: number
          unit_price: number
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          invoice_id?: string | null
          quantity?: number
          total?: number
          unit_price?: number
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          invoice_id?: string | null
          quantity?: number
          total?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "invoice_items_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          amount_paid: number
          created_at: string
          discount: number
          due_date: string | null
          id: string
          invoice_date: string
          invoice_number: string | null
          notes: string | null
          patient_id: string | null
          status: string
          subtotal: number
          total_amount: number
          updated_at: string
        }
        Insert: {
          amount_paid?: number
          created_at?: string
          discount?: number
          due_date?: string | null
          id?: string
          invoice_date?: string
          invoice_number?: string | null
          notes?: string | null
          patient_id?: string | null
          status?: string
          subtotal?: number
          total_amount?: number
          updated_at?: string
        }
        Update: {
          amount_paid?: number
          created_at?: string
          discount?: number
          due_date?: string | null
          id?: string
          invoice_date?: string
          invoice_number?: string | null
          notes?: string | null
          patient_id?: string | null
          status?: string
          subtotal?: number
          total_amount?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoices_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      lab_allocation_rules: {
        Row: {
          category: string
          created_at: string
          effective_from: string
          effective_to: string | null
          id: string
          is_active: boolean
          percentage: number
          updated_at: string
        }
        Insert: {
          category: string
          created_at?: string
          effective_from?: string
          effective_to?: string | null
          id?: string
          is_active?: boolean
          percentage?: number
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          effective_from?: string
          effective_to?: string | null
          id?: string
          is_active?: boolean
          percentage?: number
          updated_at?: string
        }
        Relationships: []
      }
      lab_contact_messages: {
        Row: {
          admin_notes: string | null
          clinic: string | null
          created_at: string
          email: string
          id: string
          image_urls: string[]
          message: string
          name: string
          phone: string | null
          role: string | null
          service: string | null
          status: string
          subject: string | null
          updated_at: string
        }
        Insert: {
          admin_notes?: string | null
          clinic?: string | null
          created_at?: string
          email: string
          id?: string
          image_urls?: string[]
          message: string
          name: string
          phone?: string | null
          role?: string | null
          service?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          clinic?: string | null
          created_at?: string
          email?: string
          id?: string
          image_urls?: string[]
          message?: string
          name?: string
          phone?: string | null
          role?: string | null
          service?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      lab_equipment_showcase: {
        Row: {
          capabilities: string[] | null
          created_at: string
          description: string | null
          display_order: number
          id: string
          image_url: string | null
          manufacturer: string | null
          name: string
        }
        Insert: {
          capabilities?: string[] | null
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          image_url?: string | null
          manufacturer?: string | null
          name: string
        }
        Update: {
          capabilities?: string[] | null
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          image_url?: string | null
          manufacturer?: string | null
          name?: string
        }
        Relationships: []
      }
      lab_gallery: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          display_order: number
          id: string
          image_url: string
          title: string
        }
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          image_url: string
          title: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          image_url?: string
          title?: string
        }
        Relationships: []
      }
      lab_invoices: {
        Row: {
          amount_paid: number
          created_at: string
          id: string
          invoice_date: string
          invoice_number: string | null
          notes: string | null
          status: string
          total_amount: number
          updated_at: string
        }
        Insert: {
          amount_paid?: number
          created_at?: string
          id?: string
          invoice_date?: string
          invoice_number?: string | null
          notes?: string | null
          status?: string
          total_amount?: number
          updated_at?: string
        }
        Update: {
          amount_paid?: number
          created_at?: string
          id?: string
          invoice_date?: string
          invoice_number?: string | null
          notes?: string | null
          status?: string
          total_amount?: number
          updated_at?: string
        }
        Relationships: []
      }
      lab_order_items: {
        Row: {
          created_at: string
          description: string | null
          id: string
          lab_order_id: string | null
          quantity: number
          total: number
          unit_price: number
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          lab_order_id?: string | null
          quantity?: number
          total?: number
          unit_price?: number
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          lab_order_id?: string | null
          quantity?: number
          total?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "lab_order_items_lab_order_id_fkey"
            columns: ["lab_order_id"]
            isOneToOne: false
            referencedRelation: "lab_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      lab_orders: {
        Row: {
          created_at: string
          dentist_id: string | null
          description: string | null
          due_date: string | null
          id: string
          patient_id: string | null
          status: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          dentist_id?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          patient_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          dentist_id?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          patient_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lab_orders_dentist_id_fkey"
            columns: ["dentist_id"]
            isOneToOne: false
            referencedRelation: "staff"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lab_orders_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      lab_process_steps: {
        Row: {
          created_at: string
          description: string | null
          duration: string | null
          id: string
          step_number: number
          title: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          duration?: string | null
          id?: string
          step_number: number
          title: string
        }
        Update: {
          created_at?: string
          description?: string | null
          duration?: string | null
          id?: string
          step_number?: number
          title?: string
        }
        Relationships: []
      }
      lab_services: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          display_order: number
          features: string[] | null
          id: string
          image_url: string | null
          is_featured: boolean
          name: string
          slug: string
          tagline: string | null
          updated_at: string
        }
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          display_order?: number
          features?: string[] | null
          id?: string
          image_url?: string | null
          is_featured?: boolean
          name: string
          slug: string
          tagline?: string | null
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          display_order?: number
          features?: string[] | null
          id?: string
          image_url?: string | null
          is_featured?: boolean
          name?: string
          slug?: string
          tagline?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      lab_site_content: {
        Row: {
          id: string
          key: string
          updated_at: string
          value: Json
        }
        Insert: {
          id?: string
          key: string
          updated_at?: string
          value?: Json
        }
        Update: {
          id?: string
          key?: string
          updated_at?: string
          value?: Json
        }
        Relationships: []
      }
      lab_testimonials: {
        Row: {
          author: string
          clinic: string | null
          created_at: string
          display_order: number
          id: string
          quote: string
          rating: number | null
          role: string | null
        }
        Insert: {
          author: string
          clinic?: string | null
          created_at?: string
          display_order?: number
          id?: string
          quote: string
          rating?: number | null
          role?: string | null
        }
        Update: {
          author?: string
          clinic?: string | null
          created_at?: string
          display_order?: number
          id?: string
          quote?: string
          rating?: number | null
          role?: string | null
        }
        Relationships: []
      }
      ld_activity_log: {
        Row: {
          created_at: string
          description: string
          entity_id: string | null
          entity_type: string | null
          event_type: string
          id: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          description: string
          entity_id?: string | null
          entity_type?: string | null
          event_type: string
          id?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          description?: string
          entity_id?: string | null
          entity_type?: string | null
          event_type?: string
          id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      ld_case_history: {
        Row: {
          changed_by: string | null
          changed_by_name: string | null
          created_at: string
          field_changed: string
          id: string
          lab_case_id: string | null
          new_value: string | null
          old_value: string | null
        }
        Insert: {
          changed_by?: string | null
          changed_by_name?: string | null
          created_at?: string
          field_changed: string
          id?: string
          lab_case_id?: string | null
          new_value?: string | null
          old_value?: string | null
        }
        Update: {
          changed_by?: string | null
          changed_by_name?: string | null
          created_at?: string
          field_changed?: string
          id?: string
          lab_case_id?: string | null
          new_value?: string | null
          old_value?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ld_case_history_lab_case_id_fkey"
            columns: ["lab_case_id"]
            isOneToOne: false
            referencedRelation: "ld_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_case_images: {
        Row: {
          created_at: string
          description: string | null
          id: string
          image_url: string
          lab_case_id: string | null
          uploaded_by: string | null
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          image_url: string
          lab_case_id?: string | null
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string
          lab_case_id?: string | null
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ld_case_images_lab_case_id_fkey"
            columns: ["lab_case_id"]
            isOneToOne: false
            referencedRelation: "ld_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_case_materials: {
        Row: {
          case_id: string | null
          id: string
          inventory_id: string | null
          material_name: string
          notes: string | null
          quantity_used: number
          total_cost: number
          unit: string | null
          unit_cost: number
          used_at: string
          used_by: string | null
        }
        Insert: {
          case_id?: string | null
          id?: string
          inventory_id?: string | null
          material_name: string
          notes?: string | null
          quantity_used?: number
          total_cost?: number
          unit?: string | null
          unit_cost?: number
          used_at?: string
          used_by?: string | null
        }
        Update: {
          case_id?: string | null
          id?: string
          inventory_id?: string | null
          material_name?: string
          notes?: string | null
          quantity_used?: number
          total_cost?: number
          unit?: string | null
          unit_cost?: number
          used_at?: string
          used_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ld_case_materials_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "ld_cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ld_case_materials_inventory_id_fkey"
            columns: ["inventory_id"]
            isOneToOne: false
            referencedRelation: "ld_inventory"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_case_notes: {
        Row: {
          created_at: string
          id: string
          lab_case_id: string | null
          note: string
          user_id: string | null
          user_name: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          lab_case_id?: string | null
          note: string
          user_id?: string | null
          user_name?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          lab_case_id?: string | null
          note?: string
          user_id?: string | null
          user_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ld_case_notes_lab_case_id_fkey"
            columns: ["lab_case_id"]
            isOneToOne: false
            referencedRelation: "ld_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_case_production: {
        Row: {
          amount_earned: number
          case_id: string
          completed_at: string | null
          created_at: string
          id: string
          stage_id: string
          status: string
          technician_grade: string | null
          technician_id: string | null
          updated_at: string
        }
        Insert: {
          amount_earned?: number
          case_id: string
          completed_at?: string | null
          created_at?: string
          id?: string
          stage_id: string
          status?: string
          technician_grade?: string | null
          technician_id?: string | null
          updated_at?: string
        }
        Update: {
          amount_earned?: number
          case_id?: string
          completed_at?: string | null
          created_at?: string
          id?: string
          stage_id?: string
          status?: string
          technician_grade?: string | null
          technician_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ld_case_production_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "ld_cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ld_case_production_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "ld_production_stages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ld_case_production_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "ld_staff"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_cases: {
        Row: {
          assigned_technician_id: string | null
          bonus_reassign_tech_id: string | null
          case_number: string | null
          clasp_cost: number
          clasp_units: number
          client_id: string | null
          completed_date: string | null
          completion_type: string | null
          courier_amount: number
          courier_name: string | null
          created_at: string
          date_out: string | null
          delivered_date: string | null
          delivery_method: string | null
          delivery_notes: string | null
          deposit_amount: number
          discount: number
          due_date: string | null
          express_surcharge: number
          external_lab_id: string | null
          gingival_masking: boolean
          gingival_masking_cost: number
          id: string
          instructions: string | null
          is_paid: boolean
          is_urgent: boolean
          job_description: string | null
          job_instructions: string[] | null
          lab_fee: number
          net_amount: number | null
          notes: string | null
          original_technician_id: string | null
          patient_name: string | null
          qc_passed: boolean | null
          qc_passed_at: string | null
          qc_passed_by: string | null
          received_date: string | null
          remark: string | null
          repeat_of_case_id: string | null
          selected_teeth: string | null
          shade: string | null
          started_date: string | null
          status: string
          tooth_number: string | null
          tracking_code: string | null
          tracking_number: string | null
          updated_at: string
          work_type_id: string | null
          work_type_name: string | null
        }
        Insert: {
          assigned_technician_id?: string | null
          bonus_reassign_tech_id?: string | null
          case_number?: string | null
          clasp_cost?: number
          clasp_units?: number
          client_id?: string | null
          completed_date?: string | null
          completion_type?: string | null
          courier_amount?: number
          courier_name?: string | null
          created_at?: string
          date_out?: string | null
          delivered_date?: string | null
          delivery_method?: string | null
          delivery_notes?: string | null
          deposit_amount?: number
          discount?: number
          due_date?: string | null
          express_surcharge?: number
          external_lab_id?: string | null
          gingival_masking?: boolean
          gingival_masking_cost?: number
          id?: string
          instructions?: string | null
          is_paid?: boolean
          is_urgent?: boolean
          job_description?: string | null
          job_instructions?: string[] | null
          lab_fee?: number
          net_amount?: number | null
          notes?: string | null
          original_technician_id?: string | null
          patient_name?: string | null
          qc_passed?: boolean | null
          qc_passed_at?: string | null
          qc_passed_by?: string | null
          received_date?: string | null
          remark?: string | null
          repeat_of_case_id?: string | null
          selected_teeth?: string | null
          shade?: string | null
          started_date?: string | null
          status?: string
          tooth_number?: string | null
          tracking_code?: string | null
          tracking_number?: string | null
          updated_at?: string
          work_type_id?: string | null
          work_type_name?: string | null
        }
        Update: {
          assigned_technician_id?: string | null
          bonus_reassign_tech_id?: string | null
          case_number?: string | null
          clasp_cost?: number
          clasp_units?: number
          client_id?: string | null
          completed_date?: string | null
          completion_type?: string | null
          courier_amount?: number
          courier_name?: string | null
          created_at?: string
          date_out?: string | null
          delivered_date?: string | null
          delivery_method?: string | null
          delivery_notes?: string | null
          deposit_amount?: number
          discount?: number
          due_date?: string | null
          express_surcharge?: number
          external_lab_id?: string | null
          gingival_masking?: boolean
          gingival_masking_cost?: number
          id?: string
          instructions?: string | null
          is_paid?: boolean
          is_urgent?: boolean
          job_description?: string | null
          job_instructions?: string[] | null
          lab_fee?: number
          net_amount?: number | null
          notes?: string | null
          original_technician_id?: string | null
          patient_name?: string | null
          qc_passed?: boolean | null
          qc_passed_at?: string | null
          qc_passed_by?: string | null
          received_date?: string | null
          remark?: string | null
          repeat_of_case_id?: string | null
          selected_teeth?: string | null
          shade?: string | null
          started_date?: string | null
          status?: string
          tooth_number?: string | null
          tracking_code?: string | null
          tracking_number?: string | null
          updated_at?: string
          work_type_id?: string | null
          work_type_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ld_cases_assigned_technician_id_fkey"
            columns: ["assigned_technician_id"]
            isOneToOne: false
            referencedRelation: "ld_staff"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ld_cases_bonus_reassign_tech_id_fkey"
            columns: ["bonus_reassign_tech_id"]
            isOneToOne: false
            referencedRelation: "ld_staff"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ld_cases_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "ld_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ld_cases_repeat_of_case_id_fkey"
            columns: ["repeat_of_case_id"]
            isOneToOne: false
            referencedRelation: "ld_cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ld_cases_work_type_id_fkey"
            columns: ["work_type_id"]
            isOneToOne: false
            referencedRelation: "ld_work_types"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_client_prices: {
        Row: {
          allocation_price: number | null
          client_id: string | null
          created_at: string
          created_by: string | null
          custom_price: number
          discount_percent: number | null
          effective_from: string | null
          effective_to: string | null
          id: string
          notes: string | null
          updated_at: string
          work_type_id: string | null
        }
        Insert: {
          allocation_price?: number | null
          client_id?: string | null
          created_at?: string
          created_by?: string | null
          custom_price?: number
          discount_percent?: number | null
          effective_from?: string | null
          effective_to?: string | null
          id?: string
          notes?: string | null
          updated_at?: string
          work_type_id?: string | null
        }
        Update: {
          allocation_price?: number | null
          client_id?: string | null
          created_at?: string
          created_by?: string | null
          custom_price?: number
          discount_percent?: number | null
          effective_from?: string | null
          effective_to?: string | null
          id?: string
          notes?: string | null
          updated_at?: string
          work_type_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ld_client_prices_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "ld_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ld_client_prices_work_type_id_fkey"
            columns: ["work_type_id"]
            isOneToOne: false
            referencedRelation: "ld_work_types"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_clients: {
        Row: {
          address: string | null
          city: string | null
          clinic_code: string | null
          clinic_name: string
          contact_person: string | null
          created_at: string
          doctor_name: string | null
          email: string | null
          id: string
          notes: string | null
          phone: string | null
          status: string
          updated_at: string
        }
        Insert: {
          address?: string | null
          city?: string | null
          clinic_code?: string | null
          clinic_name: string
          contact_person?: string | null
          created_at?: string
          doctor_name?: string | null
          email?: string | null
          id?: string
          notes?: string | null
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          city?: string | null
          clinic_code?: string | null
          clinic_name?: string
          contact_person?: string | null
          created_at?: string
          doctor_name?: string | null
          email?: string | null
          id?: string
          notes?: string | null
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      ld_communications: {
        Row: {
          case_id: string | null
          client_id: string | null
          communicated_at: string
          communicated_by: string | null
          communicated_by_name: string | null
          communication_type: string
          contact_person: string | null
          content: string | null
          created_at: string
          direction: string
          follow_up_date: string | null
          follow_up_required: boolean
          id: string
          subject: string | null
        }
        Insert: {
          case_id?: string | null
          client_id?: string | null
          communicated_at?: string
          communicated_by?: string | null
          communicated_by_name?: string | null
          communication_type?: string
          contact_person?: string | null
          content?: string | null
          created_at?: string
          direction?: string
          follow_up_date?: string | null
          follow_up_required?: boolean
          id?: string
          subject?: string | null
        }
        Update: {
          case_id?: string | null
          client_id?: string | null
          communicated_at?: string
          communicated_by?: string | null
          communicated_by_name?: string | null
          communication_type?: string
          contact_person?: string | null
          content?: string | null
          created_at?: string
          direction?: string
          follow_up_date?: string | null
          follow_up_required?: boolean
          id?: string
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ld_communications_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "ld_cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ld_communications_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "ld_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_credit_notes: {
        Row: {
          amount: number
          case_id: string | null
          client_id: string | null
          created_at: string
          created_by: string | null
          credit_number: string | null
          id: string
          invoice_id: string | null
          issued_date: string
          note_number: string | null
          notes: string | null
          reason: string | null
          status: string
          type: string
          updated_at: string
        }
        Insert: {
          amount?: number
          case_id?: string | null
          client_id?: string | null
          created_at?: string
          created_by?: string | null
          credit_number?: string | null
          id?: string
          invoice_id?: string | null
          issued_date?: string
          note_number?: string | null
          notes?: string | null
          reason?: string | null
          status?: string
          type?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          case_id?: string | null
          client_id?: string | null
          created_at?: string
          created_by?: string | null
          credit_number?: string | null
          id?: string
          invoice_id?: string | null
          issued_date?: string
          note_number?: string | null
          notes?: string | null
          reason?: string | null
          status?: string
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ld_credit_notes_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "ld_cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ld_credit_notes_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "ld_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ld_credit_notes_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "ld_invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_digital_files: {
        Row: {
          case_id: string | null
          created_at: string
          description: string | null
          file_name: string
          file_size_kb: number | null
          file_type: string
          file_url: string
          id: string
          uploaded_by: string | null
          uploaded_by_name: string | null
        }
        Insert: {
          case_id?: string | null
          created_at?: string
          description?: string | null
          file_name: string
          file_size_kb?: number | null
          file_type?: string
          file_url: string
          id?: string
          uploaded_by?: string | null
          uploaded_by_name?: string | null
        }
        Update: {
          case_id?: string | null
          created_at?: string
          description?: string | null
          file_name?: string
          file_size_kb?: number | null
          file_type?: string
          file_url?: string
          id?: string
          uploaded_by?: string | null
          uploaded_by_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ld_digital_files_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "ld_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_equipment: {
        Row: {
          created_at: string
          id: string
          location: string | null
          model: string | null
          name: string
          notes: string | null
          purchase_date: string | null
          serial_number: string | null
          status: string
          updated_at: string
          warranty_expiry: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          location?: string | null
          model?: string | null
          name: string
          notes?: string | null
          purchase_date?: string | null
          serial_number?: string | null
          status?: string
          updated_at?: string
          warranty_expiry?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          location?: string | null
          model?: string | null
          name?: string
          notes?: string | null
          purchase_date?: string | null
          serial_number?: string | null
          status?: string
          updated_at?: string
          warranty_expiry?: string | null
        }
        Relationships: []
      }
      ld_equipment_maintenance: {
        Row: {
          cost: number | null
          created_at: string
          created_by: string | null
          description: string | null
          equipment_id: string | null
          id: string
          maintenance_date: string
          maintenance_type: string
          next_maintenance_date: string | null
          notes: string | null
          performed_by: string | null
        }
        Insert: {
          cost?: number | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          equipment_id?: string | null
          id?: string
          maintenance_date: string
          maintenance_type: string
          next_maintenance_date?: string | null
          notes?: string | null
          performed_by?: string | null
        }
        Update: {
          cost?: number | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          equipment_id?: string | null
          id?: string
          maintenance_date?: string
          maintenance_type?: string
          next_maintenance_date?: string | null
          notes?: string | null
          performed_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ld_equipment_maintenance_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "ld_equipment"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_expense_categories: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          name: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
        }
        Relationships: []
      }
      ld_expenses: {
        Row: {
          amount: number
          category: string | null
          category_id: string | null
          created_at: string
          description: string
          expense_date: string
          id: string
          notes: string | null
          payment_method: string | null
          receipt_reference: string | null
          receipt_url: string | null
          recorded_by: string | null
          updated_at: string
          vendor: string | null
        }
        Insert: {
          amount?: number
          category?: string | null
          category_id?: string | null
          created_at?: string
          description: string
          expense_date?: string
          id?: string
          notes?: string | null
          payment_method?: string | null
          receipt_reference?: string | null
          receipt_url?: string | null
          recorded_by?: string | null
          updated_at?: string
          vendor?: string | null
        }
        Update: {
          amount?: number
          category?: string | null
          category_id?: string | null
          created_at?: string
          description?: string
          expense_date?: string
          id?: string
          notes?: string | null
          payment_method?: string | null
          receipt_reference?: string | null
          receipt_url?: string | null
          recorded_by?: string | null
          updated_at?: string
          vendor?: string | null
        }
        Relationships: []
      }
      ld_external_lab_payments: {
        Row: {
          amount: number
          case_id: string | null
          created_at: string
          external_lab_id: string | null
          id: string
          notes: string | null
          payment_date: string
          payment_method: string | null
          recorded_by: string | null
          reference: string | null
          unit_type: string | null
          units: number | null
        }
        Insert: {
          amount?: number
          case_id?: string | null
          created_at?: string
          external_lab_id?: string | null
          id?: string
          notes?: string | null
          payment_date?: string
          payment_method?: string | null
          recorded_by?: string | null
          reference?: string | null
          unit_type?: string | null
          units?: number | null
        }
        Update: {
          amount?: number
          case_id?: string | null
          created_at?: string
          external_lab_id?: string | null
          id?: string
          notes?: string | null
          payment_date?: string
          payment_method?: string | null
          recorded_by?: string | null
          reference?: string | null
          unit_type?: string | null
          units?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "ld_external_lab_payments_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "ld_cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ld_external_lab_payments_external_lab_id_fkey"
            columns: ["external_lab_id"]
            isOneToOne: false
            referencedRelation: "ld_external_labs"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_external_labs: {
        Row: {
          address: string | null
          contact_person: string | null
          created_at: string
          email: string | null
          id: string
          name: string
          notes: string | null
          phone: string | null
          specialties: string[]
          status: string
          updated_at: string
        }
        Insert: {
          address?: string | null
          contact_person?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name: string
          notes?: string | null
          phone?: string | null
          specialties?: string[]
          status?: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          contact_person?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
          specialties?: string[]
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      ld_inventory: {
        Row: {
          category: string | null
          created_at: string
          id: string
          item_name: string
          last_restocked: string | null
          location: string | null
          min_stock: number | null
          name: string | null
          notes: string | null
          quantity: number
          reorder_level: number | null
          supplier: string | null
          unit: string | null
          unit_cost: number | null
          updated_at: string
        }
        Insert: {
          category?: string | null
          created_at?: string
          id?: string
          item_name: string
          last_restocked?: string | null
          location?: string | null
          min_stock?: number | null
          name?: string | null
          notes?: string | null
          quantity?: number
          reorder_level?: number | null
          supplier?: string | null
          unit?: string | null
          unit_cost?: number | null
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          id?: string
          item_name?: string
          last_restocked?: string | null
          location?: string | null
          min_stock?: number | null
          name?: string | null
          notes?: string | null
          quantity?: number
          reorder_level?: number | null
          supplier?: string | null
          unit?: string | null
          unit_cost?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      ld_invoice_items: {
        Row: {
          amount_paid: number
          code: string | null
          created_at: string
          date_in: string | null
          id: string
          invoice_id: string | null
          job_description: string | null
          lab_case_id: string | null
          patient_name: string | null
          total_cost: number
          unit_price: number
          units: number
        }
        Insert: {
          amount_paid?: number
          code?: string | null
          created_at?: string
          date_in?: string | null
          id?: string
          invoice_id?: string | null
          job_description?: string | null
          lab_case_id?: string | null
          patient_name?: string | null
          total_cost?: number
          unit_price?: number
          units?: number
        }
        Update: {
          amount_paid?: number
          code?: string | null
          created_at?: string
          date_in?: string | null
          id?: string
          invoice_id?: string | null
          job_description?: string | null
          lab_case_id?: string | null
          patient_name?: string | null
          total_cost?: number
          unit_price?: number
          units?: number
        }
        Relationships: [
          {
            foreignKeyName: "ld_invoice_items_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "ld_invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ld_invoice_items_lab_case_id_fkey"
            columns: ["lab_case_id"]
            isOneToOne: false
            referencedRelation: "ld_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_invoices: {
        Row: {
          amount_paid: number
          case_id: string | null
          client_id: string | null
          created_at: string
          date_from: string | null
          date_to: string | null
          deposit_amount: number
          discount: number
          due_date: string | null
          id: string
          invoice_date: string
          invoice_number: string | null
          notes: string | null
          patient_name: string | null
          status: string
          subtotal: number
          total_amount: number
          updated_at: string
        }
        Insert: {
          amount_paid?: number
          case_id?: string | null
          client_id?: string | null
          created_at?: string
          date_from?: string | null
          date_to?: string | null
          deposit_amount?: number
          discount?: number
          due_date?: string | null
          id?: string
          invoice_date?: string
          invoice_number?: string | null
          notes?: string | null
          patient_name?: string | null
          status?: string
          subtotal?: number
          total_amount?: number
          updated_at?: string
        }
        Update: {
          amount_paid?: number
          case_id?: string | null
          client_id?: string | null
          created_at?: string
          date_from?: string | null
          date_to?: string | null
          deposit_amount?: number
          discount?: number
          due_date?: string | null
          id?: string
          invoice_date?: string
          invoice_number?: string | null
          notes?: string | null
          patient_name?: string | null
          status?: string
          subtotal?: number
          total_amount?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ld_invoices_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "ld_cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ld_invoices_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "ld_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_outsourced_cases: {
        Row: {
          actual_return_date: string | null
          case_id: string | null
          cost: number
          created_at: string
          created_by: string | null
          expected_return_date: string | null
          external_lab_id: string | null
          id: string
          notes: string | null
          sent_date: string | null
          status: string
          updated_at: string
        }
        Insert: {
          actual_return_date?: string | null
          case_id?: string | null
          cost?: number
          created_at?: string
          created_by?: string | null
          expected_return_date?: string | null
          external_lab_id?: string | null
          id?: string
          notes?: string | null
          sent_date?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          actual_return_date?: string | null
          case_id?: string | null
          cost?: number
          created_at?: string
          created_by?: string | null
          expected_return_date?: string | null
          external_lab_id?: string | null
          id?: string
          notes?: string | null
          sent_date?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ld_outsourced_cases_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "ld_cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ld_outsourced_cases_external_lab_id_fkey"
            columns: ["external_lab_id"]
            isOneToOne: false
            referencedRelation: "ld_external_labs"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_payments: {
        Row: {
          amount: number
          client_id: string | null
          created_at: string
          id: string
          invoice_id: string | null
          notes: string | null
          payment_date: string
          payment_method: string | null
          recorded_by: string | null
          reference: string | null
          remark: string | null
        }
        Insert: {
          amount?: number
          client_id?: string | null
          created_at?: string
          id?: string
          invoice_id?: string | null
          notes?: string | null
          payment_date?: string
          payment_method?: string | null
          recorded_by?: string | null
          reference?: string | null
          remark?: string | null
        }
        Update: {
          amount?: number
          client_id?: string | null
          created_at?: string
          id?: string
          invoice_id?: string | null
          notes?: string | null
          payment_date?: string
          payment_method?: string | null
          recorded_by?: string | null
          reference?: string | null
          remark?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ld_payments_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "ld_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ld_payments_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "ld_invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_pickup_schedules: {
        Row: {
          client_id: string | null
          completed_at: string | null
          created_at: string
          created_by: string | null
          driver_name: string | null
          driver_phone: string | null
          estimated_cases: number | null
          id: string
          notes: string | null
          pickup_date: string
          pickup_time: string | null
          pickup_type: string
          proof_of_delivery_url: string | null
          rider_user_id: string | null
          status: string
          updated_at: string
        }
        Insert: {
          client_id?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          driver_name?: string | null
          driver_phone?: string | null
          estimated_cases?: number | null
          id?: string
          notes?: string | null
          pickup_date: string
          pickup_time?: string | null
          pickup_type?: string
          proof_of_delivery_url?: string | null
          rider_user_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          client_id?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          driver_name?: string | null
          driver_phone?: string | null
          estimated_cases?: number | null
          id?: string
          notes?: string | null
          pickup_date?: string
          pickup_time?: string | null
          pickup_type?: string
          proof_of_delivery_url?: string | null
          rider_user_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ld_pickup_schedules_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "ld_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_production_stages: {
        Row: {
          applies_to_category: string | null
          created_at: string
          id: string
          name: string
          stage_order: number
        }
        Insert: {
          applies_to_category?: string | null
          created_at?: string
          id?: string
          name: string
          stage_order: number
        }
        Update: {
          applies_to_category?: string | null
          created_at?: string
          id?: string
          name?: string
          stage_order?: number
        }
        Relationships: []
      }
      ld_quality_checks: {
        Row: {
          check_item: string
          checked_at: string | null
          checked_by: string | null
          checked_by_name: string | null
          created_at: string
          id: string
          is_passed: boolean | null
          lab_case_id: string | null
          notes: string | null
        }
        Insert: {
          check_item: string
          checked_at?: string | null
          checked_by?: string | null
          checked_by_name?: string | null
          created_at?: string
          id?: string
          is_passed?: boolean | null
          lab_case_id?: string | null
          notes?: string | null
        }
        Update: {
          check_item?: string
          checked_at?: string | null
          checked_by?: string | null
          checked_by_name?: string | null
          created_at?: string
          id?: string
          is_passed?: boolean | null
          lab_case_id?: string | null
          notes?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ld_quality_checks_lab_case_id_fkey"
            columns: ["lab_case_id"]
            isOneToOne: false
            referencedRelation: "ld_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_recurring_orders: {
        Row: {
          client_id: string | null
          created_at: string
          created_by: string | null
          frequency: string
          id: string
          instructions: string | null
          is_active: boolean
          lab_fee: number
          last_generated_date: string | null
          next_due_date: string | null
          patient_name: string
          shade: string | null
          updated_at: string
          work_type_id: string | null
          work_type_name: string
        }
        Insert: {
          client_id?: string | null
          created_at?: string
          created_by?: string | null
          frequency?: string
          id?: string
          instructions?: string | null
          is_active?: boolean
          lab_fee?: number
          last_generated_date?: string | null
          next_due_date?: string | null
          patient_name?: string
          shade?: string | null
          updated_at?: string
          work_type_id?: string | null
          work_type_name?: string
        }
        Update: {
          client_id?: string | null
          created_at?: string
          created_by?: string | null
          frequency?: string
          id?: string
          instructions?: string | null
          is_active?: boolean
          lab_fee?: number
          last_generated_date?: string | null
          next_due_date?: string | null
          patient_name?: string
          shade?: string | null
          updated_at?: string
          work_type_id?: string | null
          work_type_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "ld_recurring_orders_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "ld_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ld_recurring_orders_work_type_id_fkey"
            columns: ["work_type_id"]
            isOneToOne: false
            referencedRelation: "ld_work_types"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_salary_config: {
        Row: {
          basic_percentage: number
          created_at: string
          effective_from: string
          effective_to: string | null
          id: string
          output_percentage: number
          staff_id: string
          updated_at: string
        }
        Insert: {
          basic_percentage?: number
          created_at?: string
          effective_from?: string
          effective_to?: string | null
          id?: string
          output_percentage?: number
          staff_id: string
          updated_at?: string
        }
        Update: {
          basic_percentage?: number
          created_at?: string
          effective_from?: string
          effective_to?: string | null
          id?: string
          output_percentage?: number
          staff_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ld_salary_config_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "ld_staff"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_salary_deductions: {
        Row: {
          amount: number
          created_at: string
          deduction_type: string
          id: string
          notes: string | null
          period_end: string
          period_start: string
          staff_id: string
        }
        Insert: {
          amount?: number
          created_at?: string
          deduction_type: string
          id?: string
          notes?: string | null
          period_end: string
          period_start: string
          staff_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          deduction_type?: string
          id?: string
          notes?: string | null
          period_end?: string
          period_start?: string
          staff_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ld_salary_deductions_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "ld_staff"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_salary_rates: {
        Row: {
          created_at: string
          grade: string | null
          id: string
          percentage: number | null
          rate_naira: number | null
          stage: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          grade?: string | null
          id?: string
          percentage?: number | null
          rate_naira?: number | null
          stage: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          grade?: string | null
          id?: string
          percentage?: number | null
          rate_naira?: number | null
          stage?: string
          updated_at?: string
        }
        Relationships: []
      }
      ld_settings: {
        Row: {
          address: string | null
          created_at: string
          email: string | null
          expense_formula: string | null
          id: string
          lab_name: string
          logo_url: string | null
          phone: string | null
          sharing_formula: string | null
          updated_at: string
        }
        Insert: {
          address?: string | null
          created_at?: string
          email?: string | null
          expense_formula?: string | null
          id?: string
          lab_name?: string
          logo_url?: string | null
          phone?: string | null
          sharing_formula?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          created_at?: string
          email?: string | null
          expense_formula?: string | null
          id?: string
          lab_name?: string
          logo_url?: string | null
          phone?: string | null
          sharing_formula?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      ld_shade_library: {
        Row: {
          color_hex: string | null
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          is_active: boolean
          shade_code: string
          shade_name: string
          shade_system: string
          updated_at: string
        }
        Insert: {
          color_hex?: string | null
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          shade_code: string
          shade_name: string
          shade_system?: string
          updated_at?: string
        }
        Update: {
          color_hex?: string | null
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          shade_code?: string
          shade_name?: string
          shade_system?: string
          updated_at?: string
        }
        Relationships: []
      }
      ld_shipment_cases: {
        Row: {
          case_id: string | null
          created_at: string
          id: string
          shipment_id: string | null
        }
        Insert: {
          case_id?: string | null
          created_at?: string
          id?: string
          shipment_id?: string | null
        }
        Update: {
          case_id?: string | null
          created_at?: string
          id?: string
          shipment_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ld_shipment_cases_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "ld_cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ld_shipment_cases_shipment_id_fkey"
            columns: ["shipment_id"]
            isOneToOne: false
            referencedRelation: "ld_shipments"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_shipments: {
        Row: {
          client_id: string | null
          courier_name: string | null
          created_at: string
          created_by: string | null
          delivered_at: string | null
          delivery_method: string
          dispatched_at: string | null
          dispatched_by: string | null
          id: string
          notes: string | null
          proof_of_delivery_url: string | null
          rider_user_id: string | null
          shipment_date: string
          shipment_number: string | null
          status: string
          total_cases: number
          tracking_number: string | null
        }
        Insert: {
          client_id?: string | null
          courier_name?: string | null
          created_at?: string
          created_by?: string | null
          delivered_at?: string | null
          delivery_method?: string
          dispatched_at?: string | null
          dispatched_by?: string | null
          id?: string
          notes?: string | null
          proof_of_delivery_url?: string | null
          rider_user_id?: string | null
          shipment_date?: string
          shipment_number?: string | null
          status?: string
          total_cases?: number
          tracking_number?: string | null
        }
        Update: {
          client_id?: string | null
          courier_name?: string | null
          created_at?: string
          created_by?: string | null
          delivered_at?: string | null
          delivery_method?: string
          dispatched_at?: string | null
          dispatched_by?: string | null
          id?: string
          notes?: string | null
          proof_of_delivery_url?: string | null
          rider_user_id?: string | null
          shipment_date?: string
          shipment_number?: string | null
          status?: string
          total_cases?: number
          tracking_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ld_shipments_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "ld_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_staff: {
        Row: {
          created_at: string
          email: string | null
          full_name: string
          id: string
          phone: string | null
          role: string | null
          seniority_level: string | null
          specialty: string | null
          status: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          email?: string | null
          full_name: string
          id?: string
          phone?: string | null
          role?: string | null
          seniority_level?: string | null
          specialty?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          phone?: string | null
          role?: string | null
          seniority_level?: string | null
          specialty?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      ld_staff_revenue_allocations: {
        Row: {
          basic_amount: number | null
          bonus_amount: number | null
          created_at: string
          deductions: number | null
          id: string
          net_amount: number | null
          notes: string | null
          output_amount: number | null
          period_end: string | null
          period_start: string | null
          staff_id: string | null
          total_cases: number | null
        }
        Insert: {
          basic_amount?: number | null
          bonus_amount?: number | null
          created_at?: string
          deductions?: number | null
          id?: string
          net_amount?: number | null
          notes?: string | null
          output_amount?: number | null
          period_end?: string | null
          period_start?: string | null
          staff_id?: string | null
          total_cases?: number | null
        }
        Update: {
          basic_amount?: number | null
          bonus_amount?: number | null
          created_at?: string
          deductions?: number | null
          id?: string
          net_amount?: number | null
          notes?: string | null
          output_amount?: number | null
          period_end?: string | null
          period_start?: string | null
          staff_id?: string | null
          total_cases?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "ld_staff_revenue_allocations_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "ld_staff"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_stage_rates: {
        Row: {
          created_at: string
          grade: string
          id: string
          rate: number
          stage_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          grade: string
          id?: string
          rate?: number
          stage_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          grade?: string
          id?: string
          rate?: number
          stage_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ld_stage_rates_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "ld_production_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_technician_skills: {
        Row: {
          certification_date: string | null
          certified: boolean
          created_at: string
          id: string
          notes: string | null
          proficiency_level: string
          technician_id: string | null
          updated_at: string
          work_type_id: string | null
        }
        Insert: {
          certification_date?: string | null
          certified?: boolean
          created_at?: string
          id?: string
          notes?: string | null
          proficiency_level?: string
          technician_id?: string | null
          updated_at?: string
          work_type_id?: string | null
        }
        Update: {
          certification_date?: string | null
          certified?: boolean
          created_at?: string
          id?: string
          notes?: string | null
          proficiency_level?: string
          technician_id?: string | null
          updated_at?: string
          work_type_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ld_technician_skills_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "ld_staff"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ld_technician_skills_work_type_id_fkey"
            columns: ["work_type_id"]
            isOneToOne: false
            referencedRelation: "ld_work_types"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_warranties: {
        Row: {
          case_id: string | null
          claim_date: string | null
          claim_reason: string | null
          claim_resolution: string | null
          created_at: string
          end_date: string | null
          id: string
          notes: string | null
          start_date: string
          status: string
          updated_at: string
          warranty_months: number
        }
        Insert: {
          case_id?: string | null
          claim_date?: string | null
          claim_reason?: string | null
          claim_resolution?: string | null
          created_at?: string
          end_date?: string | null
          id?: string
          notes?: string | null
          start_date?: string
          status?: string
          updated_at?: string
          warranty_months?: number
        }
        Update: {
          case_id?: string | null
          claim_date?: string | null
          claim_reason?: string | null
          claim_resolution?: string | null
          created_at?: string
          end_date?: string | null
          id?: string
          notes?: string | null
          start_date?: string
          status?: string
          updated_at?: string
          warranty_months?: number
        }
        Relationships: [
          {
            foreignKeyName: "ld_warranties_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "ld_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      ld_work_types: {
        Row: {
          allocation_price: number | null
          base_price: number
          category: string | null
          created_at: string
          description: string | null
          estimated_days: number | null
          id: string
          is_active: boolean
          name: string
          updated_at: string
        }
        Insert: {
          allocation_price?: number | null
          base_price?: number
          category?: string | null
          created_at?: string
          description?: string | null
          estimated_days?: number | null
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          allocation_price?: number | null
          base_price?: number
          category?: string | null
          created_at?: string
          description?: string | null
          estimated_days?: number | null
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      patient_documents: {
        Row: {
          created_at: string
          document_type: string | null
          file_name: string | null
          file_url: string | null
          id: string
          patient_id: string | null
          uploaded_by: string | null
        }
        Insert: {
          created_at?: string
          document_type?: string | null
          file_name?: string | null
          file_url?: string | null
          id?: string
          patient_id?: string | null
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          document_type?: string | null
          file_name?: string | null
          file_url?: string | null
          id?: string
          patient_id?: string | null
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "patient_documents_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "patient_documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "staff"
            referencedColumns: ["id"]
          },
        ]
      }
      patient_images: {
        Row: {
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          patient_id: string | null
          uploaded_by: string | null
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          patient_id?: string | null
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          patient_id?: string | null
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "patient_images_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "patient_images_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "staff"
            referencedColumns: ["id"]
          },
        ]
      }
      patients: {
        Row: {
          address: string | null
          associate_staff_id: string | null
          blood_group: string | null
          created_at: string
          created_by_staff_id: string | null
          date_of_birth: string | null
          email: string | null
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          first_name: string
          gender: string | null
          id: string
          last_name: string
          owner_type: string
          phone: string | null
          registered_date: string
          status: string
          updated_at: string
        }
        Insert: {
          address?: string | null
          associate_staff_id?: string | null
          blood_group?: string | null
          created_at?: string
          created_by_staff_id?: string | null
          date_of_birth?: string | null
          email?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          first_name: string
          gender?: string | null
          id?: string
          last_name: string
          owner_type?: string
          phone?: string | null
          registered_date?: string
          status?: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          associate_staff_id?: string | null
          blood_group?: string | null
          created_at?: string
          created_by_staff_id?: string | null
          date_of_birth?: string | null
          email?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          first_name?: string
          gender?: string | null
          id?: string
          last_name?: string
          owner_type?: string
          phone?: string | null
          registered_date?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "patients_associate_staff_id_fkey"
            columns: ["associate_staff_id"]
            isOneToOne: false
            referencedRelation: "staff"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "patients_created_by_staff_id_fkey"
            columns: ["created_by_staff_id"]
            isOneToOne: false
            referencedRelation: "staff"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount: number
          created_at: string
          id: string
          invoice_id: string | null
          notes: string | null
          payment_date: string
          payment_method: string | null
        }
        Insert: {
          amount?: number
          created_at?: string
          id?: string
          invoice_id?: string | null
          notes?: string | null
          payment_date?: string
          payment_method?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          invoice_id?: string | null
          notes?: string | null
          payment_date?: string
          payment_method?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payments_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      prescriptions: {
        Row: {
          created_at: string
          dosage: string | null
          id: string
          instructions: string | null
          medication: string | null
          patient_id: string | null
          prescribed_at: string | null
          staff_id: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          dosage?: string | null
          id?: string
          instructions?: string | null
          medication?: string | null
          patient_id?: string | null
          prescribed_at?: string | null
          staff_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          dosage?: string | null
          id?: string
          instructions?: string | null
          medication?: string | null
          patient_id?: string | null
          prescribed_at?: string | null
          staff_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "prescriptions_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prescriptions_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "staff"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          full_name: string | null
          id: string
          phone: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      public_case_submissions: {
        Row: {
          address: string | null
          allergies: string | null
          case_types: string[] | null
          clinic_name: string
          contact_person: string | null
          converted_case_id: string | null
          created_at: string
          date_impression_taken: string | null
          date_received: string | null
          dentist_name: string | null
          denture_types: string[] | null
          digital_submission: string[] | null
          due_date: string | null
          email: string | null
          id: string
          image_urls: string[]
          implant_system: string | null
          implant_types: string[] | null
          items_sent: string[] | null
          lab_case_no: string | null
          margin_design: string[] | null
          material_other: string | null
          materials: string[] | null
          maxillofacial: string[] | null
          maxillofacial_other: string | null
          mdcn_number: string | null
          medical_conditions: string | null
          notes: string | null
          ortho_fixed: string[] | null
          ortho_other: string[] | null
          ortho_preventive: string[] | null
          ortho_removable: string[] | null
          patient_age: string | null
          patient_id: string | null
          patient_name: string | null
          patient_sex: string | null
          phone: string
          pontic_design: string[] | null
          priority: string | null
          restoration_types: string[] | null
          reviewed_at: string | null
          reviewed_by: string | null
          scanner_used: string | null
          shade: string | null
          shade_selection: string[] | null
          signature_url: string | null
          special_instructions: Json | null
          status: string
          teeth_brand: string[] | null
          teeth_brand_other: string | null
          tooth_chart: Json | null
          tooth_number: string | null
          updated_at: string
          work_type: string | null
        }
        Insert: {
          address?: string | null
          allergies?: string | null
          case_types?: string[] | null
          clinic_name: string
          contact_person?: string | null
          converted_case_id?: string | null
          created_at?: string
          date_impression_taken?: string | null
          date_received?: string | null
          dentist_name?: string | null
          denture_types?: string[] | null
          digital_submission?: string[] | null
          due_date?: string | null
          email?: string | null
          id?: string
          image_urls?: string[]
          implant_system?: string | null
          implant_types?: string[] | null
          items_sent?: string[] | null
          lab_case_no?: string | null
          margin_design?: string[] | null
          material_other?: string | null
          materials?: string[] | null
          maxillofacial?: string[] | null
          maxillofacial_other?: string | null
          mdcn_number?: string | null
          medical_conditions?: string | null
          notes?: string | null
          ortho_fixed?: string[] | null
          ortho_other?: string[] | null
          ortho_preventive?: string[] | null
          ortho_removable?: string[] | null
          patient_age?: string | null
          patient_id?: string | null
          patient_name?: string | null
          patient_sex?: string | null
          phone: string
          pontic_design?: string[] | null
          priority?: string | null
          restoration_types?: string[] | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          scanner_used?: string | null
          shade?: string | null
          shade_selection?: string[] | null
          signature_url?: string | null
          special_instructions?: Json | null
          status?: string
          teeth_brand?: string[] | null
          teeth_brand_other?: string | null
          tooth_chart?: Json | null
          tooth_number?: string | null
          updated_at?: string
          work_type?: string | null
        }
        Update: {
          address?: string | null
          allergies?: string | null
          case_types?: string[] | null
          clinic_name?: string
          contact_person?: string | null
          converted_case_id?: string | null
          created_at?: string
          date_impression_taken?: string | null
          date_received?: string | null
          dentist_name?: string | null
          denture_types?: string[] | null
          digital_submission?: string[] | null
          due_date?: string | null
          email?: string | null
          id?: string
          image_urls?: string[]
          implant_system?: string | null
          implant_types?: string[] | null
          items_sent?: string[] | null
          lab_case_no?: string | null
          margin_design?: string[] | null
          material_other?: string | null
          materials?: string[] | null
          maxillofacial?: string[] | null
          maxillofacial_other?: string | null
          mdcn_number?: string | null
          medical_conditions?: string | null
          notes?: string | null
          ortho_fixed?: string[] | null
          ortho_other?: string[] | null
          ortho_preventive?: string[] | null
          ortho_removable?: string[] | null
          patient_age?: string | null
          patient_id?: string | null
          patient_name?: string | null
          patient_sex?: string | null
          phone?: string
          pontic_design?: string[] | null
          priority?: string | null
          restoration_types?: string[] | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          scanner_used?: string | null
          shade?: string | null
          shade_selection?: string[] | null
          signature_url?: string | null
          special_instructions?: Json | null
          status?: string
          teeth_brand?: string[] | null
          teeth_brand_other?: string | null
          tooth_chart?: Json | null
          tooth_number?: string | null
          updated_at?: string
          work_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "public_case_submissions_converted_case_id_fkey"
            columns: ["converted_case_id"]
            isOneToOne: false
            referencedRelation: "ld_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      revenue_allocation_rules: {
        Row: {
          category: string
          created_at: string
          effective_from: string
          effective_to: string | null
          id: string
          is_active: boolean
          percentage: number
          updated_at: string
        }
        Insert: {
          category: string
          created_at?: string
          effective_from?: string
          effective_to?: string | null
          id?: string
          is_active?: boolean
          percentage?: number
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          effective_from?: string
          effective_to?: string | null
          id?: string
          is_active?: boolean
          percentage?: number
          updated_at?: string
        }
        Relationships: []
      }
      revenue_allocations: {
        Row: {
          amount: number
          category: string
          created_at: string
          id: string
          payment_id: string | null
          percentage: number
        }
        Insert: {
          amount?: number
          category: string
          created_at?: string
          id?: string
          payment_id?: string | null
          percentage?: number
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          id?: string
          payment_id?: string | null
          percentage?: number
        }
        Relationships: [
          {
            foreignKeyName: "revenue_allocations_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
        ]
      }
      staff: {
        Row: {
          associate_staff_id: string | null
          compensation_flat_amount: number | null
          compensation_percentage: number | null
          compensation_type: string | null
          created_at: string
          email: string | null
          full_name: string
          has_indemnity: boolean
          id: string
          indemnity_certificate_url: string | null
          indemnity_expiry: string | null
          indemnity_policy_number: string | null
          indemnity_provider: string | null
          owner_type: string
          phone: string | null
          role: string | null
          specialization: string | null
          staff_type: string
          status: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          associate_staff_id?: string | null
          compensation_flat_amount?: number | null
          compensation_percentage?: number | null
          compensation_type?: string | null
          created_at?: string
          email?: string | null
          full_name: string
          has_indemnity?: boolean
          id?: string
          indemnity_certificate_url?: string | null
          indemnity_expiry?: string | null
          indemnity_policy_number?: string | null
          indemnity_provider?: string | null
          owner_type?: string
          phone?: string | null
          role?: string | null
          specialization?: string | null
          staff_type?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          associate_staff_id?: string | null
          compensation_flat_amount?: number | null
          compensation_percentage?: number | null
          compensation_type?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          has_indemnity?: boolean
          id?: string
          indemnity_certificate_url?: string | null
          indemnity_expiry?: string | null
          indemnity_policy_number?: string | null
          indemnity_provider?: string | null
          owner_type?: string
          phone?: string | null
          role?: string | null
          specialization?: string | null
          staff_type?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      staff_allocation_rules: {
        Row: {
          created_at: string
          effective_from: string
          effective_to: string | null
          id: string
          is_active: boolean
          percentage: number
          role_title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          effective_from?: string
          effective_to?: string | null
          id?: string
          is_active?: boolean
          percentage?: number
          role_title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          effective_from?: string
          effective_to?: string | null
          id?: string
          is_active?: boolean
          percentage?: number
          role_title?: string
          updated_at?: string
        }
        Relationships: []
      }
      staff_revenue_allocations: {
        Row: {
          amount: number
          created_at: string
          id: string
          payment_id: string | null
          percentage: number
          role_title: string
        }
        Insert: {
          amount?: number
          created_at?: string
          id?: string
          payment_id?: string | null
          percentage?: number
          role_title: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          payment_id?: string | null
          percentage?: number
          role_title?: string
        }
        Relationships: [
          {
            foreignKeyName: "staff_revenue_allocations_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
        ]
      }
      treatment_plans: {
        Row: {
          created_at: string
          description: string | null
          id: string
          patient_id: string | null
          status: string
          title: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          patient_id?: string | null
          status?: string
          title?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          patient_id?: string | null
          status?: string
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "treatment_plans_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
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
      war_chest_entries: {
        Row: {
          created_at: string
          excess_amount: number
          id: string
          payment_id: string | null
        }
        Insert: {
          created_at?: string
          excess_amount?: number
          id?: string
          payment_id?: string | null
        }
        Update: {
          created_at?: string
          excess_amount?: number
          id?: string
          payment_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "war_chest_entries_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      ld_generate_tracking_code: { Args: never; Returns: string }
    }
    Enums: {
      app_role:
        | "admin"
        | "dentist"
        | "receptionist"
        | "assistant"
        | "hygienist"
        | "accountant"
        | "lab_manager"
        | "lab_technician"
        | "dispatch_rider"
        | "associate_dentist"
        | "lab_receptionist"
        | "lab_director"
      ld_case_status: "pending" | "in-progress" | "ready" | "delivered"
      ld_grade: "OL" | "SL" | "PL" | "CL" | "AL"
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
      app_role: [
        "admin",
        "dentist",
        "receptionist",
        "assistant",
        "hygienist",
        "accountant",
        "lab_manager",
        "lab_technician",
        "dispatch_rider",
        "associate_dentist",
        "lab_receptionist",
        "lab_director",
      ],
      ld_case_status: ["pending", "in-progress", "ready", "delivered"],
      ld_grade: ["OL", "SL", "PL", "CL", "AL"],
    },
  },
} as const
