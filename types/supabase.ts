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
    PostgrestVersion: "12.2.12"
  }
  public: {
    Tables: {
      campaign_bonus_tiers: {
        Row: {
          bonus_type: string
          bonus_value: number
          campaign_id: number
          created_at: string
          dealer_id: number | null
          id: number
          label: string | null
          threshold_value: number
          tier_level: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bonus_type?: string
          bonus_value: number
          campaign_id: number
          created_at?: string
          dealer_id?: number | null
          id?: number
          label?: string | null
          threshold_value: number
          tier_level: number
          updated_at?: string
        }
        Update: {
          bonus_type?: string
          bonus_value?: number
          campaign_id?: number
          created_at?: string
          dealer_id?: number | null
          id?: number
          label?: string | null
          threshold_value?: number
          tier_level?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_bonus_tiers_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["campaign_id"]
          },
          {
            foreignKeyName: "campaign_bonus_tiers_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "campaign_bonus_tiers_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "campaign_bonus_tiers_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "campaign_bonus_tiers_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "campaign_bonus_tiers_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "campaign_bonus_tiers_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      campaign_dealer_targets: {
        Row: {
          campaign_id: number
          created_at: string
          current_value: number
          dealer_id: number
          id: number
          target_unit: string
          target_value: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: number
          created_at?: string
          current_value?: number
          dealer_id: number
          id?: number
          target_unit?: string
          target_value: number
          updated_at?: string
        }
        Update: {
          campaign_id?: number
          created_at?: string
          current_value?: number
          dealer_id?: number
          id?: number
          target_unit?: string
          target_value?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_dealer_targets_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["campaign_id"]
          },
          {
            foreignKeyName: "campaign_dealer_targets_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "campaign_dealer_targets_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "campaign_dealer_targets_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "campaign_dealer_targets_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "campaign_dealer_targets_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "campaign_dealer_targets_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      campaign_product_group_price_imports: {
        Row: {
          campaign_id: number
          created_at: string
          created_by: string | null
          dry_run: boolean
          error_rows: number
          file_name: string | null
          id: number
          inserted_rows: number
          matched_rows: number
          note: string | null
          pricing_group_id: number
          status: string
          total_rows: number
          updated_rows: number
        }
        ComputedFields: never
        Insert: {
          campaign_id: number
          created_at?: string
          created_by?: string | null
          dry_run?: boolean
          error_rows?: number
          file_name?: string | null
          id?: number
          inserted_rows?: number
          matched_rows?: number
          note?: string | null
          pricing_group_id: number
          status?: string
          total_rows?: number
          updated_rows?: number
        }
        Update: {
          campaign_id?: number
          created_at?: string
          created_by?: string | null
          dry_run?: boolean
          error_rows?: number
          file_name?: string | null
          id?: number
          inserted_rows?: number
          matched_rows?: number
          note?: string | null
          pricing_group_id?: number
          status?: string
          total_rows?: number
          updated_rows?: number
        }
        Relationships: [
          {
            foreignKeyName: "campaign_product_group_price_imports_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["campaign_id"]
          },
          {
            foreignKeyName: "campaign_product_group_price_imports_pricing_group_id_fkey"
            columns: ["pricing_group_id"]
            isOneToOne: false
            referencedRelation: "dealer_pricing_groups"
            referencedColumns: ["pricing_group_id"]
          },
        ]
      }
      campaign_product_group_prices: {
        Row: {
          active: boolean
          campaign_id: number
          created_at: string
          display_discount_percent: number | null
          display_price_netto: number | null
          id: number
          messe_price_netto: number | null
          note: string | null
          pricing_group_id: number
          product_id: number
          promo_upe: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          campaign_id: number
          created_at?: string
          display_discount_percent?: number | null
          display_price_netto?: number | null
          id?: number
          messe_price_netto?: number | null
          note?: string | null
          pricing_group_id: number
          product_id: number
          promo_upe?: number | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          campaign_id?: number
          created_at?: string
          display_discount_percent?: number | null
          display_price_netto?: number | null
          id?: number
          messe_price_netto?: number | null
          note?: string | null
          pricing_group_id?: number
          product_id?: number
          promo_upe?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_product_group_prices_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["campaign_id"]
          },
          {
            foreignKeyName: "campaign_product_group_prices_pricing_group_id_fkey"
            columns: ["pricing_group_id"]
            isOneToOne: false
            referencedRelation: "dealer_pricing_groups"
            referencedColumns: ["pricing_group_id"]
          },
          {
            foreignKeyName: "campaign_product_group_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_view"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_product_group_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_product_group_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_product_group_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_with_sofortrabatt"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_product_group_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_product_group_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_product_group_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_product_group_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_products_with_images"
            referencedColumns: ["product_id"]
          },
        ]
      }
      campaign_products: {
        Row: {
          active: boolean
          bonus_relevant: boolean
          campaign_id: number
          created_at: string
          display_discount_percent: number | null
          display_price_netto: number | null
          display_qty: number | null
          id: number
          max_display_qty_per_dealer: number | null
          max_messe_qty_per_dealer: number | null
          max_qty_per_dealer: number | null
          max_total_qty_per_dealer: number | null
          messe_price_netto: number | null
          notes: string | null
          pricing_mode: string
          product_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          bonus_relevant?: boolean
          campaign_id: number
          created_at?: string
          display_discount_percent?: number | null
          display_price_netto?: number | null
          display_qty?: number | null
          id?: number
          max_display_qty_per_dealer?: number | null
          max_messe_qty_per_dealer?: number | null
          max_qty_per_dealer?: number | null
          max_total_qty_per_dealer?: number | null
          messe_price_netto?: number | null
          notes?: string | null
          pricing_mode?: string
          product_id: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          bonus_relevant?: boolean
          campaign_id?: number
          created_at?: string
          display_discount_percent?: number | null
          display_price_netto?: number | null
          display_qty?: number | null
          id?: number
          max_display_qty_per_dealer?: number | null
          max_messe_qty_per_dealer?: number | null
          max_qty_per_dealer?: number | null
          max_total_qty_per_dealer?: number | null
          messe_price_netto?: number | null
          notes?: string | null
          pricing_mode?: string
          product_id?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_products_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["campaign_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_view"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_with_sofortrabatt"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_products_with_images"
            referencedColumns: ["product_id"]
          },
        ]
      }
      campaigns: {
        Row: {
          active: boolean
          allow_display_orders: boolean
          campaign_id: number
          campaign_type: string
          code: string | null
          created_at: string
          description: string | null
          end_date: string
          name: string
          start_date: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          allow_display_orders?: boolean
          campaign_id?: number
          campaign_type: string
          code?: string | null
          created_at?: string
          description?: string | null
          end_date: string
          name: string
          start_date: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          allow_display_orders?: boolean
          campaign_id?: number
          campaign_type?: string
          code?: string | null
          created_at?: string
          description?: string | null
          end_date?: string
          name?: string
          start_date?: string
          updated_at?: string
        }
        Relationships: []
      }
      cashback_claims: {
        Row: {
          cashback_betrag: number | null
          cashback_type: string | null
          claim_id: number
          created_at: string | null
          document_path: string | null
          document_path_sb: string | null
          seriennummer: string | null
          seriennummer_sb: string | null
          soundbar_ean: string | null
          status: string | null
          submission_id: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          cashback_betrag?: number | null
          cashback_type?: string | null
          claim_id?: number
          created_at?: string | null
          document_path?: string | null
          document_path_sb?: string | null
          seriennummer?: string | null
          seriennummer_sb?: string | null
          soundbar_ean?: string | null
          status?: string | null
          submission_id: number
          updated_at?: string | null
        }
        Update: {
          cashback_betrag?: number | null
          cashback_type?: string | null
          claim_id?: number
          created_at?: string | null
          document_path?: string | null
          document_path_sb?: string | null
          seriennummer?: string | null
          seriennummer_sb?: string | null
          soundbar_ean?: string | null
          status?: string | null
          submission_id?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "admin_dashboard"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["origin_project_submission_id"]
          },
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_ext"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "projekt_claims_view"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "submissions"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_sellin_product_dealer_detail"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_submission_history"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_submission_history_nextjs"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "view_project_overview"
            referencedColumns: ["submission_id"]
          },
        ]
      }
      dealer_api_tokens: {
        Row: {
          active: boolean
          created_at: string
          dealer_id: number
          expires_at: string | null
          id: number
          last_used_at: string | null
          name: string | null
          revoked_at: string | null
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          dealer_id: number
          expires_at?: string | null
          id?: number
          last_used_at?: string | null
          name?: string | null
          revoked_at?: string | null
          token_hash: string
        }
        Update: {
          active?: boolean
          created_at?: string
          dealer_id?: number
          expires_at?: string | null
          id?: number
          last_used_at?: string | null
          name?: string | null
          revoked_at?: string | null
          token_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "dealer_api_tokens_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_api_tokens_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_api_tokens_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_api_tokens_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_api_tokens_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_api_tokens_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      dealer_contacts: {
        Row: {
          contact_id: number
          created_at: string | null
          dealer_id: number | null
          email: string | null
          name: string
          notes: string | null
          phone: string | null
          role: string | null
        }
        ComputedFields: never
        Insert: {
          contact_id?: number
          created_at?: string | null
          dealer_id?: number | null
          email?: string | null
          name: string
          notes?: string | null
          phone?: string | null
          role?: string | null
        }
        Update: {
          contact_id?: number
          created_at?: string | null
          dealer_id?: number | null
          email?: string | null
          name?: string
          notes?: string | null
          phone?: string | null
          role?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dealer_contacts_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_contacts_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_contacts_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_contacts_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_contacts_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_contacts_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      dealer_display_items: {
        Row: {
          created_at: string
          created_by: string | null
          dealer_id: number
          display_checked_at: string | null
          display_checked_by: string | null
          display_item_id: number
          is_displayed: boolean | null
          note: string | null
          ordered_as_display: boolean
          ordered_qty: number | null
          product_id: number | null
          product_name_snapshot: string | null
          removed_at: string | null
          removed_by: string | null
          source_submission_item_id: number | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          dealer_id: number
          display_checked_at?: string | null
          display_checked_by?: string | null
          display_item_id?: number
          is_displayed?: boolean | null
          note?: string | null
          ordered_as_display?: boolean
          ordered_qty?: number | null
          product_id?: number | null
          product_name_snapshot?: string | null
          removed_at?: string | null
          removed_by?: string | null
          source_submission_item_id?: number | null
          status?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          dealer_id?: number
          display_checked_at?: string | null
          display_checked_by?: string | null
          display_item_id?: number
          is_displayed?: boolean | null
          note?: string | null
          ordered_as_display?: boolean
          ordered_qty?: number | null
          product_id?: number | null
          product_name_snapshot?: string | null
          removed_at?: string | null
          removed_by?: string | null
          source_submission_item_id?: number | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dealer_display_items_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_display_items_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_display_items_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_display_items_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_display_items_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_display_items_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      dealer_display_items_cleanup_backup_20260607: {
        Row: {
          created_at: string | null
          created_by: string | null
          dealer_id: number | null
          display_checked_at: string | null
          display_checked_by: string | null
          display_item_id: number | null
          is_displayed: boolean | null
          note: string | null
          ordered_as_display: boolean | null
          ordered_qty: number | null
          product_id: number | null
          product_name_snapshot: string | null
          removed_at: string | null
          removed_by: string | null
          source_submission_item_id: number | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by?: string | null
          dealer_id?: number | null
          display_checked_at?: string | null
          display_checked_by?: string | null
          display_item_id?: number | null
          is_displayed?: boolean | null
          note?: string | null
          ordered_as_display?: boolean | null
          ordered_qty?: number | null
          product_id?: number | null
          product_name_snapshot?: string | null
          removed_at?: string | null
          removed_by?: string | null
          source_submission_item_id?: number | null
          status?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          dealer_id?: number | null
          display_checked_at?: string | null
          display_checked_by?: string | null
          display_item_id?: number | null
          is_displayed?: boolean | null
          note?: string | null
          ordered_as_display?: boolean | null
          ordered_qty?: number | null
          product_id?: number | null
          product_name_snapshot?: string | null
          removed_at?: string | null
          removed_by?: string | null
          source_submission_item_id?: number | null
          status?: string | null
        }
        Relationships: []
      }
      dealer_kpis: {
        Row: {
          dealer_id: number
          kpi_id: number
          sb_sony_share_percent: number | null
          sb_total_all: number | null
          sb_total_sony: number | null
          sony_sales_q: number | null
          sony_share_percent: number | null
          total_sales_q: number | null
          tv_sony_share_percent: number | null
          tv_total_all: number | null
          tv_total_sony: number | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          dealer_id: number
          kpi_id?: number
          sb_sony_share_percent?: number | null
          sb_total_all?: number | null
          sb_total_sony?: number | null
          sony_sales_q?: number | null
          sony_share_percent?: number | null
          total_sales_q?: number | null
          tv_sony_share_percent?: number | null
          tv_total_all?: number | null
          tv_total_sony?: number | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          dealer_id?: number
          kpi_id?: number
          sb_sony_share_percent?: number | null
          sb_total_all?: number | null
          sb_total_sony?: number | null
          sony_sales_q?: number | null
          sony_share_percent?: number | null
          total_sales_q?: number | null
          tv_sony_share_percent?: number | null
          tv_total_all?: number | null
          tv_total_sony?: number | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dealer_kpis_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: true
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_kpis_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: true
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_kpis_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: true
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_kpis_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: true
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_kpis_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: true
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_kpis_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: true
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      dealer_pricing_group_memberships: {
        Row: {
          active: boolean
          created_at: string
          dealer_id: number
          id: number
          note: string | null
          pricing_group_id: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          dealer_id: number
          id?: number
          note?: string | null
          pricing_group_id: number
        }
        Update: {
          active?: boolean
          created_at?: string
          dealer_id?: number
          id?: number
          note?: string | null
          pricing_group_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "dealer_pricing_group_memberships_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_pricing_group_memberships_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_pricing_group_memberships_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_pricing_group_memberships_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_pricing_group_memberships_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_pricing_group_memberships_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_pricing_group_memberships_pricing_group_id_fkey"
            columns: ["pricing_group_id"]
            isOneToOne: false
            referencedRelation: "dealer_pricing_groups"
            referencedColumns: ["pricing_group_id"]
          },
        ]
      }
      dealer_pricing_groups: {
        Row: {
          active: boolean
          code: string
          created_at: string
          description: string | null
          name: string
          pricing_group_id: number
          sofortrabatt_enabled: boolean
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          description?: string | null
          name: string
          pricing_group_id?: number
          sofortrabatt_enabled?: boolean
          sort_order?: number
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          description?: string | null
          name?: string
          pricing_group_id?: number
          sofortrabatt_enabled?: boolean
          sort_order?: number
        }
        Relationships: []
      }
      dealer_profiles: {
        Row: {
          birthdays_notes: string | null
          contact_person_name: string | null
          contact_person_role: string | null
          contact_persons: string | null
          customer_type: string | null
          dealer_id: number
          general_notes: string | null
          hobbies_notes: string | null
          last_discussion: string | null
          last_login_at: string | null
          last_visit_date: string | null
          newsletter_received: boolean | null
          newsletter_understood: boolean | null
          next_steps_summary: string | null
          open_points: string | null
          partner_status: string | null
          personal_notes: string | null
          profile_id: number
          region: string | null
          tool_used: boolean | null
          updated_at: string
          updated_by: string | null
          visited_by: string | null
        }
        ComputedFields: never
        Insert: {
          birthdays_notes?: string | null
          contact_person_name?: string | null
          contact_person_role?: string | null
          contact_persons?: string | null
          customer_type?: string | null
          dealer_id: number
          general_notes?: string | null
          hobbies_notes?: string | null
          last_discussion?: string | null
          last_login_at?: string | null
          last_visit_date?: string | null
          newsletter_received?: boolean | null
          newsletter_understood?: boolean | null
          next_steps_summary?: string | null
          open_points?: string | null
          partner_status?: string | null
          personal_notes?: string | null
          profile_id?: number
          region?: string | null
          tool_used?: boolean | null
          updated_at?: string
          updated_by?: string | null
          visited_by?: string | null
        }
        Update: {
          birthdays_notes?: string | null
          contact_person_name?: string | null
          contact_person_role?: string | null
          contact_persons?: string | null
          customer_type?: string | null
          dealer_id?: number
          general_notes?: string | null
          hobbies_notes?: string | null
          last_discussion?: string | null
          last_login_at?: string | null
          last_visit_date?: string | null
          newsletter_received?: boolean | null
          newsletter_understood?: boolean | null
          next_steps_summary?: string | null
          open_points?: string | null
          partner_status?: string | null
          personal_notes?: string | null
          profile_id?: number
          region?: string | null
          tool_used?: boolean | null
          updated_at?: string
          updated_by?: string | null
          visited_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dealer_profiles_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: true
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_profiles_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: true
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_profiles_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: true
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_profiles_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: true
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_profiles_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: true
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_profiles_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: true
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      dealer_tag_assignments: {
        Row: {
          assignment_id: number
          created_at: string
          created_by: string | null
          dealer_id: number
          tag_id: number
        }
        ComputedFields: never
        Insert: {
          assignment_id?: number
          created_at?: string
          created_by?: string | null
          dealer_id: number
          tag_id: number
        }
        Update: {
          assignment_id?: number
          created_at?: string
          created_by?: string | null
          dealer_id?: number
          tag_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "dealer_tag_assignments_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_tag_assignments_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_tag_assignments_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_tag_assignments_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_tag_assignments_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_tag_assignments_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_tag_assignments_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "dealer_tags"
            referencedColumns: ["tag_id"]
          },
        ]
      }
      dealer_tags: {
        Row: {
          category: string
          created_at: string
          created_by: string | null
          is_active: boolean
          label: string
          sort_order: number
          tag_id: number
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          created_by?: string | null
          is_active?: boolean
          label: string
          sort_order?: number
          tag_id?: number
        }
        Update: {
          category?: string
          created_at?: string
          created_by?: string | null
          is_active?: boolean
          label?: string
          sort_order?: number
          tag_id?: number
        }
        Relationships: []
      }
      dealer_tasks: {
        Row: {
          assigned_to: string | null
          created_at: string
          created_by: string | null
          dealer_id: number
          description: string | null
          done_at: string | null
          done_by: string | null
          due_date: string | null
          status: string
          task_id: number
          title: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          created_at?: string
          created_by?: string | null
          dealer_id: number
          description?: string | null
          done_at?: string | null
          done_by?: string | null
          due_date?: string | null
          status?: string
          task_id?: number
          title: string
        }
        Update: {
          assigned_to?: string | null
          created_at?: string
          created_by?: string | null
          dealer_id?: number
          description?: string | null
          done_at?: string | null
          done_by?: string | null
          due_date?: string | null
          status?: string
          task_id?: number
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "dealer_tasks_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_tasks_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_tasks_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_tasks_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_tasks_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_tasks_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      dealer_user_tag_assignments: {
        Row: {
          created_at: string
          created_by: string | null
          dealer_user_id: number
          id: number
          tag_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          dealer_user_id: number
          id?: number
          tag_id: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          dealer_user_id?: number
          id?: number
          tag_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "dealer_user_tag_assignments_dealer_user_id_fkey"
            columns: ["dealer_user_id"]
            isOneToOne: false
            referencedRelation: "dealer_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_user_tag_assignments_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "dealer_tags"
            referencedColumns: ["tag_id"]
          },
        ]
      }
      dealer_users: {
        Row: {
          birthday: string | null
          created_at: string | null
          dealer_id: number | null
          display_name: string | null
          id: number
          mobile: string | null
          notes: string | null
          phone: string | null
          role: string | null
          user_email: string
        }
        ComputedFields: never
        Insert: {
          birthday?: string | null
          created_at?: string | null
          dealer_id?: number | null
          display_name?: string | null
          id?: number
          mobile?: string | null
          notes?: string | null
          phone?: string | null
          role?: string | null
          user_email: string
        }
        Update: {
          birthday?: string | null
          created_at?: string | null
          dealer_id?: number | null
          display_name?: string | null
          id?: number
          mobile?: string | null
          notes?: string | null
          phone?: string | null
          role?: string | null
          user_email?: string
        }
        Relationships: [
          {
            foreignKeyName: "dealer_users_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_users_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_users_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_users_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_users_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_users_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      dealer_visit_reports: {
        Row: {
          additional_notes: string | null
          agreed: string | null
          agreement_status: string | null
          branding_visibility: string | null
          competition_market_info: string | null
          competitor_notes: string | null
          contact_persons: string | null
          created_at: string
          created_by: string | null
          dealer_id: number
          discussed: string | null
          discussion_summary: string | null
          market_total_sales: number | null
          next_steps: string | null
          open_points: string | null
          rest_sony_sales: number | null
          rest_total_sales: number | null
          sb_sony_qty: number | null
          sb_sony_sales: number | null
          sb_sony_share_percent_snapshot: number | null
          sb_total_all: number | null
          sb_total_qty: number | null
          sb_total_sales: number | null
          sb_total_sony: number | null
          sellin_snapshot_period_end: string | null
          sellin_snapshot_period_mode: string | null
          sellin_snapshot_period_start: string | null
          sellout_sony_total: number | null
          sellout_total_sales: number | null
          snapshot_period_end: string | null
          snapshot_period_start: string | null
          snapshot_period_type: string | null
          sony_sales_snapshot: number | null
          sony_share_percent_snapshot: number | null
          tv_sony_qty: number | null
          tv_sony_sales: number | null
          tv_sony_share_percent_snapshot: number | null
          tv_total_all: number | null
          tv_total_qty: number | null
          tv_total_sales: number | null
          tv_total_sony: number | null
          updated_at: string | null
          updated_by: string | null
          visit_date: string
          visit_report_id: number
          visited_by: string | null
          what_went_bad: string | null
          what_went_less_well: string | null
          what_went_well: string | null
        }
        ComputedFields: never
        Insert: {
          additional_notes?: string | null
          agreed?: string | null
          agreement_status?: string | null
          branding_visibility?: string | null
          competition_market_info?: string | null
          competitor_notes?: string | null
          contact_persons?: string | null
          created_at?: string
          created_by?: string | null
          dealer_id: number
          discussed?: string | null
          discussion_summary?: string | null
          market_total_sales?: number | null
          next_steps?: string | null
          open_points?: string | null
          rest_sony_sales?: number | null
          rest_total_sales?: number | null
          sb_sony_qty?: number | null
          sb_sony_sales?: number | null
          sb_sony_share_percent_snapshot?: number | null
          sb_total_all?: number | null
          sb_total_qty?: number | null
          sb_total_sales?: number | null
          sb_total_sony?: number | null
          sellin_snapshot_period_end?: string | null
          sellin_snapshot_period_mode?: string | null
          sellin_snapshot_period_start?: string | null
          sellout_sony_total?: number | null
          sellout_total_sales?: number | null
          snapshot_period_end?: string | null
          snapshot_period_start?: string | null
          snapshot_period_type?: string | null
          sony_sales_snapshot?: number | null
          sony_share_percent_snapshot?: number | null
          tv_sony_qty?: number | null
          tv_sony_sales?: number | null
          tv_sony_share_percent_snapshot?: number | null
          tv_total_all?: number | null
          tv_total_qty?: number | null
          tv_total_sales?: number | null
          tv_total_sony?: number | null
          updated_at?: string | null
          updated_by?: string | null
          visit_date?: string
          visit_report_id?: number
          visited_by?: string | null
          what_went_bad?: string | null
          what_went_less_well?: string | null
          what_went_well?: string | null
        }
        Update: {
          additional_notes?: string | null
          agreed?: string | null
          agreement_status?: string | null
          branding_visibility?: string | null
          competition_market_info?: string | null
          competitor_notes?: string | null
          contact_persons?: string | null
          created_at?: string
          created_by?: string | null
          dealer_id?: number
          discussed?: string | null
          discussion_summary?: string | null
          market_total_sales?: number | null
          next_steps?: string | null
          open_points?: string | null
          rest_sony_sales?: number | null
          rest_total_sales?: number | null
          sb_sony_qty?: number | null
          sb_sony_sales?: number | null
          sb_sony_share_percent_snapshot?: number | null
          sb_total_all?: number | null
          sb_total_qty?: number | null
          sb_total_sales?: number | null
          sb_total_sony?: number | null
          sellin_snapshot_period_end?: string | null
          sellin_snapshot_period_mode?: string | null
          sellin_snapshot_period_start?: string | null
          sellout_sony_total?: number | null
          sellout_total_sales?: number | null
          snapshot_period_end?: string | null
          snapshot_period_start?: string | null
          snapshot_period_type?: string | null
          sony_sales_snapshot?: number | null
          sony_share_percent_snapshot?: number | null
          tv_sony_qty?: number | null
          tv_sony_sales?: number | null
          tv_sony_share_percent_snapshot?: number | null
          tv_total_all?: number | null
          tv_total_qty?: number | null
          tv_total_sales?: number | null
          tv_total_sony?: number | null
          updated_at?: string | null
          updated_by?: string | null
          visit_date?: string
          visit_report_id?: number
          visited_by?: string | null
          what_went_bad?: string | null
          what_went_less_well?: string | null
          what_went_well?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dealer_visit_reports_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_visit_reports_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_visit_reports_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_visit_reports_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_visit_reports_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_visit_reports_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      dealers: {
        Row: {
          auth_user_id: string | null
          city: string | null
          contact_person: string | null
          country: string | null
          created_at: string
          customer_classification: string | null
          customer_type: string | null
          dealer_id: number
          description: string | null
          distribution: string | null
          ecot4: string | null
          email: string | null
          fax: string | null
          fivej_gv: string | null
          kam: string | null
          kam_email_sony: string | null
          kam_name: string | null
          language: string | null
          login_email: string
          login_nr: string
          mail_bg: string | null
          mail_bg2: string | null
          mail_dealer: string | null
          mail_kam: string | null
          mail_kam2: string | null
          mail_sony: string | null
          name: string
          password_plain: string | null
          phone: string | null
          plz: string | null
          role: string | null
          sds: string | null
          serp: string | null
          store_name: string | null
          street: string | null
          updated_at: string
          website: string | null
          zip: string | null
        }
        ComputedFields: never
        Insert: {
          auth_user_id?: string | null
          city?: string | null
          contact_person?: string | null
          country?: string | null
          created_at?: string
          customer_classification?: string | null
          customer_type?: string | null
          dealer_id?: number
          description?: string | null
          distribution?: string | null
          ecot4?: string | null
          email?: string | null
          fax?: string | null
          fivej_gv?: string | null
          kam?: string | null
          kam_email_sony?: string | null
          kam_name?: string | null
          language?: string | null
          login_email: string
          login_nr: string
          mail_bg?: string | null
          mail_bg2?: string | null
          mail_dealer?: string | null
          mail_kam?: string | null
          mail_kam2?: string | null
          mail_sony?: string | null
          name: string
          password_plain?: string | null
          phone?: string | null
          plz?: string | null
          role?: string | null
          sds?: string | null
          serp?: string | null
          store_name?: string | null
          street?: string | null
          updated_at?: string
          website?: string | null
          zip?: string | null
        }
        Update: {
          auth_user_id?: string | null
          city?: string | null
          contact_person?: string | null
          country?: string | null
          created_at?: string
          customer_classification?: string | null
          customer_type?: string | null
          dealer_id?: number
          description?: string | null
          distribution?: string | null
          ecot4?: string | null
          email?: string | null
          fax?: string | null
          fivej_gv?: string | null
          kam?: string | null
          kam_email_sony?: string | null
          kam_name?: string | null
          language?: string | null
          login_email?: string
          login_nr?: string
          mail_bg?: string | null
          mail_bg2?: string | null
          mail_dealer?: string | null
          mail_kam?: string | null
          mail_kam2?: string | null
          mail_sony?: string | null
          name?: string
          password_plain?: string | null
          phone?: string | null
          plz?: string | null
          role?: string | null
          sds?: string | null
          serp?: string | null
          store_name?: string | null
          street?: string | null
          updated_at?: string
          website?: string | null
          zip?: string | null
        }
        Relationships: []
      }
      dealers_backup_yyyymmdd: {
        Row: {
          city: string | null
          contact_person: string | null
          country: string | null
          created_at: string | null
          customer_classification: string | null
          customer_type: string | null
          dealer_id: number | null
          description: string | null
          distribution: string | null
          ecot4: string | null
          email: string | null
          fax: string | null
          fivej_gv: string | null
          kam: string | null
          kam_name: string | null
          language: string | null
          login_email: string | null
          login_nr: string | null
          mail_bg: string | null
          mail_bg2: string | null
          mail_dealer: string | null
          mail_kam: string | null
          mail_kam2: string | null
          mail_sony: string | null
          name: string | null
          password_plain: string | null
          phone: string | null
          plz: string | null
          role: string | null
          sds: string | null
          serp: string | null
          store_name: string | null
          street: string | null
          updated_at: string | null
          website: string | null
          zip: string | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          contact_person?: string | null
          country?: string | null
          created_at?: string | null
          customer_classification?: string | null
          customer_type?: string | null
          dealer_id?: number | null
          description?: string | null
          distribution?: string | null
          ecot4?: string | null
          email?: string | null
          fax?: string | null
          fivej_gv?: string | null
          kam?: string | null
          kam_name?: string | null
          language?: string | null
          login_email?: string | null
          login_nr?: string | null
          mail_bg?: string | null
          mail_bg2?: string | null
          mail_dealer?: string | null
          mail_kam?: string | null
          mail_kam2?: string | null
          mail_sony?: string | null
          name?: string | null
          password_plain?: string | null
          phone?: string | null
          plz?: string | null
          role?: string | null
          sds?: string | null
          serp?: string | null
          store_name?: string | null
          street?: string | null
          updated_at?: string | null
          website?: string | null
          zip?: string | null
        }
        Update: {
          city?: string | null
          contact_person?: string | null
          country?: string | null
          created_at?: string | null
          customer_classification?: string | null
          customer_type?: string | null
          dealer_id?: number | null
          description?: string | null
          distribution?: string | null
          ecot4?: string | null
          email?: string | null
          fax?: string | null
          fivej_gv?: string | null
          kam?: string | null
          kam_name?: string | null
          language?: string | null
          login_email?: string | null
          login_nr?: string | null
          mail_bg?: string | null
          mail_bg2?: string | null
          mail_dealer?: string | null
          mail_kam?: string | null
          mail_kam2?: string | null
          mail_sony?: string | null
          name?: string | null
          password_plain?: string | null
          phone?: string | null
          plz?: string | null
          role?: string | null
          sds?: string | null
          serp?: string | null
          store_name?: string | null
          street?: string | null
          updated_at?: string | null
          website?: string | null
          zip?: string | null
        }
        Relationships: []
      }
      dealers_import: {
        Row: {
          city: string | null
          created_at: string | null
          customer_classification: string | null
          customer_type: string | null
          description: string | null
          ecot4: string | null
          email: string | null
          fax: string | null
          fivej_gv: string | null
          kam: string | null
          language: string | null
          login_nr: string | null
          name: string | null
          phone: string | null
          plz: string | null
          sds: string | null
          serp: string | null
          store_name: string | null
          street: string | null
          updated_at: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          created_at?: string | null
          customer_classification?: string | null
          customer_type?: string | null
          description?: string | null
          ecot4?: string | null
          email?: string | null
          fax?: string | null
          fivej_gv?: string | null
          kam?: string | null
          language?: string | null
          login_nr?: string | null
          name?: string | null
          phone?: string | null
          plz?: string | null
          sds?: string | null
          serp?: string | null
          store_name?: string | null
          street?: string | null
          updated_at?: string | null
          website?: string | null
        }
        Update: {
          city?: string | null
          created_at?: string | null
          customer_classification?: string | null
          customer_type?: string | null
          description?: string | null
          ecot4?: string | null
          email?: string | null
          fax?: string | null
          fivej_gv?: string | null
          kam?: string | null
          language?: string | null
          login_nr?: string | null
          name?: string | null
          phone?: string | null
          plz?: string | null
          sds?: string | null
          serp?: string | null
          store_name?: string | null
          street?: string | null
          updated_at?: string | null
          website?: string | null
        }
        Relationships: []
      }
      dealers_update_staging: {
        Row: {
          contact_person: string | null
          kam_email_sony: string | null
          login_nr: string
        }
        ComputedFields: never
        Insert: {
          contact_person?: string | null
          kam_email_sony?: string | null
          login_nr: string
        }
        Update: {
          contact_person?: string | null
          kam_email_sony?: string | null
          login_nr?: string
        }
        Relationships: []
      }
      distributor_product_prices: {
        Row: {
          contract_discount_percent: number | null
          created_at: string
          currency: string
          dealer_invoice_price: number | null
          dealer_price_source: string | null
          distributor_id: string
          extra_discount_percent: number | null
          id: number
          import_id: string | null
          min_order_quantity: number | null
          normal_purchase_price: number | null
          price_on_invoice: number | null
          pricing_rule: string | null
          product_id: number
          retail_price: number | null
          suisa: number | null
          support_on_invoice: number | null
          tactical_support: number | null
          updated_at: string
          valid_from: string
          valid_until: string | null
          vrg: number | null
          wholesale_price: number | null
        }
        ComputedFields: never
        Insert: {
          contract_discount_percent?: number | null
          created_at?: string
          currency?: string
          dealer_invoice_price?: number | null
          dealer_price_source?: string | null
          distributor_id: string
          extra_discount_percent?: number | null
          id?: number
          import_id?: string | null
          min_order_quantity?: number | null
          normal_purchase_price?: number | null
          price_on_invoice?: number | null
          pricing_rule?: string | null
          product_id: number
          retail_price?: number | null
          suisa?: number | null
          support_on_invoice?: number | null
          tactical_support?: number | null
          updated_at?: string
          valid_from: string
          valid_until?: string | null
          vrg?: number | null
          wholesale_price?: number | null
        }
        Update: {
          contract_discount_percent?: number | null
          created_at?: string
          currency?: string
          dealer_invoice_price?: number | null
          dealer_price_source?: string | null
          distributor_id?: string
          extra_discount_percent?: number | null
          id?: number
          import_id?: string | null
          min_order_quantity?: number | null
          normal_purchase_price?: number | null
          price_on_invoice?: number | null
          pricing_rule?: string | null
          product_id?: number
          retail_price?: number | null
          suisa?: number | null
          support_on_invoice?: number | null
          tactical_support?: number | null
          updated_at?: string
          valid_from?: string
          valid_until?: string | null
          vrg?: number | null
          wholesale_price?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "distributor_prices_import_consistency"
            columns: ["import_id", "distributor_id"]
            isOneToOne: false
            referencedRelation: "product_price_imports"
            referencedColumns: ["id", "distributor_id"]
          },
          {
            foreignKeyName: "distributor_product_prices_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "distributor_product_prices_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "distributor_product_prices_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "distributors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "distributor_product_prices_import_id_fkey"
            columns: ["import_id"]
            isOneToOne: false
            referencedRelation: "product_price_imports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "distributor_product_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_view"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "distributor_product_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "distributor_product_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "distributor_product_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_with_sofortrabatt"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "distributor_product_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "distributor_product_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "distributor_product_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "distributor_product_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_products_with_images"
            referencedColumns: ["product_id"]
          },
        ]
      }
      distributors: {
        Row: {
          active: boolean | null
          address: string | null
          code: string
          created_at: string | null
          email: string | null
          id: string
          invest_rule: string | null
          name: string
          notes: string | null
          phone: string | null
          price_import_enabled: boolean
          price_import_factor: number | null
          price_import_rule: string
          price_import_sync_products: boolean
          updated_at: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          address?: string | null
          code: string
          created_at?: string | null
          email?: string | null
          id?: string
          invest_rule?: string | null
          name: string
          notes?: string | null
          phone?: string | null
          price_import_enabled?: boolean
          price_import_factor?: number | null
          price_import_rule?: string
          price_import_sync_products?: boolean
          updated_at?: string | null
          website?: string | null
        }
        Update: {
          active?: boolean | null
          address?: string | null
          code?: string
          created_at?: string | null
          email?: string | null
          id?: string
          invest_rule?: string | null
          name?: string
          notes?: string | null
          phone?: string | null
          price_import_enabled?: boolean
          price_import_factor?: number | null
          price_import_rule?: string
          price_import_sync_products?: boolean
          updated_at?: string | null
          website?: string | null
        }
        Relationships: []
      }
      market_prices: {
        Row: {
          currency: string | null
          fetched_at: string | null
          id: number
          price: number | null
          product_ean: string
          product_id: string
          shop: string
          source_url: string | null
        }
        ComputedFields: never
        Insert: {
          currency?: string | null
          fetched_at?: string | null
          id?: never
          price?: number | null
          product_ean: string
          product_id: string
          shop: string
          source_url?: string | null
        }
        Update: {
          currency?: string | null
          fetched_at?: string | null
          id?: never
          price?: number | null
          product_ean?: string
          product_id?: string
          shop?: string
          source_url?: string | null
        }
        Relationships: []
      }
      monatsaktionen: {
        Row: {
          aktion_id: number
          beschreibung: string | null
          created_at: string | null
          end_date: string
          produkte: Json | null
          start_date: string
          titel: string
        }
        ComputedFields: never
        Insert: {
          aktion_id?: never
          beschreibung?: string | null
          created_at?: string | null
          end_date: string
          produkte?: Json | null
          start_date: string
          titel: string
        }
        Update: {
          aktion_id?: never
          beschreibung?: string | null
          created_at?: string | null
          end_date?: string
          produkte?: Json | null
          start_date?: string
          titel?: string
        }
        Relationships: []
      }
      order_item_price_approvals: {
        Row: {
          approval_note: string | null
          approved_at: string
          approved_by: string
          approved_check_status: string
          approved_expected_price: number | null
          approved_item_updated_at: string | null
          approved_price_checked_at: string | null
          approved_quantity: number | null
          approved_unit_price: number
          item_id: number
        }
        ComputedFields: never
        Insert: {
          approval_note?: string | null
          approved_at?: string
          approved_by: string
          approved_check_status: string
          approved_expected_price?: number | null
          approved_item_updated_at?: string | null
          approved_price_checked_at?: string | null
          approved_quantity?: number | null
          approved_unit_price: number
          item_id: number
        }
        Update: {
          approval_note?: string | null
          approved_at?: string
          approved_by?: string
          approved_check_status?: string
          approved_expected_price?: number | null
          approved_item_updated_at?: string | null
          approved_price_checked_at?: string | null
          approved_quantity?: number | null
          approved_unit_price?: number
          item_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_item_price_approvals_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: true
            referencedRelation: "admin_dashboard"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "order_item_price_approvals_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: true
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "order_item_price_approvals_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: true
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "order_item_price_approvals_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: true
            referencedRelation: "submission_items"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "order_item_price_approvals_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: true
            referencedRelation: "v_sellin_product_dealer_detail"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "order_item_price_approvals_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: true
            referencedRelation: "v_sellout_base"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "order_item_price_approvals_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: true
            referencedRelation: "v_sellout_price_issues"
            referencedColumns: ["item_id"]
          },
        ]
      }
      product_distributors: {
        Row: {
          created_at: string | null
          distributor_id: string
          id: number
          is_primary: boolean | null
          product_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          distributor_id: string
          id?: number
          is_primary?: boolean | null
          product_id: number
        }
        Update: {
          created_at?: string | null
          distributor_id?: string
          id?: number
          is_primary?: boolean | null
          product_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "product_distributors_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "product_distributors_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "product_distributors_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "distributors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_distributors_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_view"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_distributors_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_distributors_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_distributors_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_with_sofortrabatt"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_distributors_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_distributors_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_distributors_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_distributors_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_products_with_images"
            referencedColumns: ["product_id"]
          },
        ]
      }
      product_market_ids: {
        Row: {
          external_id: string
          id: number
          product_id: number
          shop: string
        }
        ComputedFields: never
        Insert: {
          external_id: string
          id?: never
          product_id: number
          shop: string
        }
        Update: {
          external_id?: string
          id?: never
          product_id?: number
          shop?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_market_ids_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_view"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_market_ids_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_market_ids_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_market_ids_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_with_sofortrabatt"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_market_ids_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_market_ids_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_market_ids_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_market_ids_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_products_with_images"
            referencedColumns: ["product_id"]
          },
        ]
      }
      product_price_import_items: {
        Row: {
          action: string
          created_at: string
          dealer_price_decision: string | null
          ean: string
          excel_row: number | null
          id: number
          import_id: string
          new_values: Json | null
          old_values: Json | null
          product_id: number | null
          warnings: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          dealer_price_decision?: string | null
          ean: string
          excel_row?: number | null
          id?: number
          import_id: string
          new_values?: Json | null
          old_values?: Json | null
          product_id?: number | null
          warnings?: NonNullable<Json>
        }
        Update: {
          action?: string
          created_at?: string
          dealer_price_decision?: string | null
          ean?: string
          excel_row?: number | null
          id?: number
          import_id?: string
          new_values?: Json | null
          old_values?: Json | null
          product_id?: number | null
          warnings?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "product_price_import_items_import_id_fkey"
            columns: ["import_id"]
            isOneToOne: false
            referencedRelation: "product_price_imports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_price_import_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_view"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_price_import_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_price_import_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_price_import_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_with_sofortrabatt"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_price_import_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_price_import_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_price_import_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_price_import_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_products_with_images"
            referencedColumns: ["product_id"]
          },
        ]
      }
      product_price_import_profiles: {
        Row: {
          active: boolean
          brand: string
          column_mapping: NonNullable<Json>
          created_at: string
          created_by: string | null
          currency: string
          description: string | null
          distributor_id: string
          header_row: number
          id: string
          import_options: NonNullable<Json>
          name: string
          pricing_rule: string
          sheet_name: string | null
          suisa_included: boolean | null
          updated_at: string
          vat_included: boolean | null
          vrg_included: boolean | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          brand?: string
          column_mapping?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          distributor_id: string
          header_row?: number
          id?: string
          import_options?: NonNullable<Json>
          name: string
          pricing_rule?: string
          sheet_name?: string | null
          suisa_included?: boolean | null
          updated_at?: string
          vat_included?: boolean | null
          vrg_included?: boolean | null
        }
        Update: {
          active?: boolean
          brand?: string
          column_mapping?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          distributor_id?: string
          header_row?: number
          id?: string
          import_options?: NonNullable<Json>
          name?: string
          pricing_rule?: string
          sheet_name?: string | null
          suisa_included?: boolean | null
          updated_at?: string
          vat_included?: boolean | null
          vrg_included?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "product_price_import_profiles_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "product_price_import_profiles_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "product_price_import_profiles_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "distributors"
            referencedColumns: ["id"]
          },
        ]
      }
      product_price_imports: {
        Row: {
          committed_at: string | null
          created_at: string
          created_by: string | null
          currency: string
          distributor_id: string
          file_name: string
          file_sha256: string | null
          id: string
          inserted_rows: number
          metadata: NonNullable<Json>
          request_id: string | null
          selected_rows: number
          sheet_name: string | null
          skipped_rows: number
          status: string
          total_rows: number
          updated_rows: number
          valid_from: string
        }
        ComputedFields: never
        Insert: {
          committed_at?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          distributor_id: string
          file_name: string
          file_sha256?: string | null
          id?: string
          inserted_rows?: number
          metadata?: NonNullable<Json>
          request_id?: string | null
          selected_rows?: number
          sheet_name?: string | null
          skipped_rows?: number
          status?: string
          total_rows?: number
          updated_rows?: number
          valid_from: string
        }
        Update: {
          committed_at?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          distributor_id?: string
          file_name?: string
          file_sha256?: string | null
          id?: string
          inserted_rows?: number
          metadata?: NonNullable<Json>
          request_id?: string | null
          selected_rows?: number
          sheet_name?: string | null
          skipped_rows?: number
          status?: string
          total_rows?: number
          updated_rows?: number
          valid_from?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_price_imports_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "product_price_imports_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "product_price_imports_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "distributors"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          active: boolean | null
          active_promotion: boolean | null
          active_sofortrabatt: boolean | null
          active_sofortrabatt_classic: boolean | null
          active_sofortrabatt_percent: boolean | null
          active_support: boolean | null
          basic_material: string | null
          brand: string | null
          category: string | null
          cfm: string | null
          ci_group: string | null
          comment: string | null
          contract_discount_percent: number | null
          created_at: string
          cust_mat: string | null
          customer_article_number: string | null
          dealer_invoice_price: number | null
          description: string | null
          distri: string | null
          ean: string
          extra_discount_percent: number | null
          features: Json | null
          gruppe: string | null
          image_url: string | null
          image_urls: Json | null
          long_description: string | null
          material: string | null
          min_order_quantity: number | null
          model: string | null
          normal_purchase_price: number | null
          origin: string | null
          ph2: string | null
          ph3: string | null
          ph4: string | null
          price_on_invoice: number | null
          product_description: string | null
          product_id: number
          product_image_url: string | null
          product_name: string
          promotion_amount: number | null
          promotion_conditions: string | null
          promotion_description: string | null
          promotion_end_date: string | null
          promotion_name: string | null
          promotion_start_date: string | null
          promotion_type: string | null
          retail_price: number | null
          sag_code: string | null
          sag_name: string | null
          sds_pds: string | null
          season: string | null
          short_description: string | null
          slsorg: string | null
          soa: string | null
          sofortrabatt_amount: number | null
          sofortrabatt_classic_end_date: string | null
          sofortrabatt_classic_registration_end_date: string | null
          sofortrabatt_classic_start_date: string | null
          sofortrabatt_double_amount: number | null
          sofortrabatt_end_date: string | null
          sofortrabatt_percent_end_date: string | null
          sofortrabatt_percent_start_date: string | null
          sofortrabatt_start_date: string | null
          sofortrabatt_triple_amount: number | null
          sony_article: string | null
          sony_url: string | null
          specs: Json | null
          suisa: number | null
          support_on_invoice: number | null
          tactical_support: number | null
          toppreise_allowed: boolean | null
          units_per_master_carton: number | null
          units_per_palette: number | null
          updated_at: string
          vrg: number | null
          wholesale_price: number | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          active_promotion?: boolean | null
          active_sofortrabatt?: boolean | null
          active_sofortrabatt_classic?: boolean | null
          active_sofortrabatt_percent?: boolean | null
          active_support?: boolean | null
          basic_material?: string | null
          brand?: string | null
          category?: string | null
          cfm?: string | null
          ci_group?: string | null
          comment?: string | null
          contract_discount_percent?: number | null
          created_at?: string
          cust_mat?: string | null
          customer_article_number?: string | null
          dealer_invoice_price?: number | null
          description?: string | null
          distri?: string | null
          ean: string
          extra_discount_percent?: number | null
          features?: Json | null
          gruppe?: string | null
          image_url?: string | null
          image_urls?: Json | null
          long_description?: string | null
          material?: string | null
          min_order_quantity?: number | null
          model?: string | null
          normal_purchase_price?: number | null
          origin?: string | null
          ph2?: string | null
          ph3?: string | null
          ph4?: string | null
          price_on_invoice?: number | null
          product_description?: string | null
          product_id?: number
          product_image_url?: string | null
          product_name: string
          promotion_amount?: number | null
          promotion_conditions?: string | null
          promotion_description?: string | null
          promotion_end_date?: string | null
          promotion_name?: string | null
          promotion_start_date?: string | null
          promotion_type?: string | null
          retail_price?: number | null
          sag_code?: string | null
          sag_name?: string | null
          sds_pds?: string | null
          season?: string | null
          short_description?: string | null
          slsorg?: string | null
          soa?: string | null
          sofortrabatt_amount?: number | null
          sofortrabatt_classic_end_date?: string | null
          sofortrabatt_classic_registration_end_date?: string | null
          sofortrabatt_classic_start_date?: string | null
          sofortrabatt_double_amount?: number | null
          sofortrabatt_end_date?: string | null
          sofortrabatt_percent_end_date?: string | null
          sofortrabatt_percent_start_date?: string | null
          sofortrabatt_start_date?: string | null
          sofortrabatt_triple_amount?: number | null
          sony_article?: string | null
          sony_url?: string | null
          specs?: Json | null
          suisa?: number | null
          support_on_invoice?: number | null
          tactical_support?: number | null
          toppreise_allowed?: boolean | null
          units_per_master_carton?: number | null
          units_per_palette?: number | null
          updated_at?: string
          vrg?: number | null
          wholesale_price?: number | null
        }
        Update: {
          active?: boolean | null
          active_promotion?: boolean | null
          active_sofortrabatt?: boolean | null
          active_sofortrabatt_classic?: boolean | null
          active_sofortrabatt_percent?: boolean | null
          active_support?: boolean | null
          basic_material?: string | null
          brand?: string | null
          category?: string | null
          cfm?: string | null
          ci_group?: string | null
          comment?: string | null
          contract_discount_percent?: number | null
          created_at?: string
          cust_mat?: string | null
          customer_article_number?: string | null
          dealer_invoice_price?: number | null
          description?: string | null
          distri?: string | null
          ean?: string
          extra_discount_percent?: number | null
          features?: Json | null
          gruppe?: string | null
          image_url?: string | null
          image_urls?: Json | null
          long_description?: string | null
          material?: string | null
          min_order_quantity?: number | null
          model?: string | null
          normal_purchase_price?: number | null
          origin?: string | null
          ph2?: string | null
          ph3?: string | null
          ph4?: string | null
          price_on_invoice?: number | null
          product_description?: string | null
          product_id?: number
          product_image_url?: string | null
          product_name?: string
          promotion_amount?: number | null
          promotion_conditions?: string | null
          promotion_description?: string | null
          promotion_end_date?: string | null
          promotion_name?: string | null
          promotion_start_date?: string | null
          promotion_type?: string | null
          retail_price?: number | null
          sag_code?: string | null
          sag_name?: string | null
          sds_pds?: string | null
          season?: string | null
          short_description?: string | null
          slsorg?: string | null
          soa?: string | null
          sofortrabatt_amount?: number | null
          sofortrabatt_classic_end_date?: string | null
          sofortrabatt_classic_registration_end_date?: string | null
          sofortrabatt_classic_start_date?: string | null
          sofortrabatt_double_amount?: number | null
          sofortrabatt_end_date?: string | null
          sofortrabatt_percent_end_date?: string | null
          sofortrabatt_percent_start_date?: string | null
          sofortrabatt_start_date?: string | null
          sofortrabatt_triple_amount?: number | null
          sony_article?: string | null
          sony_url?: string | null
          specs?: Json | null
          suisa?: number | null
          support_on_invoice?: number | null
          tactical_support?: number | null
          toppreise_allowed?: boolean | null
          units_per_master_carton?: number | null
          units_per_palette?: number | null
          updated_at?: string
          vrg?: number | null
          wholesale_price?: number | null
        }
        Relationships: []
      }
      products_import: {
        Row: {
          category: string | null
          comment: string | null
          contract_discount_percent: string | null
          created_at: string | null
          customer_article_number: string | null
          dealer_invoice_price: string | null
          description: string | null
          ean: string | null
          extra_discount_percent: string | null
          min_order_quantity: string | null
          model: string | null
          name: string | null
          normal_purchase_price: string | null
          origin: string | null
          price_on_invoice: string | null
          retail_price: string | null
          sds_pds: string | null
          soa: string | null
          sony_article: string | null
          suisa: string | null
          support_on_invoice: string | null
          tactical_support: string | null
          units_per_master_carton: string | null
          units_per_palette: string | null
          updated_at: string | null
          vrg: string | null
          wholesale_price: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          comment?: string | null
          contract_discount_percent?: string | null
          created_at?: string | null
          customer_article_number?: string | null
          dealer_invoice_price?: string | null
          description?: string | null
          ean?: string | null
          extra_discount_percent?: string | null
          min_order_quantity?: string | null
          model?: string | null
          name?: string | null
          normal_purchase_price?: string | null
          origin?: string | null
          price_on_invoice?: string | null
          retail_price?: string | null
          sds_pds?: string | null
          soa?: string | null
          sony_article?: string | null
          suisa?: string | null
          support_on_invoice?: string | null
          tactical_support?: string | null
          units_per_master_carton?: string | null
          units_per_palette?: string | null
          updated_at?: string | null
          vrg?: string | null
          wholesale_price?: string | null
        }
        Update: {
          category?: string | null
          comment?: string | null
          contract_discount_percent?: string | null
          created_at?: string | null
          customer_article_number?: string | null
          dealer_invoice_price?: string | null
          description?: string | null
          ean?: string | null
          extra_discount_percent?: string | null
          min_order_quantity?: string | null
          model?: string | null
          name?: string | null
          normal_purchase_price?: string | null
          origin?: string | null
          price_on_invoice?: string | null
          retail_price?: string | null
          sds_pds?: string | null
          soa?: string | null
          sony_article?: string | null
          suisa?: string | null
          support_on_invoice?: string | null
          tactical_support?: string | null
          units_per_master_carton?: string | null
          units_per_palette?: string | null
          updated_at?: string | null
          vrg?: string | null
          wholesale_price?: string | null
        }
        Relationships: []
      }
      products_import2: {
        Row: {
          "Basic Material": string | null
          CFM: string | null
          "CI Group": string | null
          "Cust. mat.": string | null
          Distri: string | null
          EAN: number | null
          Material: string | null
          PH2: string | null
          PH3: string | null
          PH4: string | null
          "SAG Code": string | null
          "SAG Name": string | null
          Season: number | null
          SlsOrg: string | null
        }
        ComputedFields: never
        Insert: {
          "Basic Material"?: string | null
          CFM?: string | null
          "CI Group"?: string | null
          "Cust. mat."?: string | null
          Distri?: string | null
          EAN?: number | null
          Material?: string | null
          PH2?: string | null
          PH3?: string | null
          PH4?: string | null
          "SAG Code"?: string | null
          "SAG Name"?: string | null
          Season?: number | null
          SlsOrg?: string | null
        }
        Update: {
          "Basic Material"?: string | null
          CFM?: string | null
          "CI Group"?: string | null
          "Cust. mat."?: string | null
          Distri?: string | null
          EAN?: number | null
          Material?: string | null
          PH2?: string | null
          PH3?: string | null
          PH4?: string | null
          "SAG Code"?: string | null
          "SAG Name"?: string | null
          Season?: number | null
          SlsOrg?: string | null
        }
        Relationships: []
      }
      products_master_import: {
        Row: {
          basic_material: string | null
          category: string | null
          cfm: string | null
          ci_group: string | null
          created_at: string | null
          cust_mat: string | null
          description: string | null
          distri: string | null
          ean: string | null
          material: string | null
          min_order_quantity: number | null
          model: string | null
          origin: string | null
          ph2: string | null
          ph3: string | null
          ph4: string | null
          sag_code: string | null
          sag_name: string | null
          season: string | null
          slsorg: string | null
          sony_article: string | null
          units_per_master_carton: number | null
          units_per_palette: number | null
          vrg: number | null
        }
        ComputedFields: never
        Insert: {
          basic_material?: string | null
          category?: string | null
          cfm?: string | null
          ci_group?: string | null
          created_at?: string | null
          cust_mat?: string | null
          description?: string | null
          distri?: string | null
          ean?: string | null
          material?: string | null
          min_order_quantity?: number | null
          model?: string | null
          origin?: string | null
          ph2?: string | null
          ph3?: string | null
          ph4?: string | null
          sag_code?: string | null
          sag_name?: string | null
          season?: string | null
          slsorg?: string | null
          sony_article?: string | null
          units_per_master_carton?: number | null
          units_per_palette?: number | null
          vrg?: number | null
        }
        Update: {
          basic_material?: string | null
          category?: string | null
          cfm?: string | null
          ci_group?: string | null
          created_at?: string | null
          cust_mat?: string | null
          description?: string | null
          distri?: string | null
          ean?: string | null
          material?: string | null
          min_order_quantity?: number | null
          model?: string | null
          origin?: string | null
          ph2?: string | null
          ph3?: string | null
          ph4?: string | null
          sag_code?: string | null
          sag_name?: string | null
          season?: string | null
          slsorg?: string | null
          sony_article?: string | null
          units_per_master_carton?: number | null
          units_per_palette?: number | null
          vrg?: number | null
        }
        Relationships: []
      }
      project_files: {
        Row: {
          bucket: string | null
          dealer_id: number | null
          file_name: string | null
          file_size: number | null
          id: string
          login_nr: string | null
          mime_type: string | null
          path: string | null
          project_id: string
          uploaded_at: string | null
        }
        ComputedFields: never
        Insert: {
          bucket?: string | null
          dealer_id?: number | null
          file_name?: string | null
          file_size?: number | null
          id?: string
          login_nr?: string | null
          mime_type?: string | null
          path?: string | null
          project_id: string
          uploaded_at?: string | null
        }
        Update: {
          bucket?: string | null
          dealer_id?: number | null
          file_name?: string | null
          file_size?: number | null
          id?: string
          login_nr?: string | null
          mime_type?: string | null
          path?: string | null
          project_id?: string
          uploaded_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_files_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "project_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_files_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "view_project_overview"
            referencedColumns: ["project_id"]
          },
        ]
      }
      project_logs: {
        Row: {
          action: string | null
          created_at: string | null
          dealer_id: number | null
          id: string
          payload: Json | null
          project_id: string | null
        }
        ComputedFields: never
        Insert: {
          action?: string | null
          created_at?: string | null
          dealer_id?: number | null
          id?: string
          payload?: Json | null
          project_id?: string | null
        }
        Update: {
          action?: string | null
          created_at?: string | null
          dealer_id?: number | null
          id?: string
          payload?: Json | null
          project_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_logs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "project_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_logs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "view_project_overview"
            referencedColumns: ["project_id"]
          },
        ]
      }
      project_requests: {
        Row: {
          comment: string | null
          created_at: string | null
          customer: string | null
          dealer_id: number
          end_date: string | null
          id: string
          location: string | null
          login_nr: string | null
          project_date: string | null
          project_file_url: string | null
          project_name: string | null
          project_type: string | null
          start_date: string | null
          store_name: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string | null
          customer?: string | null
          dealer_id: number
          end_date?: string | null
          id?: string
          location?: string | null
          login_nr?: string | null
          project_date?: string | null
          project_file_url?: string | null
          project_name?: string | null
          project_type?: string | null
          start_date?: string | null
          store_name?: string | null
          updated_at?: string | null
        }
        Update: {
          comment?: string | null
          created_at?: string | null
          customer?: string | null
          dealer_id?: number
          end_date?: string | null
          id?: string
          location?: string | null
          login_nr?: string | null
          project_date?: string | null
          project_file_url?: string | null
          project_name?: string | null
          project_type?: string | null
          start_date?: string | null
          store_name?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      promotion_claims: {
        Row: {
          beleg_url: string | null
          claim_id: number
          comment: string | null
          created_at: string | null
          dealer_id: number | null
          document_path: string | null
          document_uploaded_at: string | null
          product_id: number | null
          product_name: string | null
          promotion_name: string | null
          promotion_typ: string
          rabatt_betrag: number | null
          status: string | null
          submission_date: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          beleg_url?: string | null
          claim_id?: number
          comment?: string | null
          created_at?: string | null
          dealer_id?: number | null
          document_path?: string | null
          document_uploaded_at?: string | null
          product_id?: number | null
          product_name?: string | null
          promotion_name?: string | null
          promotion_typ: string
          rabatt_betrag?: number | null
          status?: string | null
          submission_date?: string | null
          updated_at?: string | null
        }
        Update: {
          beleg_url?: string | null
          claim_id?: number
          comment?: string | null
          created_at?: string | null
          dealer_id?: number | null
          document_path?: string | null
          document_uploaded_at?: string | null
          product_id?: number | null
          product_name?: string | null
          promotion_name?: string | null
          promotion_typ?: string
          rabatt_betrag?: number | null
          status?: string | null
          submission_date?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_promotion_claims_product"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_view"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "fk_promotion_claims_product"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "fk_promotion_claims_product"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "fk_promotion_claims_product"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_with_sofortrabatt"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "fk_promotion_claims_product"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "fk_promotion_claims_product"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "fk_promotion_claims_product"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "fk_promotion_claims_product"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_products_with_images"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "promotion_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "promotion_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "promotion_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "promotion_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "promotion_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "promotion_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      promotion_offers: {
        Row: {
          active: boolean | null
          created_at: string | null
          description: string | null
          discount_amount: number
          id: number
          image_url: string | null
          level: number
          product_id: number | null
          promotion_price: number | null
          title: string | null
          updated_at: string | null
          valid_from: string | null
          valid_to: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          created_at?: string | null
          description?: string | null
          discount_amount: number
          id?: number
          image_url?: string | null
          level: number
          product_id?: number | null
          promotion_price?: number | null
          title?: string | null
          updated_at?: string | null
          valid_from?: string | null
          valid_to?: string | null
        }
        Update: {
          active?: boolean | null
          created_at?: string | null
          description?: string | null
          discount_amount?: number
          id?: number
          image_url?: string | null
          level?: number
          product_id?: number | null
          promotion_price?: number | null
          title?: string | null
          updated_at?: string | null
          valid_from?: string | null
          valid_to?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "monthly_offers_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_view"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "monthly_offers_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "monthly_offers_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "monthly_offers_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_with_sofortrabatt"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "monthly_offers_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "monthly_offers_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "monthly_offers_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "monthly_offers_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_products_with_images"
            referencedColumns: ["product_id"]
          },
        ]
      }
      reference_prices: {
        Row: {
          created_at: string | null
          ean: string
          price_chf: number
          ref_id: number
          source: string | null
          updated_at: string | null
          valid_from: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          ean: string
          price_chf: number
          ref_id?: number
          source?: string | null
          updated_at?: string | null
          valid_from?: string | null
        }
        Update: {
          created_at?: string | null
          ean?: string
          price_chf?: number
          ref_id?: number
          source?: string | null
          updated_at?: string | null
          valid_from?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reference_prices_ean_fkey"
            columns: ["ean"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["ean"]
          },
          {
            foreignKeyName: "reference_prices_ean_fkey"
            columns: ["ean"]
            isOneToOne: false
            referencedRelation: "product_view"
            referencedColumns: ["ean"]
          },
          {
            foreignKeyName: "reference_prices_ean_fkey"
            columns: ["ean"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["ean"]
          },
          {
            foreignKeyName: "reference_prices_ean_fkey"
            columns: ["ean"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["ean"]
          },
          {
            foreignKeyName: "reference_prices_ean_fkey"
            columns: ["ean"]
            isOneToOne: false
            referencedRelation: "products_with_sofortrabatt"
            referencedColumns: ["ean"]
          },
          {
            foreignKeyName: "reference_prices_ean_fkey"
            columns: ["ean"]
            isOneToOne: false
            referencedRelation: "promotion_claims_view"
            referencedColumns: ["ean"]
          },
          {
            foreignKeyName: "reference_prices_ean_fkey"
            columns: ["ean"]
            isOneToOne: false
            referencedRelation: "v_campaign_products"
            referencedColumns: ["ean"]
          },
          {
            foreignKeyName: "reference_prices_ean_fkey"
            columns: ["ean"]
            isOneToOne: false
            referencedRelation: "v_dealer_campaign_price_list"
            referencedColumns: ["ean"]
          },
          {
            foreignKeyName: "reference_prices_ean_fkey"
            columns: ["ean"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["ean"]
          },
          {
            foreignKeyName: "reference_prices_ean_fkey"
            columns: ["ean"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["ean"]
          },
          {
            foreignKeyName: "reference_prices_ean_fkey"
            columns: ["ean"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["ean"]
          },
          {
            foreignKeyName: "reference_prices_ean_fkey"
            columns: ["ean"]
            isOneToOne: false
            referencedRelation: "v_products_with_images"
            referencedColumns: ["ean"]
          },
        ]
      }
      sofortrabatt_claims: {
        Row: {
          admin_note: string | null
          claim_id: number
          comment: string | null
          created_at: string | null
          credit_note_number: string | null
          dealer_id: number | null
          invoice_file_url: string | null
          products: Json | null
          promotion_code: string | null
          promotion_id: number | null
          promotion_name: string | null
          rabatt_betrag: number | null
          rabatt_level: number | null
          smart_nr: string | null
          soundbar_serial_number: string | null
          status: string | null
          submission_date: string | null
          subwoofer_serial_number: string | null
          tv_serial_number: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          claim_id?: number
          comment?: string | null
          created_at?: string | null
          credit_note_number?: string | null
          dealer_id?: number | null
          invoice_file_url?: string | null
          products?: Json | null
          promotion_code?: string | null
          promotion_id?: number | null
          promotion_name?: string | null
          rabatt_betrag?: number | null
          rabatt_level?: number | null
          smart_nr?: string | null
          soundbar_serial_number?: string | null
          status?: string | null
          submission_date?: string | null
          subwoofer_serial_number?: string | null
          tv_serial_number?: string | null
          updated_at?: string | null
        }
        Update: {
          admin_note?: string | null
          claim_id?: number
          comment?: string | null
          created_at?: string | null
          credit_note_number?: string | null
          dealer_id?: number | null
          invoice_file_url?: string | null
          products?: Json | null
          promotion_code?: string | null
          promotion_id?: number | null
          promotion_name?: string | null
          rabatt_betrag?: number | null
          rabatt_level?: number | null
          smart_nr?: string | null
          soundbar_serial_number?: string | null
          status?: string | null
          submission_date?: string | null
          subwoofer_serial_number?: string | null
          tv_serial_number?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sofortrabatt_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "sofortrabatt_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "sofortrabatt_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "sofortrabatt_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "sofortrabatt_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "sofortrabatt_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "sofortrabatt_claims_promotion_id_fkey"
            columns: ["promotion_id"]
            isOneToOne: false
            referencedRelation: "promotion_offers"
            referencedColumns: ["id"]
          },
        ]
      }
      sofortrabatt_promotion_products: {
        Row: {
          active: boolean
          created_at: string
          double_amount: number | null
          id: number
          product_id: number
          promotion_id: number
          single_amount: number | null
          triple_amount: number | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          double_amount?: number | null
          id?: number
          product_id: number
          promotion_id: number
          single_amount?: number | null
          triple_amount?: number | null
        }
        Update: {
          active?: boolean
          created_at?: string
          double_amount?: number | null
          id?: number
          product_id?: number
          promotion_id?: number
          single_amount?: number | null
          triple_amount?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "sofortrabatt_promotion_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_view"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "sofortrabatt_promotion_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "sofortrabatt_promotion_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "sofortrabatt_promotion_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_with_sofortrabatt"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "sofortrabatt_promotion_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "sofortrabatt_promotion_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "sofortrabatt_promotion_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "sofortrabatt_promotion_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_products_with_images"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "sofortrabatt_promotion_products_promotion_id_fkey"
            columns: ["promotion_id"]
            isOneToOne: false
            referencedRelation: "sofortrabatt_promotions"
            referencedColumns: ["id"]
          },
        ]
      }
      sofortrabatt_promotions: {
        Row: {
          accessory_discount_percent: number | null
          active: boolean
          code: string
          created_at: string
          description: string | null
          description_de: string | null
          description_en: string | null
          description_fr: string | null
          description_it: string | null
          description_rm: string | null
          id: number
          min_tv_inches: number | null
          name: string
          name_de: string | null
          name_en: string | null
          name_fr: string | null
          name_it: string | null
          name_rm: string | null
          premium_service: boolean
          priority: number
          promo_type: string
          registration_end_date: string | null
          registration_start_date: string | null
          sales_end_date: string
          sales_start_date: string
          soundbar_discount_percent: number | null
          soundbar_required: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accessory_discount_percent?: number | null
          active?: boolean
          code: string
          created_at?: string
          description?: string | null
          description_de?: string | null
          description_en?: string | null
          description_fr?: string | null
          description_it?: string | null
          description_rm?: string | null
          id?: number
          min_tv_inches?: number | null
          name: string
          name_de?: string | null
          name_en?: string | null
          name_fr?: string | null
          name_it?: string | null
          name_rm?: string | null
          premium_service?: boolean
          priority?: number
          promo_type: string
          registration_end_date?: string | null
          registration_start_date?: string | null
          sales_end_date: string
          sales_start_date: string
          soundbar_discount_percent?: number | null
          soundbar_required?: boolean
          updated_at?: string
        }
        Update: {
          accessory_discount_percent?: number | null
          active?: boolean
          code?: string
          created_at?: string
          description?: string | null
          description_de?: string | null
          description_en?: string | null
          description_fr?: string | null
          description_it?: string | null
          description_rm?: string | null
          id?: number
          min_tv_inches?: number | null
          name?: string
          name_de?: string | null
          name_en?: string | null
          name_fr?: string | null
          name_it?: string | null
          name_rm?: string | null
          premium_service?: boolean
          priority?: number
          promo_type?: string
          registration_end_date?: string | null
          registration_start_date?: string | null
          sales_end_date?: string
          sales_start_date?: string
          soundbar_discount_percent?: number | null
          soundbar_required?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      sony_product_data: {
        Row: {
          created_at: string | null
          description: string | null
          ean: string | null
          features: Json | null
          image_url: string | null
          name: string | null
          sku: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          ean?: string | null
          features?: Json | null
          image_url?: string | null
          name?: string | null
          sku: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          ean?: string | null
          features?: Json | null
          image_url?: string | null
          name?: string | null
          sku?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      standard_product_group_price_imports: {
        Row: {
          created_at: string
          created_by: string | null
          dry_run: boolean
          error_rows: number
          file_name: string | null
          id: number
          inserted_rows: number
          matched_rows: number
          note: string | null
          pricing_group_id: number
          status: string
          total_rows: number
          updated_rows: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          dry_run?: boolean
          error_rows?: number
          file_name?: string | null
          id?: number
          inserted_rows?: number
          matched_rows?: number
          note?: string | null
          pricing_group_id: number
          status?: string
          total_rows?: number
          updated_rows?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          dry_run?: boolean
          error_rows?: number
          file_name?: string | null
          id?: number
          inserted_rows?: number
          matched_rows?: number
          note?: string | null
          pricing_group_id?: number
          status?: string
          total_rows?: number
          updated_rows?: number
        }
        Relationships: [
          {
            foreignKeyName: "standard_product_group_price_imports_pricing_group_id_fkey"
            columns: ["pricing_group_id"]
            isOneToOne: false
            referencedRelation: "dealer_pricing_groups"
            referencedColumns: ["pricing_group_id"]
          },
        ]
      }
      standard_product_group_prices: {
        Row: {
          active: boolean
          created_at: string
          dealer_invoice_price: number | null
          display_discount_percent: number | null
          display_price_netto: number | null
          everyday_upe: number | null
          id: number
          max_display_qty_per_dealer: number | null
          note: string | null
          price_on_invoice: number | null
          pricing_group_id: number
          product_id: number
          promo_upe: number | null
          toppreise_allowed: boolean | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          dealer_invoice_price?: number | null
          display_discount_percent?: number | null
          display_price_netto?: number | null
          everyday_upe?: number | null
          id?: number
          max_display_qty_per_dealer?: number | null
          note?: string | null
          price_on_invoice?: number | null
          pricing_group_id: number
          product_id: number
          promo_upe?: number | null
          toppreise_allowed?: boolean | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          dealer_invoice_price?: number | null
          display_discount_percent?: number | null
          display_price_netto?: number | null
          everyday_upe?: number | null
          id?: number
          max_display_qty_per_dealer?: number | null
          note?: string | null
          price_on_invoice?: number | null
          pricing_group_id?: number
          product_id?: number
          promo_upe?: number | null
          toppreise_allowed?: boolean | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "standard_product_group_prices_pricing_group_id_fkey"
            columns: ["pricing_group_id"]
            isOneToOne: false
            referencedRelation: "dealer_pricing_groups"
            referencedColumns: ["pricing_group_id"]
          },
          {
            foreignKeyName: "standard_product_group_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_view"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "standard_product_group_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "standard_product_group_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "standard_product_group_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_with_sofortrabatt"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "standard_product_group_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "standard_product_group_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "standard_product_group_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "standard_product_group_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_products_with_images"
            referencedColumns: ["product_id"]
          },
        ]
      }
      submission_files: {
        Row: {
          bucket: string
          created_at: string
          file_name: string
          file_path: string
          id: number
          submission_id: number
        }
        ComputedFields: never
        Insert: {
          bucket?: string
          created_at?: string
          file_name: string
          file_path: string
          id?: never
          submission_id: number
        }
        Update: {
          bucket?: string
          created_at?: string
          file_name?: string
          file_path?: string
          id?: never
          submission_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "submission_files_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "admin_dashboard"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_files_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["origin_project_submission_id"]
          },
          {
            foreignKeyName: "submission_files_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_files_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_files_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_ext"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_files_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_files_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "projekt_claims_view"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_files_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "submissions"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_files_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_sellin_product_dealer_detail"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_files_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_submission_history"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_files_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_submission_history_nextjs"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_files_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "view_project_overview"
            referencedColumns: ["submission_id"]
          },
        ]
      }
      submission_items: {
        Row: {
          bonus_relevant: boolean
          calc_price_on_invoice: number | null
          campaign_id: number | null
          cancellation_reason: string | null
          cancelled_at: string | null
          cancelled_by: string | null
          cancelled_by_email: string | null
          comment: string | null
          created_at: string | null
          datum: string | null
          display_price_netto: number | null
          distributor_id: string | null
          ean: string | null
          expected_bestprice_allowed: boolean | null
          expected_price_source: string | null
          expected_pricing_group_code: string | null
          expected_unit_price: number | null
          has_group_price: boolean | null
          invest: number | null
          is_display_item: boolean
          item_id: number
          item_status: string
          lowest_price_brutto: number | null
          lowest_price_netto: number | null
          lowest_price_source: string | null
          lowest_price_source_custom: string | null
          marge_alt: number | null
          marge_neu: number | null
          margin_street: number | null
          menge: number | null
          messe_price_netto: number | null
          mwst_rate: number | null
          netto_retail: number | null
          preis: number | null
          price_approval_note: string | null
          price_check_status: string
          price_checked_at: string | null
          price_manually_approved_at: string | null
          price_manually_approved_by: string | null
          pricing_group_code: string | null
          pricing_group_name: string | null
          pricing_mode: string
          pricing_snapshot: Json | null
          product_id: number | null
          product_name: string | null
          project_id: string | null
          serial: string | null
          sony_article: string | null
          source: string | null
          stock_date: string | null
          stock_quantity: number | null
          submission_id: number
          toppreise_allowed: boolean | null
          updated_at: string | null
          upe_brutto: number | null
          upe_netto_excl_vrg: number | null
          vrg_amount: number | null
        }
        ComputedFields: never
        Insert: {
          bonus_relevant?: boolean
          calc_price_on_invoice?: number | null
          campaign_id?: number | null
          cancellation_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          cancelled_by_email?: string | null
          comment?: string | null
          created_at?: string | null
          datum?: string | null
          display_price_netto?: number | null
          distributor_id?: string | null
          ean?: string | null
          expected_bestprice_allowed?: boolean | null
          expected_price_source?: string | null
          expected_pricing_group_code?: string | null
          expected_unit_price?: number | null
          has_group_price?: boolean | null
          invest?: number | null
          is_display_item?: boolean
          item_id?: number
          item_status?: string
          lowest_price_brutto?: number | null
          lowest_price_netto?: number | null
          lowest_price_source?: string | null
          lowest_price_source_custom?: string | null
          marge_alt?: number | null
          marge_neu?: number | null
          margin_street?: number | null
          menge?: number | null
          messe_price_netto?: number | null
          mwst_rate?: number | null
          netto_retail?: number | null
          preis?: number | null
          price_approval_note?: string | null
          price_check_status?: string
          price_checked_at?: string | null
          price_manually_approved_at?: string | null
          price_manually_approved_by?: string | null
          pricing_group_code?: string | null
          pricing_group_name?: string | null
          pricing_mode?: string
          pricing_snapshot?: Json | null
          product_id?: number | null
          product_name?: string | null
          project_id?: string | null
          serial?: string | null
          sony_article?: string | null
          source?: string | null
          stock_date?: string | null
          stock_quantity?: number | null
          submission_id: number
          toppreise_allowed?: boolean | null
          updated_at?: string | null
          upe_brutto?: number | null
          upe_netto_excl_vrg?: number | null
          vrg_amount?: number | null
        }
        Update: {
          bonus_relevant?: boolean
          calc_price_on_invoice?: number | null
          campaign_id?: number | null
          cancellation_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          cancelled_by_email?: string | null
          comment?: string | null
          created_at?: string | null
          datum?: string | null
          display_price_netto?: number | null
          distributor_id?: string | null
          ean?: string | null
          expected_bestprice_allowed?: boolean | null
          expected_price_source?: string | null
          expected_pricing_group_code?: string | null
          expected_unit_price?: number | null
          has_group_price?: boolean | null
          invest?: number | null
          is_display_item?: boolean
          item_id?: number
          item_status?: string
          lowest_price_brutto?: number | null
          lowest_price_netto?: number | null
          lowest_price_source?: string | null
          lowest_price_source_custom?: string | null
          marge_alt?: number | null
          marge_neu?: number | null
          margin_street?: number | null
          menge?: number | null
          messe_price_netto?: number | null
          mwst_rate?: number | null
          netto_retail?: number | null
          preis?: number | null
          price_approval_note?: string | null
          price_check_status?: string
          price_checked_at?: string | null
          price_manually_approved_at?: string | null
          price_manually_approved_by?: string | null
          pricing_group_code?: string | null
          pricing_group_name?: string | null
          pricing_mode?: string
          pricing_snapshot?: Json | null
          product_id?: number | null
          product_name?: string | null
          project_id?: string | null
          serial?: string | null
          sony_article?: string | null
          source?: string | null
          stock_date?: string | null
          stock_quantity?: number | null
          submission_id?: number
          toppreise_allowed?: boolean | null
          updated_at?: string | null
          upe_brutto?: number | null
          upe_netto_excl_vrg?: number | null
          vrg_amount?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "submission_items_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["campaign_id"]
          },
          {
            foreignKeyName: "submission_items_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "submission_items_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "submission_items_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "distributors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_view"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_with_sofortrabatt"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_products_with_images"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "project_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "submission_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "view_project_overview"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "admin_dashboard"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["origin_project_submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_ext"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "projekt_claims_view"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "submissions"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_sellin_product_dealer_detail"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_submission_history"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_submission_history_nextjs"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "view_project_overview"
            referencedColumns: ["submission_id"]
          },
        ]
      }
      submission_logs: {
        Row: {
          action: string
          changed: boolean
          counter_amount: number | null
          created_at: string
          created_by: string | null
          dealer_id: number | null
          id: number
          new_status: string | null
          note: string | null
          old_status: string | null
          submission_id: number
          typ: string
        }
        ComputedFields: never
        Insert: {
          action: string
          changed?: boolean
          counter_amount?: number | null
          created_at?: string
          created_by?: string | null
          dealer_id?: number | null
          id?: never
          new_status?: string | null
          note?: string | null
          old_status?: string | null
          submission_id: number
          typ: string
        }
        Update: {
          action?: string
          changed?: boolean
          counter_amount?: number | null
          created_at?: string
          created_by?: string | null
          dealer_id?: number | null
          id?: never
          new_status?: string | null
          note?: string | null
          old_status?: string | null
          submission_id?: number
          typ?: string
        }
        Relationships: [
          {
            foreignKeyName: "submission_logs_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submission_logs_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submission_logs_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submission_logs_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submission_logs_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submission_logs_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submission_logs_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "admin_dashboard"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_logs_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["origin_project_submission_id"]
          },
          {
            foreignKeyName: "submission_logs_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_logs_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_logs_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_ext"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_logs_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_logs_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "projekt_claims_view"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_logs_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "submissions"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_logs_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_sellin_product_dealer_detail"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_logs_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_submission_history"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_logs_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_submission_history_nextjs"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_logs_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "view_project_overview"
            referencedColumns: ["submission_id"]
          },
        ]
      }
      submissions: {
        Row: {
          bestellweg: string | null
          bonus_snapshot: Json | null
          calendar_week: number | null
          campaign_id: number | null
          campaign_name_snapshot: string | null
          created_at: string
          created_by_admin_user_id: string | null
          custom_distributor: string | null
          customer_contact: string | null
          customer_name: string | null
          customer_number: string | null
          customer_phone: string | null
          datum: string
          dealer_id: number | null
          dealer_reference: string | null
          delivery_city: string | null
          delivery_country: string | null
          delivery_email: string | null
          delivery_name: string | null
          delivery_phone: string | null
          delivery_street: string | null
          delivery_zip: string | null
          display_order: boolean
          distributor: string | null
          is_admin_order: boolean
          kommentar: string | null
          kw: number | null
          order_comment: string | null
          order_mode: string
          order_number: string | null
          project_file_path: string | null
          project_id: string | null
          requested_delivery: string | null
          requested_delivery_date: string | null
          sony_share: number | null
          sony_share_qty: number | null
          sony_share_revenue: number | null
          source: string | null
          status: string | null
          stock_total: number | null
          submission_id: number
          target_bonus_level_snapshot: number | null
          target_reached_snapshot: number | null
          target_value_snapshot: number | null
          typ: Database["public"]["Enums"]["submission_type"]
          updated_at: string | null
          week_end: string | null
          week_start: string | null
        }
        ComputedFields: never
        Insert: {
          bestellweg?: string | null
          bonus_snapshot?: Json | null
          calendar_week?: number | null
          campaign_id?: number | null
          campaign_name_snapshot?: string | null
          created_at?: string
          created_by_admin_user_id?: string | null
          custom_distributor?: string | null
          customer_contact?: string | null
          customer_name?: string | null
          customer_number?: string | null
          customer_phone?: string | null
          datum?: string
          dealer_id?: number | null
          dealer_reference?: string | null
          delivery_city?: string | null
          delivery_country?: string | null
          delivery_email?: string | null
          delivery_name?: string | null
          delivery_phone?: string | null
          delivery_street?: string | null
          delivery_zip?: string | null
          display_order?: boolean
          distributor?: string | null
          is_admin_order?: boolean
          kommentar?: string | null
          kw?: number | null
          order_comment?: string | null
          order_mode?: string
          order_number?: string | null
          project_file_path?: string | null
          project_id?: string | null
          requested_delivery?: string | null
          requested_delivery_date?: string | null
          sony_share?: number | null
          sony_share_qty?: number | null
          sony_share_revenue?: number | null
          source?: string | null
          status?: string | null
          stock_total?: number | null
          submission_id?: number
          target_bonus_level_snapshot?: number | null
          target_reached_snapshot?: number | null
          target_value_snapshot?: number | null
          typ: Database["public"]["Enums"]["submission_type"]
          updated_at?: string | null
          week_end?: string | null
          week_start?: string | null
        }
        Update: {
          bestellweg?: string | null
          bonus_snapshot?: Json | null
          calendar_week?: number | null
          campaign_id?: number | null
          campaign_name_snapshot?: string | null
          created_at?: string
          created_by_admin_user_id?: string | null
          custom_distributor?: string | null
          customer_contact?: string | null
          customer_name?: string | null
          customer_number?: string | null
          customer_phone?: string | null
          datum?: string
          dealer_id?: number | null
          dealer_reference?: string | null
          delivery_city?: string | null
          delivery_country?: string | null
          delivery_email?: string | null
          delivery_name?: string | null
          delivery_phone?: string | null
          delivery_street?: string | null
          delivery_zip?: string | null
          display_order?: boolean
          distributor?: string | null
          is_admin_order?: boolean
          kommentar?: string | null
          kw?: number | null
          order_comment?: string | null
          order_mode?: string
          order_number?: string | null
          project_file_path?: string | null
          project_id?: string | null
          requested_delivery?: string | null
          requested_delivery_date?: string | null
          sony_share?: number | null
          sony_share_qty?: number | null
          sony_share_revenue?: number | null
          source?: string | null
          status?: string | null
          stock_total?: number | null
          submission_id?: number
          target_bonus_level_snapshot?: number | null
          target_reached_snapshot?: number | null
          target_value_snapshot?: number | null
          typ?: Database["public"]["Enums"]["submission_type"]
          updated_at?: string | null
          week_end?: string | null
          week_start?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "submissions_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["campaign_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_distributor_fkey"
            columns: ["distributor"]
            isOneToOne: false
            referencedRelation: "admin_dashboard"
            referencedColumns: ["distributor_code"]
          },
          {
            foreignKeyName: "submissions_distributor_fkey"
            columns: ["distributor"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["distributor_code"]
          },
          {
            foreignKeyName: "submissions_distributor_fkey"
            columns: ["distributor"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["distributor_code"]
          },
          {
            foreignKeyName: "submissions_distributor_fkey"
            columns: ["distributor"]
            isOneToOne: false
            referencedRelation: "distributors"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "submissions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "project_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "submissions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "view_project_overview"
            referencedColumns: ["project_id"]
          },
        ]
      }
      support_claims: {
        Row: {
          claim_id: number
          comment: string | null
          created_at: string | null
          dealer_id: number | null
          invoice_file_url: string | null
          produkte: NonNullable<Json>
          status: string | null
          submission_date: string | null
          support_typ: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          claim_id?: number
          comment?: string | null
          created_at?: string | null
          dealer_id?: number | null
          invoice_file_url?: string | null
          produkte: NonNullable<Json>
          status?: string | null
          submission_date?: string | null
          support_typ: string
          updated_at?: string | null
        }
        Update: {
          claim_id?: number
          comment?: string | null
          created_at?: string | null
          dealer_id?: number | null
          invoice_file_url?: string | null
          produkte?: NonNullable<Json>
          status?: string | null
          submission_date?: string | null
          support_typ?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "support_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "support_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "support_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "support_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "support_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "support_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      support_details: {
        Row: {
          admin_note: string | null
          betrag: number | null
          created_at: string | null
          gutschrift_nr: string | null
          smart_nr: string | null
          submission_id: number
          support_id: number
          support_typ: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          betrag?: number | null
          created_at?: string | null
          gutschrift_nr?: string | null
          smart_nr?: string | null
          submission_id: number
          support_id?: number
          support_typ?: string | null
          updated_at?: string | null
        }
        Update: {
          admin_note?: string | null
          betrag?: number | null
          created_at?: string | null
          gutschrift_nr?: string | null
          smart_nr?: string | null
          submission_id?: number
          support_id?: number
          support_typ?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "support_details_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "admin_dashboard"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "support_details_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["origin_project_submission_id"]
          },
          {
            foreignKeyName: "support_details_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "support_details_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "support_details_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_ext"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "support_details_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "support_details_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "projekt_claims_view"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "support_details_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "submissions"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "support_details_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_sellin_product_dealer_detail"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "support_details_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_submission_history"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "support_details_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_submission_history_nextjs"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "support_details_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "view_project_overview"
            referencedColumns: ["submission_id"]
          },
        ]
      }
      verkauf_csv_items: {
        Row: {
          datum: string | null
          ean: string
          id: string
          kommentar: string | null
          meldung_id: string
          price: number
          product_name: string
          quantity: number
          revenue: number
          seriennummer: string | null
          stock_date: string | null
          stock_quantity: number | null
          submission_id: number | null
        }
        ComputedFields: never
        Insert: {
          datum?: string | null
          ean: string
          id?: string
          kommentar?: string | null
          meldung_id: string
          price: number
          product_name: string
          quantity: number
          revenue: number
          seriennummer?: string | null
          stock_date?: string | null
          stock_quantity?: number | null
          submission_id?: number | null
        }
        Update: {
          datum?: string | null
          ean?: string
          id?: string
          kommentar?: string | null
          meldung_id?: string
          price?: number
          product_name?: string
          quantity?: number
          revenue?: number
          seriennummer?: string | null
          stock_date?: string | null
          stock_quantity?: number | null
          submission_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_csv_items_submission"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "admin_dashboard"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "fk_csv_items_submission"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["origin_project_submission_id"]
          },
          {
            foreignKeyName: "fk_csv_items_submission"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "fk_csv_items_submission"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "fk_csv_items_submission"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_ext"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "fk_csv_items_submission"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "fk_csv_items_submission"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "projekt_claims_view"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "fk_csv_items_submission"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "submissions"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "fk_csv_items_submission"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_sellin_product_dealer_detail"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "fk_csv_items_submission"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_submission_history"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "fk_csv_items_submission"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_submission_history_nextjs"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "fk_csv_items_submission"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "view_project_overview"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "verkauf_csv_items_meldung_id_fkey"
            columns: ["meldung_id"]
            isOneToOne: false
            referencedRelation: "verkauf_csv_meldungen"
            referencedColumns: ["id"]
          },
        ]
      }
      verkauf_csv_meldungen: {
        Row: {
          calendar_week: number
          created_at: string | null
          dealer_id: number
          id: string
          inhouse_share_qty: number
          inhouse_share_revenue: number
          sony_qty: number
          sony_revenue: number
          stock_total: number | null
          total_qty: number
          total_revenue: number
        }
        ComputedFields: never
        Insert: {
          calendar_week: number
          created_at?: string | null
          dealer_id: number
          id?: string
          inhouse_share_qty: number
          inhouse_share_revenue: number
          sony_qty: number
          sony_revenue: number
          stock_total?: number | null
          total_qty: number
          total_revenue: number
        }
        Update: {
          calendar_week?: number
          created_at?: string | null
          dealer_id?: number
          id?: string
          inhouse_share_qty?: number
          inhouse_share_revenue?: number
          sony_qty?: number
          sony_revenue?: number
          stock_total?: number | null
          total_qty?: number
          total_revenue?: number
        }
        Relationships: [
          {
            foreignKeyName: "verkauf_csv_meldungen_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "verkauf_csv_meldungen_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "verkauf_csv_meldungen_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "verkauf_csv_meldungen_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "verkauf_csv_meldungen_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "verkauf_csv_meldungen_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      verkaufsmeldungen: {
        Row: {
          created_at: string | null
          datum: string
          dealer_id: number
          ean: string
          id: string
          kommentar: string | null
          menge: number
          seriennummer: string | null
          sony_share: number | null
          totalumsatz: number | null
          updated_at: string | null
          verkaufspreis: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          datum?: string
          dealer_id: number
          ean: string
          id?: string
          kommentar?: string | null
          menge?: number
          seriennummer?: string | null
          sony_share?: number | null
          totalumsatz?: never
          updated_at?: string | null
          verkaufspreis?: number | null
        }
        Update: {
          created_at?: string | null
          datum?: string
          dealer_id?: number
          ean?: string
          id?: string
          kommentar?: string | null
          menge?: number
          seriennummer?: string | null
          sony_share?: number | null
          totalumsatz?: never
          updated_at?: string | null
          verkaufspreis?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "verkaufsmeldungen_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "verkaufsmeldungen_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "verkaufsmeldungen_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "verkaufsmeldungen_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "verkaufsmeldungen_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "verkaufsmeldungen_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      wichtige_infos: {
        Row: {
          created_at: string | null
          file_url: string | null
          info_id: number
          text: string | null
          titel: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          file_url?: string | null
          info_id?: never
          text?: string | null
          titel: string
        }
        Update: {
          created_at?: string | null
          file_url?: string | null
          info_id?: never
          text?: string | null
          titel?: string
        }
        Relationships: []
      }
    }
    Views: {
      admin_dashboard: {
        Row: {
          bestellweg: string | null
          calc_price_on_invoice: number | null
          calendar_week: number | null
          created_at: string | null
          customer_contact: string | null
          customer_name: string | null
          customer_phone: string | null
          dealer_city: string | null
          dealer_contact: string | null
          dealer_country: string | null
          dealer_email: string | null
          dealer_id: number | null
          dealer_language: string | null
          dealer_login_nr: string | null
          dealer_name: string | null
          dealer_phone: string | null
          dealer_plz: string | null
          dealer_reference: string | null
          dealer_store: string | null
          dealer_zip: string | null
          distributor_code: string | null
          distributor_email: string | null
          distributor_id: string | null
          distributor_name: string | null
          ean: string | null
          invest: number | null
          item_comment: string | null
          item_created_at: string | null
          item_id: number | null
          item_updated_at: string | null
          kam_email: string | null
          kam_email_2: string | null
          kam_email_sony: string | null
          kam_name: string | null
          kommentar: string | null
          lowest_price_brutto: number | null
          lowest_price_netto: number | null
          lowest_price_source: string | null
          lowest_price_source_custom: string | null
          mail_bg: string | null
          mail_bg2: string | null
          mail_dealer: string | null
          marge_alt: number | null
          marge_neu: number | null
          margin_street: number | null
          menge: number | null
          netto_retail: number | null
          order_number: string | null
          preis: number | null
          product_id: number | null
          product_name: string | null
          project_id: string | null
          requested_delivery: string | null
          requested_delivery_date: string | null
          serial: string | null
          sony_share: number | null
          status: string | null
          submission_id: number | null
          typ: Database["public"]["Enums"]["submission_type"] | null
          updated_at: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "submission_items_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "submission_items_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "submission_items_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "distributors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_view"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_with_sofortrabatt"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_products_with_images"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "project_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "submissions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "view_project_overview"
            referencedColumns: ["project_id"]
          },
        ]
      }
      bestellung_dashboard: {
        Row: {
          bestellweg: string | null
          bonus_relevant: boolean | null
          brand: string | null
          calc_price_on_invoice: number | null
          campaign_name_snapshot: string | null
          category: string | null
          created_at: string | null
          dealer_city: string | null
          dealer_contact_person: string | null
          dealer_country: string | null
          dealer_email: string | null
          dealer_invoice_price: number | null
          dealer_language: string | null
          dealer_login_nr: string | null
          dealer_name: string | null
          dealer_phone: string | null
          dealer_reference: string | null
          dealer_street: string | null
          dealer_zip: string | null
          delivery_city: string | null
          delivery_country: string | null
          delivery_email: string | null
          delivery_name: string | null
          delivery_phone: string | null
          delivery_street: string | null
          delivery_zip: string | null
          display_price_netto: number | null
          distributor_code: string | null
          distributor_email: string | null
          distributor_id: string | null
          distributor_name: string | null
          ean: string | null
          effective_price_check_status: string | null
          expected_bestprice_allowed: boolean | null
          expected_price_source: string | null
          expected_pricing_group_code: string | null
          expected_unit_price: number | null
          gruppe: string | null
          invest: number | null
          is_display_item: boolean | null
          item_campaign_id: number | null
          item_comment: string | null
          item_ean: string | null
          item_id: number | null
          item_product_name: string | null
          item_sony_article: string | null
          item_source: string | null
          item_status: string | null
          kam_email: string | null
          kam_email_2: string | null
          kam_email_sony: string | null
          kam_email_sony_old: string | null
          kam_name: string | null
          lowest_price_brutto: number | null
          lowest_price_netto: number | null
          lowest_price_source: string | null
          lowest_price_source_custom: string | null
          mail_bg: string | null
          mail_bg2: string | null
          mail_dealer: string | null
          manual_price_approval_note: string | null
          manual_price_approved_at: string | null
          manual_price_approved_by: string | null
          marge_alt: number | null
          marge_neu: number | null
          margin_street: number | null
          menge: number | null
          messe_price_netto: number | null
          mwst_rate: number | null
          netto_retail: number | null
          order_comment: string | null
          order_mode: string | null
          order_number: string | null
          origin_project_submission_id: number | null
          preis: number | null
          price_check_status: string | null
          price_checked_at: string | null
          price_difference_per_unit: number | null
          price_difference_total: number | null
          price_on_invoice: number | null
          pricing_mode: string | null
          pricing_snapshot: Json | null
          product_id: number | null
          product_name: string | null
          project_id: string | null
          requested_delivery: string | null
          requested_delivery_date: string | null
          retail_price: number | null
          sony_article: string | null
          status: string | null
          submission_campaign_id: number | null
          submission_id: number | null
          suisa: number | null
          support_on_invoice: number | null
          tactical_support: number | null
          typ: Database["public"]["Enums"]["submission_type"] | null
          upe_brutto: number | null
          upe_netto_excl_vrg: number | null
          vrg: number | null
          vrg_amount: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "submission_items_campaign_id_fkey"
            columns: ["item_campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["campaign_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_view"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_with_sofortrabatt"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_products_with_images"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submissions_campaign_id_fkey"
            columns: ["submission_campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["campaign_id"]
          },
          {
            foreignKeyName: "submissions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "project_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "submissions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "view_project_overview"
            referencedColumns: ["project_id"]
          },
        ]
      }
      bestellungen_view: {
        Row: {
          created_at: string | null
          customer_contact: string | null
          customer_name: string | null
          customer_number: string | null
          customer_phone: string | null
          dealer_city: string | null
          dealer_company: string | null
          dealer_country: string | null
          dealer_email: string | null
          dealer_id: number | null
          dealer_name: string | null
          dealer_phone: string | null
          dealer_reference: string | null
          dealer_street: string | null
          dealer_zip: string | null
          kam: string | null
          kam_email: string | null
          kam_name: string | null
          order_comment: string | null
          requested_delivery: string | null
          requested_delivery_date: string | null
          status: string | null
          submission_id: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      bestellungen_view_ext: {
        Row: {
          bestellweg: string | null
          created_at: string | null
          custom_distributor: string | null
          dealer_city: string | null
          dealer_contact_person: string | null
          dealer_country: string | null
          dealer_email: string | null
          dealer_language: string | null
          dealer_name: string | null
          dealer_nr: string | null
          dealer_phone: string | null
          dealer_reference: string | null
          dealer_street: string | null
          dealer_zip: string | null
          kam_email: string | null
          kam_email_sony: string | null
          kam_name: string | null
          mail_bg: string | null
          mail_bg2: string | null
          mail_dealer: string | null
          mail_sony: string | null
          main_distributor: string | null
          order_comment: string | null
          order_number: string | null
          project_id: string | null
          status: string | null
          submission_id: number | null
          submission_items: Json | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "submissions_distributor_fkey"
            columns: ["main_distributor"]
            isOneToOne: false
            referencedRelation: "admin_dashboard"
            referencedColumns: ["distributor_code"]
          },
          {
            foreignKeyName: "submissions_distributor_fkey"
            columns: ["main_distributor"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["distributor_code"]
          },
          {
            foreignKeyName: "submissions_distributor_fkey"
            columns: ["main_distributor"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["distributor_code"]
          },
          {
            foreignKeyName: "submissions_distributor_fkey"
            columns: ["main_distributor"]
            isOneToOne: false
            referencedRelation: "distributors"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "submissions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "project_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "submissions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "view_project_overview"
            referencedColumns: ["project_id"]
          },
        ]
      }
      bestellungen_view_flat: {
        Row: {
          bestellweg: string | null
          calc_price_on_invoice: number | null
          created_at: string | null
          custom_distributor: string | null
          dealer_city: string | null
          dealer_company: string | null
          dealer_contact_person: string | null
          dealer_country: string | null
          dealer_email: string | null
          dealer_id: number | null
          dealer_login_nr: string | null
          dealer_name: string | null
          dealer_phone: string | null
          dealer_reference: string | null
          distributor: string | null
          distributor_code: string | null
          distributor_email: string | null
          distributor_id: string | null
          distributor_name: string | null
          ean: string | null
          invest: number | null
          item_id: number | null
          kam: string | null
          kam_email_sony: string | null
          kam_name: string | null
          kommentar: string | null
          mail_bg: string | null
          mail_bg2: string | null
          mail_kam: string | null
          mail_kam2: string | null
          marge_alt: number | null
          marge_neu: number | null
          menge: number | null
          netto_retail: number | null
          order_comment: string | null
          order_number: string | null
          preis: number | null
          product_id: number | null
          product_name: string | null
          requested_delivery: string | null
          requested_delivery_date: string | null
          status: string | null
          submission_id: number | null
          typ: Database["public"]["Enums"]["submission_type"] | null
          updated_at: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_view"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_with_sofortrabatt"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_products_with_images"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submissions_distributor_fkey"
            columns: ["distributor"]
            isOneToOne: false
            referencedRelation: "admin_dashboard"
            referencedColumns: ["distributor_code"]
          },
          {
            foreignKeyName: "submissions_distributor_fkey"
            columns: ["distributor"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["distributor_code"]
          },
          {
            foreignKeyName: "submissions_distributor_fkey"
            columns: ["distributor"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["distributor_code"]
          },
          {
            foreignKeyName: "submissions_distributor_fkey"
            columns: ["distributor"]
            isOneToOne: false
            referencedRelation: "distributors"
            referencedColumns: ["code"]
          },
        ]
      }
      cashback_claims_view: {
        Row: {
          cashback_betrag: number | null
          cashback_type: string | null
          claim_id: number | null
          created_at: string | null
          dealer_email: string | null
          dealer_id: number | null
          dealer_name: string | null
          document_path: string | null
          document_path_sb: string | null
          mail_kam: string | null
          mail_kam2: string | null
          mail_sony: string | null
          seriennummer: string | null
          seriennummer_sb: string | null
          soundbar_ean: string | null
          status: string | null
          submission_id: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "admin_dashboard"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["origin_project_submission_id"]
          },
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_ext"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "projekt_claims_view"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "submissions"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_sellin_product_dealer_detail"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_submission_history"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_submission_history_nextjs"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "cashback_claims_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "view_project_overview"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      product_view: {
        Row: {
          active_sofortrabatt: boolean | null
          allowed_distributors: string | null
          brand: string | null
          category: string | null
          dealer_invoice_price: number | null
          distri: string | null
          ean: string | null
          gruppe: string | null
          ph2: string | null
          product_description: string | null
          product_id: number | null
          product_name: string | null
          retail_price: number | null
          sony_article: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      products_public: {
        Row: {
          active: boolean | null
          active_promotion: boolean | null
          active_sofortrabatt: boolean | null
          active_support: boolean | null
          brand: string | null
          category: string | null
          created_at: string | null
          description: string | null
          ean: string | null
          features: Json | null
          gruppe: string | null
          image_url: string | null
          image_urls: Json | null
          long_description: string | null
          model: string | null
          product_id: number | null
          product_name: string | null
          promotion_amount: number | null
          promotion_conditions: string | null
          promotion_description: string | null
          promotion_end_date: string | null
          promotion_name: string | null
          promotion_start_date: string | null
          promotion_type: string | null
          short_description: string | null
          sofortrabatt_amount: number | null
          sofortrabatt_double_amount: number | null
          sofortrabatt_triple_amount: number | null
          sony_article: string | null
          sony_url: string | null
          specs: Json | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          active_promotion?: boolean | null
          active_sofortrabatt?: boolean | null
          active_support?: boolean | null
          brand?: string | null
          category?: string | null
          created_at?: string | null
          description?: string | null
          ean?: string | null
          features?: Json | null
          gruppe?: string | null
          image_url?: string | null
          image_urls?: Json | null
          long_description?: string | null
          model?: string | null
          product_id?: number | null
          product_name?: string | null
          promotion_amount?: number | null
          promotion_conditions?: string | null
          promotion_description?: string | null
          promotion_end_date?: string | null
          promotion_name?: string | null
          promotion_start_date?: string | null
          promotion_type?: string | null
          short_description?: string | null
          sofortrabatt_amount?: number | null
          sofortrabatt_double_amount?: number | null
          sofortrabatt_triple_amount?: number | null
          sony_article?: string | null
          sony_url?: string | null
          specs?: Json | null
          updated_at?: string | null
        }
        Update: {
          active?: boolean | null
          active_promotion?: boolean | null
          active_sofortrabatt?: boolean | null
          active_support?: boolean | null
          brand?: string | null
          category?: string | null
          created_at?: string | null
          description?: string | null
          ean?: string | null
          features?: Json | null
          gruppe?: string | null
          image_url?: string | null
          image_urls?: Json | null
          long_description?: string | null
          model?: string | null
          product_id?: number | null
          product_name?: string | null
          promotion_amount?: number | null
          promotion_conditions?: string | null
          promotion_description?: string | null
          promotion_end_date?: string | null
          promotion_name?: string | null
          promotion_start_date?: string | null
          promotion_type?: string | null
          short_description?: string | null
          sofortrabatt_amount?: number | null
          sofortrabatt_double_amount?: number | null
          sofortrabatt_triple_amount?: number | null
          sony_article?: string | null
          sony_url?: string | null
          specs?: Json | null
          updated_at?: string | null
        }
        Relationships: []
      }
      products_with_sofortrabatt: {
        Row: {
          active_sofortrabatt: boolean | null
          basic_material: string | null
          category: string | null
          cfm: string | null
          ci_group: string | null
          cust_mat: string | null
          distri: string | null
          ean: string | null
          material: string | null
          name: string | null
          ph2: string | null
          ph3: string | null
          ph4: string | null
          product_id: number | null
          sag_code: string | null
          sag_name: string | null
          season: string | null
          slsorg: string | null
          sofortrabatt_amount: number | null
          sofortrabatt_double_amount: number | null
          sofortrabatt_triple_amount: number | null
          sony_article: string | null
        }
        ComputedFields: never
        Insert: {
          active_sofortrabatt?: boolean | null
          basic_material?: string | null
          category?: string | null
          cfm?: string | null
          ci_group?: string | null
          cust_mat?: string | null
          distri?: string | null
          ean?: string | null
          material?: string | null
          name?: string | null
          ph2?: string | null
          ph3?: string | null
          ph4?: string | null
          product_id?: number | null
          sag_code?: string | null
          sag_name?: string | null
          season?: string | null
          slsorg?: string | null
          sofortrabatt_amount?: number | null
          sofortrabatt_double_amount?: number | null
          sofortrabatt_triple_amount?: number | null
          sony_article?: string | null
        }
        Update: {
          active_sofortrabatt?: boolean | null
          basic_material?: string | null
          category?: string | null
          cfm?: string | null
          ci_group?: string | null
          cust_mat?: string | null
          distri?: string | null
          ean?: string | null
          material?: string | null
          name?: string | null
          ph2?: string | null
          ph3?: string | null
          ph4?: string | null
          product_id?: number | null
          sag_code?: string | null
          sag_name?: string | null
          season?: string | null
          slsorg?: string | null
          sofortrabatt_amount?: number | null
          sofortrabatt_double_amount?: number | null
          sofortrabatt_triple_amount?: number | null
          sony_article?: string | null
        }
        Relationships: []
      }
      projekt_claims_view: {
        Row: {
          created_at: string | null
          customer_contact: string | null
          customer_name: string | null
          customer_phone: string | null
          dealer_city: string | null
          dealer_country: string | null
          dealer_email: string | null
          dealer_id: number | null
          dealer_name: string | null
          dealer_phone: string | null
          dealer_street: string | null
          dealer_zip: string | null
          kommentar: string | null
          order_comment: string | null
          product_list: string | null
          produkte: Json | null
          project_id: string | null
          requested_delivery: string | null
          requested_delivery_date: string | null
          status: string | null
          submission_id: number | null
          typ: Database["public"]["Enums"]["submission_type"] | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "project_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "submissions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "view_project_overview"
            referencedColumns: ["project_id"]
          },
        ]
      }
      promotion_claims_view: {
        Row: {
          beleg_url: string | null
          claim_id: number | null
          comment: string | null
          created_at: string | null
          dealer_email: string | null
          dealer_id: number | null
          dealer_name: string | null
          document_path: string | null
          ean: string | null
          product_id: number | null
          product_name: string | null
          promotion_amount: number | null
          promotion_name: string | null
          promotion_type: string | null
          status: string | null
          submission_date: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "fk_promotion_claims_product"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_view"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "fk_promotion_claims_product"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "fk_promotion_claims_product"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "fk_promotion_claims_product"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_with_sofortrabatt"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "fk_promotion_claims_product"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "fk_promotion_claims_product"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "fk_promotion_claims_product"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "fk_promotion_claims_product"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_products_with_images"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "promotion_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "promotion_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "promotion_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "promotion_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "promotion_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "promotion_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      sofortrabatt_claims_view: {
        Row: {
          claim_id: number | null
          comment: string | null
          created_at: string | null
          dealer_email: string | null
          dealer_id: number | null
          dealer_name: string | null
          invoice_file_url: string | null
          mail_kam: string | null
          mail_kam2: string | null
          mail_sony: string | null
          product_list: string | null
          products: Json | null
          rabatt_betrag: number | null
          rabatt_level: number | null
          status: string | null
          submission_date: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "sofortrabatt_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "sofortrabatt_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "sofortrabatt_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "sofortrabatt_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "sofortrabatt_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "sofortrabatt_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      sofortrabatt_dashboard: {
        Row: {
          claim_id: number | null
          comment: string | null
          created_at: string | null
          dealer_email: string | null
          dealer_id: number | null
          dealer_name: string | null
          dealer_phone: string | null
          invoice_file_url: string | null
          kam_email: string | null
          kam_email_2: string | null
          kam_email_sony: string | null
          mail_bg: string | null
          mail_bg2: string | null
          product_list: string | null
          products: Json | null
          rabatt_betrag: number | null
          rabatt_level: number | null
          status: string | null
          submission_date: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "sofortrabatt_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "sofortrabatt_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "sofortrabatt_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "sofortrabatt_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "sofortrabatt_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "sofortrabatt_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      support_claims_view: {
        Row: {
          claim_id: number | null
          comment: string | null
          created_at: string | null
          dealer_id: number | null
          dealer_name: string | null
          invoice_file_url: string | null
          product_list: string | null
          status: string | null
          support_typ: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "support_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "support_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "support_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "support_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "support_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "support_claims_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      v_campaign_dealer_targets: {
        Row: {
          bonus_tiers: Json | null
          campaign_id: number | null
          campaign_name: string | null
          campaign_type: string | null
          current_value: number | null
          dealer_id: number | null
          dealer_name: string | null
          id: number | null
          login_nr: string | null
          target_unit: string | null
          target_value: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "campaign_dealer_targets_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["campaign_id"]
          },
          {
            foreignKeyName: "campaign_dealer_targets_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "campaign_dealer_targets_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "campaign_dealer_targets_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "campaign_dealer_targets_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "campaign_dealer_targets_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "campaign_dealer_targets_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      v_campaign_products: {
        Row: {
          active: boolean | null
          bonus_relevant: boolean | null
          brand: string | null
          campaign_active: boolean | null
          campaign_id: number | null
          campaign_name: string | null
          campaign_type: string | null
          category: string | null
          dealer_invoice_price: number | null
          display_discount_percent: number | null
          display_price_netto: number | null
          display_qty: number | null
          ean: string | null
          end_date: string | null
          gruppe: string | null
          id: number | null
          max_display_qty_per_dealer: number | null
          max_messe_qty_per_dealer: number | null
          max_qty_per_dealer: number | null
          max_total_qty_per_dealer: number | null
          messe_price_netto: number | null
          price_on_invoice: number | null
          pricing_mode: string | null
          product_id: number | null
          product_name: string | null
          retail_price: number | null
          sony_article: string | null
          start_date: string | null
          vrg: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "campaign_products_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["campaign_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_view"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_with_sofortrabatt"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_products_with_images"
            referencedColumns: ["product_id"]
          },
        ]
      }
      v_dealer_campaign_price_list: {
        Row: {
          bonus_relevant: boolean | null
          campaign_id: number | null
          campaign_name: string | null
          category: string | null
          dealer_id: number | null
          display_discount_percent: number | null
          display_price_netto: number | null
          display_qty: number | null
          ean: string | null
          end_date: string | null
          everyday_upe: number | null
          gruppe: string | null
          max_display_qty_per_dealer: number | null
          max_messe_qty_per_dealer: number | null
          max_qty_per_dealer: number | null
          max_total_qty_per_dealer: number | null
          messe_price_netto: number | null
          pricing_mode: string | null
          product_id: number | null
          product_name: string | null
          promo_upe: number | null
          retail_price: number | null
          sony_article: string | null
          start_date: string | null
          vrg: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "campaign_products_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["campaign_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_view"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_with_sofortrabatt"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "campaign_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_products_with_images"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "dealer_pricing_group_memberships_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_pricing_group_memberships_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_pricing_group_memberships_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_pricing_group_memberships_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_pricing_group_memberships_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "dealer_pricing_group_memberships_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      v_dealer_standard_price_list: {
        Row: {
          active_sofortrabatt: boolean | null
          active_sofortrabatt_classic: boolean | null
          active_sofortrabatt_percent: boolean | null
          brand: string | null
          category: string | null
          dealer_id: number | null
          dealer_price: number | null
          ean: string | null
          everyday_upe: number | null
          gruppe: string | null
          has_group_price: boolean | null
          price_on_invoice: number | null
          pricing_group_code: string | null
          pricing_group_name: string | null
          product_id: number | null
          product_name: string | null
          promo_upe: number | null
          retail_price: number | null
          sofortrabatt_amount: number | null
          sofortrabatt_classic_end_date: string | null
          sofortrabatt_classic_start_date: string | null
          sofortrabatt_double_amount: number | null
          sofortrabatt_percent_end_date: string | null
          sofortrabatt_percent_start_date: string | null
          sofortrabatt_triple_amount: number | null
          sony_article: string | null
          toppreise_allowed: boolean | null
          vrg: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_dealer_standard_prices: {
        Row: {
          active_sofortrabatt: boolean | null
          active_sofortrabatt_classic: boolean | null
          active_sofortrabatt_percent: boolean | null
          brand: string | null
          category: string | null
          dealer_id: number | null
          ean: string | null
          effective_dealer_invoice_price: number | null
          effective_price_on_invoice: number | null
          everyday_upe: number | null
          group_dealer_invoice_price: number | null
          group_price_on_invoice: number | null
          gruppe: string | null
          has_group_price: boolean | null
          model: string | null
          ph2: string | null
          pricing_group_code: string | null
          pricing_group_name: string | null
          product_id: number | null
          product_name: string | null
          promo_upe: number | null
          retail_price: number | null
          sofortrabatt_amount: number | null
          sofortrabatt_classic_end_date: string | null
          sofortrabatt_classic_registration_end_date: string | null
          sofortrabatt_classic_start_date: string | null
          sofortrabatt_double_amount: number | null
          sofortrabatt_percent_end_date: string | null
          sofortrabatt_percent_start_date: string | null
          sofortrabatt_triple_amount: number | null
          sony_article: string | null
          standard_dealer_invoice_price: number | null
          standard_price_on_invoice: number | null
          toppreise_allowed: boolean | null
          vrg: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_dealer_standard_products: {
        Row: {
          active: boolean | null
          brand: string | null
          category: string | null
          dealer_id: number | null
          ean: string | null
          effective_dealer_invoice_price: number | null
          effective_price_on_invoice: number | null
          group_dealer_invoice_price: number | null
          group_price_on_invoice: number | null
          gruppe: string | null
          has_group_price: boolean | null
          model: string | null
          pricing_group_code: string | null
          pricing_group_name: string | null
          product_id: number | null
          product_name: string | null
          retail_price: number | null
          sony_article: string | null
          standard_dealer_invoice_price: number | null
          standard_price_on_invoice: number | null
          toppreise_allowed: boolean | null
          vrg: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_products_with_images: {
        Row: {
          brand: string | null
          category: string | null
          contract_discount_percent: number | null
          dealer_invoice_price: number | null
          ean: string | null
          extra_discount_percent: number | null
          gruppe: string | null
          model: string | null
          normal_purchase_price: number | null
          price_on_invoice: number | null
          product_description: string | null
          product_id: number | null
          product_image_url: string | null
          product_name: string | null
          retail_price: number | null
          sku: string | null
          sony_description: string | null
          sony_image_url: string | null
          sony_updated_at: string | null
          support_on_invoice: number | null
          tactical_support: number | null
          wholesale_price: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_recent_activity_all: {
        Row: {
          betrag: number | null
          created_at: string | null
          dealer_id: number | null
          id: number | null
          pdf_url: string | null
          reference: string | null
          status: string | null
          title: string | null
          typ: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_sales_unified: {
        Row: {
          created_at: string | null
          dealer_id: number | null
          dealer_login_nr: string | null
          dealer_name: string | null
          display_id: string | null
          price: number | null
          product_name: string | null
          quantity: number | null
          revenue: number | null
          source: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      v_sellin_product_dealer_detail: {
        Row: {
          city: string | null
          created_at: string | null
          customer_number: string | null
          dealer_id: number | null
          dealer_name: string | null
          dealer_reference: string | null
          distributor: string | null
          ean: string | null
          invest: number | null
          item_id: number | null
          kam: string | null
          login_nr: string | null
          menge: number | null
          order_date: string | null
          preis: number | null
          product_id: number | null
          product_name: string | null
          sellin_mode: string | null
          sony_article: string | null
          submission_id: number | null
          total_invest: number | null
          umsatz: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_view"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_with_sofortrabatt"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_products_with_images"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_distributor_fkey"
            columns: ["distributor"]
            isOneToOne: false
            referencedRelation: "admin_dashboard"
            referencedColumns: ["distributor_code"]
          },
          {
            foreignKeyName: "submissions_distributor_fkey"
            columns: ["distributor"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["distributor_code"]
          },
          {
            foreignKeyName: "submissions_distributor_fkey"
            columns: ["distributor"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["distributor_code"]
          },
          {
            foreignKeyName: "submissions_distributor_fkey"
            columns: ["distributor"]
            isOneToOne: false
            referencedRelation: "distributors"
            referencedColumns: ["code"]
          },
        ]
      }
      v_sellin_product_dealer_summary: {
        Row: {
          avg_preis: number | null
          city: string | null
          dealer_count: number | null
          dealer_id: number | null
          dealer_name: string | null
          ean: string | null
          first_order_date: string | null
          kam: string | null
          last_order_date: string | null
          login_nr: string | null
          max_preis: number | null
          menge: number | null
          min_preis: number | null
          positionen: number | null
          product_id: number | null
          product_name: string | null
          sellin_mode: string | null
          sony_article: string | null
          umsatz: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_view"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_with_sofortrabatt"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_products_with_images"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      v_sellin_product_summary: {
        Row: {
          avg_preis: number | null
          dealer_count: number | null
          ean: string | null
          first_order_date: string | null
          last_order_date: string | null
          max_preis: number | null
          menge: number | null
          min_preis: number | null
          positionen: number | null
          product_id: number | null
          product_name: string | null
          sellin_mode: string | null
          sony_article: string | null
          umsatz: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_view"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_with_sofortrabatt"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_products_with_images"
            referencedColumns: ["product_id"]
          },
        ]
      }
      v_sellout_base: {
        Row: {
          brand: string | null
          calendar_week: number | null
          category: string | null
          ci_group: string | null
          city: string | null
          created_at: string | null
          customer_classification: string | null
          customer_type: string | null
          dealer_id: number | null
          dealer_name: string | null
          distribution: string | null
          ean: string | null
          gruppe: string | null
          item_id: number | null
          item_source: string | null
          kam: string | null
          login_nr: string | null
          model: string | null
          ph2: string | null
          ph3: string | null
          ph4: string | null
          product_id: number | null
          product_name: string | null
          season: string | null
          sellout_date: string | null
          sellout_price: number | null
          sellout_revenue: number | null
          sellout_week: number | null
          sellout_year: number | null
          sold_qty: number | null
          sony_article: string | null
          sony_share: number | null
          sony_share_qty: number | null
          sony_share_revenue: number | null
          status: string | null
          stock_date: string | null
          stock_qty: number | null
          stock_total: number | null
          submission_id: number | null
          submission_source: string | null
          typ: Database["public"]["Enums"]["submission_type"] | null
          updated_at: string | null
          week_end: string | null
          week_start: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "admin_dashboard"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["origin_project_submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_ext"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "projekt_claims_view"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "submissions"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_sellin_product_dealer_detail"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_submission_history"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_submission_history_nextjs"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "view_project_overview"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      v_sellout_by_dealer_week: {
        Row: {
          active_product_count: number | null
          city: string | null
          customer_classification: string | null
          customer_type: string | null
          dealer_id: number | null
          dealer_name: string | null
          distribution: string | null
          kam: string | null
          last_reported_at: string | null
          latest_stock_qty: number | null
          login_nr: string | null
          missing_price_qty: number | null
          priced_qty: number | null
          product_count: number | null
          sellout_revenue: number | null
          sellout_week: number | null
          sellout_year: number | null
          sold_qty: number | null
          zero_price_qty: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      v_sellout_by_product_week: {
        Row: {
          avg_sellout_price: number | null
          brand: string | null
          category: string | null
          ci_group: string | null
          dealer_count: number | null
          ean: string | null
          gruppe: string | null
          last_reported_at: string | null
          latest_stock_qty: number | null
          missing_price_qty: number | null
          model: string | null
          ph2: string | null
          ph3: string | null
          ph4: string | null
          priced_qty: number | null
          product_id: number | null
          product_name: string | null
          season: string | null
          selling_dealer_count: number | null
          sellout_revenue: number | null
          sellout_week: number | null
          sellout_year: number | null
          sold_qty: number | null
          sony_article: string | null
          zero_price_qty: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_sellout_dealer_week_summary: {
        Row: {
          avg_sellout_price: number | null
          city: string | null
          dealer_id: number | null
          dealer_name: string | null
          kam: string | null
          last_reported_at: string | null
          latest_stock_qty: number | null
          login_nr: string | null
          missing_price_qty: number | null
          priced_qty: number | null
          product_count: number | null
          reporting_dealer_count: number | null
          selling_dealer_count: number | null
          sellout_revenue: number | null
          sellout_week: number | null
          sellout_year: number | null
          sold_qty: number | null
          zero_price_qty: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      v_sellout_price_issues: {
        Row: {
          category: string | null
          city: string | null
          created_at: string | null
          dealer_id: number | null
          dealer_name: string | null
          ean: string | null
          gruppe: string | null
          item_id: number | null
          item_source: string | null
          kam: string | null
          login_nr: string | null
          model: string | null
          ph2: string | null
          ph3: string | null
          ph4: string | null
          product_id: number | null
          product_name: string | null
          sellout_date: string | null
          sellout_price: number | null
          sellout_revenue: number | null
          sellout_week: number | null
          sellout_year: number | null
          sold_qty: number | null
          sony_article: string | null
          status: string | null
          stock_date: string | null
          stock_qty: number | null
          submission_id: number | null
          submission_source: string | null
          typ: Database["public"]["Enums"]["submission_type"] | null
          updated_at: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "admin_dashboard"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["origin_project_submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_ext"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "projekt_claims_view"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "submissions"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_sellin_product_dealer_detail"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_submission_history"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "v_submission_history_nextjs"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submission_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "view_project_overview"
            referencedColumns: ["submission_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      v_sellout_product_dealer_week: {
        Row: {
          avg_sellout_price: number | null
          brand: string | null
          category: string | null
          ci_group: string | null
          city: string | null
          customer_classification: string | null
          customer_type: string | null
          dealer_id: number | null
          dealer_name: string | null
          distribution: string | null
          ean: string | null
          gruppe: string | null
          item_rows: number | null
          kam: string | null
          last_reported_at: string | null
          latest_stock_date: string | null
          latest_stock_qty: number | null
          login_nr: string | null
          missing_price_qty: number | null
          model: string | null
          ph2: string | null
          ph3: string | null
          ph4: string | null
          priced_qty: number | null
          product_id: number | null
          product_name: string | null
          season: string | null
          sellout_revenue: number | null
          sellout_week: number | null
          sellout_year: number | null
          sold_qty: number | null
          sony_article: string | null
          zero_price_qty: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      v_sellout_week_summary: {
        Row: {
          avg_sellout_price: number | null
          last_reported_at: string | null
          latest_stock_qty: number | null
          missing_price_qty: number | null
          priced_qty: number | null
          product_count: number | null
          reporting_dealer_count: number | null
          selling_dealer_count: number | null
          sellout_revenue: number | null
          sellout_week: number | null
          sellout_year: number | null
          sold_qty: number | null
          zero_price_qty: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_submission_history: {
        Row: {
          bestellweg: string | null
          datum: string | null
          ean: string | null
          kommentar: string | null
          kw: number | null
          login_nr: string | null
          menge: number | null
          preis: number | null
          produktname: string | null
          submission_id: number | null
          typ: Database["public"]["Enums"]["submission_type"] | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_submission_history_full: {
        Row: {
          bestellweg: string | null
          brand: string | null
          created_at: string | null
          datum: string | null
          dealer_id: number | null
          dealer_name: string | null
          ean: string | null
          gruppe: string | null
          item_id: number | null
          kommentar: string | null
          kw: number | null
          login_nr: string | null
          menge: number | null
          model: string | null
          preis: number | null
          product_id: number | null
          product_name: string | null
          project_id: string | null
          status: string | null
          submission_id: string | null
          typ: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_submission_history_header: {
        Row: {
          created_at: string | null
          dealer_id: number | null
          dealer_name: string | null
          display_id: string | null
          position_count: number | null
          product_names: string | null
          project_id: string | null
          project_name: string | null
          source: string | null
          status: string | null
          submission_id: string | null
          total_amount: number | null
          typ: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_submission_history_nextjs: {
        Row: {
          bestellweg: string | null
          brand: string | null
          created_at: string | null
          datum: string | null
          dealer_id: number | null
          ean: string | null
          gruppe: string | null
          kommentar: string | null
          kw: number | null
          menge: number | null
          preis: number | null
          product_id: number | null
          produktname: string | null
          submission_id: number | null
          typ: Database["public"]["Enums"]["submission_type"] | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_view"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_with_sofortrabatt"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submission_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "v_products_with_images"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_price_list"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_prices"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "v_dealer_standard_products"
            referencedColumns: ["dealer_id"]
          },
          {
            foreignKeyName: "submissions_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "verkaufsreport_view"
            referencedColumns: ["dealer_id"]
          },
        ]
      }
      verkaufsreport_view: {
        Row: {
          anzahl_meldungen: number | null
          avg_preis: number | null
          avg_sony_share: number | null
          city: string | null
          dealer_id: number | null
          erster_verkauf: string | null
          gesamtumsatz: number | null
          haendler_email: string | null
          haendlername: string | null
          kam_name: string | null
          language: string | null
          letzter_lagerstand: string | null
          letzter_verkauf: string | null
          mail_bg: string | null
          mail_kam: string | null
          mail_sony: string | null
          plz: string | null
          sony_umsatz: number | null
          sony_umsatzanteil_prozent: number | null
          stock_total: number | null
          store_name: string | null
          total_stueck: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      view_project_overview: {
        Row: {
          bestellweg: string | null
          comment: string | null
          custom_distributor: string | null
          customer: string | null
          dealer_email: string | null
          dealer_id: number | null
          dealer_name: string | null
          dealer_phone: string | null
          distributor: string | null
          distributor_email: string | null
          ean: string | null
          end_date: string | null
          location: string | null
          login_nr: string | null
          mail_kam: string | null
          price: number | null
          product_name: string | null
          project_created: string | null
          project_date: string | null
          project_id: string | null
          project_name: string | null
          project_type: string | null
          project_updated: string | null
          quantity: number | null
          start_date: string | null
          status: string | null
          store_name: string | null
          submission_comment: string | null
          submission_created: string | null
          submission_id: number | null
          submission_type: Database["public"]["Enums"]["submission_type"] | null
          submission_updated: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "submissions_distributor_fkey"
            columns: ["distributor"]
            isOneToOne: false
            referencedRelation: "admin_dashboard"
            referencedColumns: ["distributor_code"]
          },
          {
            foreignKeyName: "submissions_distributor_fkey"
            columns: ["distributor"]
            isOneToOne: false
            referencedRelation: "bestellung_dashboard"
            referencedColumns: ["distributor_code"]
          },
          {
            foreignKeyName: "submissions_distributor_fkey"
            columns: ["distributor"]
            isOneToOne: false
            referencedRelation: "bestellungen_view_flat"
            referencedColumns: ["distributor_code"]
          },
          {
            foreignKeyName: "submissions_distributor_fkey"
            columns: ["distributor"]
            isOneToOne: false
            referencedRelation: "distributors"
            referencedColumns: ["code"]
          },
        ]
      }
    }
    Functions: {
      approve_order_item_price: {
        Args: { p_approval_note?: string; p_item_id: number }
        Returns: undefined
      }
      approve_order_item_price_checked: {
        Args: {
          p_approval_note?: string
          p_expected_updated_at: string
          p_item_id: number
        }
        Returns: undefined
      }
      bulk_update_submission_items: {
        Args: { updates: Json }
        Returns: undefined
      }
      cancel_submission_item: {
        Args: { p_item_id: number; p_reason: string }
        Returns: undefined
      }
      commit_product_price_import: {
        Args: {
          p_created_by: string
          p_distributor_id: string
          p_file_name: string
          p_file_sha256: string
          p_items: Json
          p_request_id: string
          p_valid_from: string
        }
        Returns: Json
      }
      create_order_with_campaign_guard: {
        Args: { p_items: Json; p_submission: Json }
        Returns: Json
      }
      "create_order_with_campaign_guard Sicherung": {
        Args: { p_items: Json; p_submission: Json }
        Returns: Json
      }
      current_dealer_id: { Args: Record<PropertyKey, never>; Returns: number }
      current_user_role: { Args: Record<PropertyKey, never>; Returns: string }
      evaluate_order_item_price: {
        Args: {
          p_bestprice_allowed?: boolean
          p_expected_price: number
          p_has_market_evidence?: boolean
          p_ordered_price: number
        }
        Returns: string
      }
      get_sellin_dashboard_totals: {
        Args: {
          p_dealer_id?: number
          p_from: string
          p_mode?: string
          p_search?: string
          p_to: string
        }
        Returns: {
          dealer_count: number
          display_quantity: number
          messe_quantity: number
          order_count: number
          position_count: number
          product_count: number
          standard_quantity: number
          total_quantity: number
          total_revenue: number
        }[]
      }
      get_sellin_dashboard_totals_invest: {
        Args: {
          p_dealer_id?: number
          p_from: string
          p_mode?: string
          p_search?: string
          p_to: string
        }
        Returns: {
          dealer_count: number
          display_quantity: number
          messe_quantity: number
          order_count: number
          position_count: number
          product_count: number
          standard_quantity: number
          total_invest: number
          total_quantity: number
          total_revenue: number
        }[]
      }
      get_sellin_order_details: {
        Args: {
          p_dealer_id?: number
          p_ean?: string
          p_from: string
          p_mode?: string
          p_product_id?: number
          p_search?: string
          p_to: string
        }
        Returns: {
          city: string
          created_at: string
          customer_number: string
          dealer_id: number
          dealer_name: string
          dealer_reference: string
          distributor: string
          ean: string
          invest: number
          item_id: number
          kam: string
          login_nr: string
          menge: number
          order_date: string
          order_number: string
          preis: number
          product_id: number
          product_name: string
          sellin_mode: string
          sony_article: string
          submission_id: number
          total_invest: number
          umsatz: number
        }[]
      }
      get_sellin_product_dealer_totals: {
        Args: {
          p_dealer_id?: number
          p_ean?: string
          p_from: string
          p_mode?: string
          p_product_id?: number
          p_search?: string
          p_to: string
        }
        Returns: {
          avg_price: number
          city: string
          dealer_id: number
          dealer_name: string
          display_quantity: number
          first_order_date: string
          kam: string
          last_order_date: string
          login_nr: string
          max_price: number
          messe_quantity: number
          min_price: number
          order_count: number
          position_count: number
          standard_quantity: number
          total_quantity: number
          total_revenue: number
        }[]
      }
      get_sellin_product_dealer_totals_invest: {
        Args: {
          p_dealer_id?: number
          p_ean?: string
          p_from: string
          p_mode?: string
          p_product_id?: number
          p_search?: string
          p_to: string
        }
        Returns: {
          avg_price: number
          city: string
          dealer_id: number
          dealer_name: string
          display_quantity: number
          first_order_date: string
          kam: string
          last_order_date: string
          login_nr: string
          max_price: number
          messe_quantity: number
          min_price: number
          order_count: number
          position_count: number
          standard_quantity: number
          total_invest: number
          total_quantity: number
          total_revenue: number
        }[]
      }
      get_sellin_product_totals: {
        Args: {
          p_dealer_id?: number
          p_from: string
          p_mode?: string
          p_search?: string
          p_to: string
        }
        Returns: {
          avg_price: number
          display_quantity: number
          ean: string
          first_order_date: string
          last_order_date: string
          max_price: number
          messe_quantity: number
          min_price: number
          order_count: number
          position_count: number
          product_id: number
          product_name: string
          sony_article: string
          standard_quantity: number
          total_quantity: number
          total_revenue: number
          unique_dealer_count: number
        }[]
      }
      get_sellin_product_totals_invest: {
        Args: {
          p_dealer_id?: number
          p_from: string
          p_mode?: string
          p_search?: string
          p_to: string
        }
        Returns: {
          avg_price: number
          display_quantity: number
          ean: string
          first_order_date: string
          last_order_date: string
          max_price: number
          messe_quantity: number
          min_price: number
          order_count: number
          position_count: number
          product_id: number
          product_name: string
          sony_article: string
          standard_quantity: number
          total_invest: number
          total_quantity: number
          total_revenue: number
          unique_dealer_count: number
        }[]
      }
      get_standard_order_invest_details: {
        Args: { p_ids: number[] }
        Returns: {
          submission_id: number
          total_invest: number
          total_quantity: number
        }[]
      }
      get_standard_order_invest_kpi: {
        Args: { p_from?: string; p_search?: string; p_to?: string }
        Returns: {
          total_invest: number
          total_quantity: number
        }[]
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      jwt_login_nr: { Args: Record<PropertyKey, never>; Returns: string }
      jwt_role: { Args: Record<PropertyKey, never>; Returns: string }
      link_admin_to_dealer: {
        Args: {
          p_auth_user_id: string
          p_dealer_id: number
          p_login_email: string
        }
        Returns: undefined
      }
      recalculate_campaign_dealer_target: {
        Args: { p_campaign_id: number; p_dealer_id: number }
        Returns: undefined
      }
      report_areas_v2: {
        Args: {
          p_category?: string
          p_dealer_id?: number
          p_ean?: string
          p_from: string
          p_gruppe?: string
          p_mode?: string
          p_ph2?: string
          p_ph3?: string
          p_product_id?: number
          p_search?: string
          p_to: string
        }
        Returns: {
          ph2: string
          total_invest: number
          total_quantity: number
          total_revenue: number
        }[]
      }
      report_dashboard_v2: {
        Args: {
          p_category?: string
          p_dealer_id?: number
          p_ean?: string
          p_from: string
          p_gruppe?: string
          p_mode?: string
          p_ph2?: string
          p_ph3?: string
          p_product_id?: number
          p_search?: string
          p_to: string
        }
        Returns: {
          dealer_count: number
          display_quantity: number
          messe_quantity: number
          order_count: number
          position_count: number
          product_count: number
          standard_quantity: number
          total_invest: number
          total_quantity: number
          total_revenue: number
        }[]
      }
      report_dealers_v2: {
        Args: {
          p_category?: string
          p_dealer_id?: number
          p_ean?: string
          p_from: string
          p_gruppe?: string
          p_mode?: string
          p_ph2?: string
          p_ph3?: string
          p_product_id?: number
          p_search?: string
          p_to: string
        }
        Returns: {
          avg_price: number
          city: string
          dealer_id: number
          dealer_name: string
          display_quantity: number
          first_order_date: string
          kam: string
          last_order_date: string
          login_nr: string
          max_price: number
          messe_quantity: number
          min_price: number
          order_count: number
          position_count: number
          standard_quantity: number
          total_invest: number
          total_quantity: number
          total_revenue: number
        }[]
      }
      report_order_items_v2: {
        Args: {
          p_category?: string
          p_dealer_id?: number
          p_ean?: string
          p_from: string
          p_gruppe?: string
          p_mode?: string
          p_ph2?: string
          p_ph3?: string
          p_product_id?: number
          p_search?: string
          p_to: string
        }
        Returns: {
          category: string
          city: string
          created_at: string
          customer_number: string
          dealer_id: number
          dealer_name: string
          dealer_reference: string
          distributor: string
          ean: string
          gruppe: string
          invest: number
          item_id: number
          kam: string
          login_nr: string
          menge: number
          order_date: string
          order_number: string
          ph2: string
          ph3: string
          preis: number
          product_id: number
          product_name: string
          sellin_mode: string
          sony_article: string
          submission_id: number
          total_invest: number
          umsatz: number
        }[]
      }
      report_orders_v2: {
        Args: {
          p_category?: string
          p_dealer_id?: number
          p_ean?: string
          p_from: string
          p_gruppe?: string
          p_mode?: string
          p_ph2?: string
          p_ph3?: string
          p_product_id?: number
          p_search?: string
          p_to: string
        }
        Returns: {
          created_at: string
          dealer_name: string
          display_id: string
          order_date: string
          product_names: string
          submission_id: number
          total_amount: number
          total_invest: number
          total_quantity: number
        }[]
      }
      report_product_filters_v2: {
        Args: Record<PropertyKey, never>
        Returns: {
          category: string
          gruppe: string
          ph2: string
          ph3: string
        }[]
      }
      report_product_type: {
        Args: {
          p_article: string
          p_category: string
          p_name: string
          p_ph2: string
          p_ph3: string
          p_ph4: string
        }
        Returns: string
      }
      report_products_v2: {
        Args: {
          p_category?: string
          p_dealer_id?: number
          p_ean?: string
          p_from: string
          p_gruppe?: string
          p_mode?: string
          p_ph2?: string
          p_ph3?: string
          p_product_id?: number
          p_search?: string
          p_to: string
        }
        Returns: {
          avg_price: number
          category: string
          display_quantity: number
          ean: string
          first_order_date: string
          gruppe: string
          last_order_date: string
          max_price: number
          messe_quantity: number
          min_price: number
          order_count: number
          ph2: string
          ph3: string
          position_count: number
          product_id: number
          product_name: string
          sony_article: string
          standard_quantity: number
          total_invest: number
          total_quantity: number
          total_revenue: number
          unique_dealer_count: number
        }[]
      }
      resolve_order_display_price: {
        Args: { p_dealer_id: number; p_product_id: number }
        Returns: {
          expected_bestprice_allowed: boolean
          expected_price_source: string
          expected_pricing_group_code: string
          expected_unit_price: number
        }[]
      }
      resolve_order_expected_price: {
        Args: { p_dealer_id: number; p_product_id: number }
        Returns: {
          expected_bestprice_allowed: boolean
          expected_price_source: string
          expected_pricing_group_code: string
          expected_unit_price: number
        }[]
      }
      resolve_order_item_reference: {
        Args: {
          p_campaign_id: number
          p_dealer_id: number
          p_is_display_item: boolean
          p_is_project: boolean
          p_pricing_mode: string
          p_product_id: number
        }
        Returns: {
          expected_bestprice_allowed: boolean
          expected_price_source: string
          expected_pricing_group_code: string
          expected_unit_price: number
        }[]
      }
      restore_submission_item: {
        Args: { p_item_id: number }
        Returns: undefined
      }
    }
    Enums: {
      submission_type:
        | "verkauf"
        | "projekt"
        | "bestellung"
        | "support"
        | "cashback"
        | "order"
        | "project"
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
      submission_type: [
        "verkauf",
        "projekt",
        "bestellung",
        "support",
        "cashback",
        "order",
        "project",
      ],
    },
  },
} as const
