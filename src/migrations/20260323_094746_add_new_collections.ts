import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_users_roles" AS ENUM('admin', 'editor', 'user');
  CREATE TYPE "public"."enum_categories_type" AS ENUM('icon', 'image');
  CREATE TYPE "public"."enum_orders_status" AS ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled');
  CREATE TYPE "public"."enum_products_promo_badge" AS ENUM('new', 'best-seller', 'featured', 'flash');
  CREATE TYPE "public"."enum_products_formulation" AS ENUM('Liquid', 'Cream', 'Powder', 'Gel', 'Stick', 'Serum');
  CREATE TYPE "public"."enum_promotions_promo_type" AS ENUM('percentage', 'fixed');
  CREATE TYPE "public"."enum_promotions_platform_restriction" AS ENUM('both', 'app', 'web');
  CREATE TYPE "public"."enum_promotions_applies_to" AS ENUM('all', 'category', 'brand', 'products');
  CREATE TYPE "public"."enum_reviews_status" AS ENUM('pending', 'published', 'rejected');
  CREATE TYPE "public"."enum_virtual_try_on_ar_type" AS ENUM('lips', 'eyes', 'face');
  CREATE TYPE "public"."enum_virtual_try_on_tracking_precision" AS ENUM('high', 'standard');
  CREATE TYPE "public"."enum_virtual_try_on_finish_effect" AS ENUM('matte', 'gloss', 'metallic', 'sheer');
  CREATE TYPE "public"."enum_home_mobile_hero_slider_content_position" AS ENUM('items-start pt-10', 'items-center', 'items-end pb-10');
  CREATE TYPE "public"."enum_home_mobile_hero_slider_overlay_opacity" AS ENUM('bg-transparent', 'bg-black/20', 'bg-black/50', 'bg-black/80');
  CREATE TYPE "public"."enum_home_mobile_hero_slider_image_fit" AS ENUM('cover', 'contain', 'fill', 'none');
  CREATE TYPE "public"."enum_home_desktop_hero_main_hero_overlay" AS ENUM('bg-transparent', 'bg-gradient-to-r from-black/20 to-transparent', 'bg-gradient-to-r from-black/40 to-transparent', 'bg-gradient-to-r from-black/60 to-transparent', 'bg-black/20', 'bg-black/40', 'bg-black/60');
  CREATE TYPE "public"."enum_home_desktop_hero_right_card1_overlay" AS ENUM('bg-transparent', 'bg-black/20', 'bg-black/40', 'bg-black/60');
  CREATE TYPE "public"."enum_home_desktop_hero_right_card2_overlay" AS ENUM('bg-transparent', 'bg-black/20', 'bg-black/40', 'bg-black/60');
  CREATE TABLE "users_roles" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_users_roles",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar
  );
  
  CREATE TABLE "categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"type" "enum_categories_type" DEFAULT 'icon' NOT NULL,
  	"icon" varchar,
  	"image_id" integer,
  	"link" varchar DEFAULT '/shop' NOT NULL,
  	"show_on_home" boolean DEFAULT true,
  	"show_on_shop" boolean DEFAULT true,
  	"priority" numeric DEFAULT 10,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "brands" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"logo_id" integer NOT NULL,
  	"country_flags_id" integer,
  	"flag_size" numeric DEFAULT 24,
  	"brand_banner_desktop_id" integer,
  	"brand_banner_tablet_id" integer,
  	"brand_banner_mobile_id" integer,
  	"origin_country" varchar,
  	"website" varchar,
  	"phone" varchar,
  	"description" varchar,
  	"is_premium" boolean DEFAULT false,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "orders_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"product_id" integer NOT NULL,
  	"quantity" numeric DEFAULT 1,
  	"price_at_purchase" numeric
  );
  
  CREATE TABLE "orders" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"user_id" integer NOT NULL,
  	"total" numeric NOT NULL,
  	"status" "enum_orders_status" DEFAULT 'pending',
  	"stripe_payment_intent_i_d" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "partners" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "products_promo_badge" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_products_promo_badge",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "products_variants_variant_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL
  );
  
  CREATE TABLE "products_variants" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"shade_name" varchar NOT NULL,
  	"tagline" varchar,
  	"size" varchar,
  	"inventory" numeric DEFAULT 0 NOT NULL,
  	"variant_short_description" varchar,
  	"variant_highlights_label1" varchar DEFAULT 'Concern',
  	"variant_highlights_value1" varchar,
  	"variant_highlights_label2" varchar DEFAULT 'Formulation',
  	"variant_highlights_value2" varchar,
  	"variant_highlights_label3" varchar DEFAULT 'Preference',
  	"variant_highlights_value3" varchar,
  	"variant_original_price" numeric,
  	"variant_selling_price" numeric,
  	"variant_discount_percent" numeric,
  	"variant_mobile_price" numeric,
  	"variant_new_user_price" numeric,
  	"vto_config_id" integer,
  	"color_hex" varchar,
  	"variant_featured_image_id" integer NOT NULL
  );
  
  CREATE TABLE "products" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar,
  	"featured" boolean DEFAULT false,
  	"stats_total_reviews" numeric DEFAULT 0,
  	"stats_average_rating" numeric DEFAULT 0,
  	"stats_total_stars_sum" numeric DEFAULT 0,
  	"base_original_price" numeric NOT NULL,
  	"base_selling_price" numeric NOT NULL,
  	"base_discount_percent" numeric,
  	"exclude_from_promotions" boolean DEFAULT false,
  	"video_url" varchar,
  	"brand_id" integer NOT NULL,
  	"main_category_id" integer NOT NULL,
  	"sub_category_id" integer,
  	"sold_by_id" integer NOT NULL,
  	"description" jsonb,
  	"ingredients" jsonb,
  	"how_to_use" jsonb,
  	"formulation" "enum_products_formulation",
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "promotions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"desktop_banner_id" integer NOT NULL,
  	"mobile_banner_id" integer NOT NULL,
  	"banner_link" varchar,
  	"promo_type" "enum_promotions_promo_type" NOT NULL,
  	"discount_value" numeric NOT NULL,
  	"start_date" timestamp(3) with time zone NOT NULL,
  	"end_date" timestamp(3) with time zone NOT NULL,
  	"is_coupon_required" boolean DEFAULT false,
  	"coupon_code" varchar,
  	"usage_limit_per_user" numeric DEFAULT 1,
  	"total_usage_limit" numeric,
  	"platform_restriction" "enum_promotions_platform_restriction" DEFAULT 'both',
  	"applies_to" "enum_promotions_applies_to" DEFAULT 'all',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "promotions_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"categories_id" integer,
  	"brands_id" integer,
  	"products_id" integer
  );
  
  CREATE TABLE "reviews_review_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "reviews" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"status" "enum_reviews_status" DEFAULT 'pending',
  	"is_verified_purchase" boolean DEFAULT false,
  	"user_name" varchar NOT NULL,
  	"user_email" varchar NOT NULL,
  	"rating" numeric NOT NULL,
  	"product_id" integer NOT NULL,
  	"title" varchar NOT NULL,
  	"comment" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "virtual_try_on" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"vto_category_id" integer NOT NULL,
  	"ar_type" "enum_virtual_try_on_ar_type" NOT NULL,
  	"tracking_precision" "enum_virtual_try_on_tracking_precision" DEFAULT 'high',
  	"finish_effect" "enum_virtual_try_on_finish_effect" NOT NULL,
  	"reflection_intensity" numeric,
  	"blur_amount" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer,
  	"media_id" integer,
  	"categories_id" integer,
  	"brands_id" integer,
  	"orders_id" integer,
  	"partners_id" integer,
  	"products_id" integer,
  	"promotions_id" integer,
  	"reviews_id" integer,
  	"virtual_try_on_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "home_mobile_hero_slider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"headline" varchar,
  	"headline_color" varchar DEFAULT '#ffffff',
  	"sub" varchar,
  	"content_position" "enum_home_mobile_hero_slider_content_position" DEFAULT 'items-center',
  	"overlay_opacity" "enum_home_mobile_hero_slider_overlay_opacity" DEFAULT 'bg-black/50',
  	"product_image_id" integer,
  	"image_fit" "enum_home_mobile_hero_slider_image_fit" DEFAULT 'cover',
  	"link" varchar,
  	"button_text" varchar DEFAULT 'Shop Collection',
  	"show_button" boolean DEFAULT true
  );
  
  CREATE TABLE "home_desktop_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_desktop_hero" boolean DEFAULT true,
  	"main_hero_image_id" integer,
  	"main_hero_badge" varchar,
  	"main_hero_badge_color" varchar DEFAULT 'bg-primary-container',
  	"main_hero_headline" varchar,
  	"main_hero_headline_color" varchar DEFAULT '#ffffff',
  	"main_hero_overlay" "enum_home_desktop_hero_main_hero_overlay" DEFAULT 'bg-gradient-to-r from-black/40 to-transparent',
  	"main_hero_button_text" varchar DEFAULT 'Shop Now',
  	"main_hero_link" varchar,
  	"right_card1_image_id" integer,
  	"right_card1_eyebrow" varchar,
  	"right_card1_headline" varchar,
  	"right_card1_overlay" "enum_home_desktop_hero_right_card1_overlay" DEFAULT 'bg-black/20',
  	"right_card1_link" varchar,
  	"right_card2_image_id" integer,
  	"right_card2_eyebrow" varchar,
  	"right_card2_headline" varchar,
  	"right_card2_overlay" "enum_home_desktop_hero_right_card2_overlay" DEFAULT 'bg-black/20',
  	"right_card2_link" varchar
  );
  
  CREATE TABLE "home" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "users_roles" ADD CONSTRAINT "users_roles_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "categories" ADD CONSTRAINT "categories_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "brands" ADD CONSTRAINT "brands_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "brands" ADD CONSTRAINT "brands_country_flags_id_media_id_fk" FOREIGN KEY ("country_flags_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "brands" ADD CONSTRAINT "brands_brand_banner_desktop_id_media_id_fk" FOREIGN KEY ("brand_banner_desktop_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "brands" ADD CONSTRAINT "brands_brand_banner_tablet_id_media_id_fk" FOREIGN KEY ("brand_banner_tablet_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "brands" ADD CONSTRAINT "brands_brand_banner_mobile_id_media_id_fk" FOREIGN KEY ("brand_banner_mobile_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "orders_items" ADD CONSTRAINT "orders_items_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "orders_items" ADD CONSTRAINT "orders_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "orders" ADD CONSTRAINT "orders_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_promo_badge" ADD CONSTRAINT "products_promo_badge_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_variants_variant_gallery" ADD CONSTRAINT "products_variants_variant_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_variants_variant_gallery" ADD CONSTRAINT "products_variants_variant_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products_variants"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_variants" ADD CONSTRAINT "products_variants_vto_config_id_virtual_try_on_id_fk" FOREIGN KEY ("vto_config_id") REFERENCES "public"."virtual_try_on"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_variants" ADD CONSTRAINT "products_variants_variant_featured_image_id_media_id_fk" FOREIGN KEY ("variant_featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_variants" ADD CONSTRAINT "products_variants_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_brand_id_brands_id_fk" FOREIGN KEY ("brand_id") REFERENCES "public"."brands"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_main_category_id_categories_id_fk" FOREIGN KEY ("main_category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_sub_category_id_categories_id_fk" FOREIGN KEY ("sub_category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_sold_by_id_partners_id_fk" FOREIGN KEY ("sold_by_id") REFERENCES "public"."partners"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "promotions" ADD CONSTRAINT "promotions_desktop_banner_id_media_id_fk" FOREIGN KEY ("desktop_banner_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "promotions" ADD CONSTRAINT "promotions_mobile_banner_id_media_id_fk" FOREIGN KEY ("mobile_banner_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "promotions_rels" ADD CONSTRAINT "promotions_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."promotions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "promotions_rels" ADD CONSTRAINT "promotions_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "promotions_rels" ADD CONSTRAINT "promotions_rels_brands_fk" FOREIGN KEY ("brands_id") REFERENCES "public"."brands"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "promotions_rels" ADD CONSTRAINT "promotions_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_review_images" ADD CONSTRAINT "reviews_review_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "reviews_review_images" ADD CONSTRAINT "reviews_review_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews" ADD CONSTRAINT "reviews_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "virtual_try_on" ADD CONSTRAINT "virtual_try_on_vto_category_id_categories_id_fk" FOREIGN KEY ("vto_category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_brands_fk" FOREIGN KEY ("brands_id") REFERENCES "public"."brands"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_orders_fk" FOREIGN KEY ("orders_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_promotions_fk" FOREIGN KEY ("promotions_id") REFERENCES "public"."promotions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_virtual_try_on_fk" FOREIGN KEY ("virtual_try_on_id") REFERENCES "public"."virtual_try_on"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_mobile_hero_slider" ADD CONSTRAINT "home_mobile_hero_slider_product_image_id_media_id_fk" FOREIGN KEY ("product_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_mobile_hero_slider" ADD CONSTRAINT "home_mobile_hero_slider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_desktop_hero" ADD CONSTRAINT "home_desktop_hero_main_hero_image_id_media_id_fk" FOREIGN KEY ("main_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_desktop_hero" ADD CONSTRAINT "home_desktop_hero_right_card1_image_id_media_id_fk" FOREIGN KEY ("right_card1_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_desktop_hero" ADD CONSTRAINT "home_desktop_hero_right_card2_image_id_media_id_fk" FOREIGN KEY ("right_card2_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_desktop_hero" ADD CONSTRAINT "home_desktop_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "users_roles_order_idx" ON "users_roles" USING btree ("order");
  CREATE INDEX "users_roles_parent_idx" ON "users_roles" USING btree ("parent_id");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "categories_image_idx" ON "categories" USING btree ("image_id");
  CREATE INDEX "categories_updated_at_idx" ON "categories" USING btree ("updated_at");
  CREATE INDEX "categories_created_at_idx" ON "categories" USING btree ("created_at");
  CREATE UNIQUE INDEX "brands_name_idx" ON "brands" USING btree ("name");
  CREATE UNIQUE INDEX "brands_slug_idx" ON "brands" USING btree ("slug");
  CREATE INDEX "brands_logo_idx" ON "brands" USING btree ("logo_id");
  CREATE INDEX "brands_country_flags_idx" ON "brands" USING btree ("country_flags_id");
  CREATE INDEX "brands_brand_banner_desktop_idx" ON "brands" USING btree ("brand_banner_desktop_id");
  CREATE INDEX "brands_brand_banner_tablet_idx" ON "brands" USING btree ("brand_banner_tablet_id");
  CREATE INDEX "brands_brand_banner_mobile_idx" ON "brands" USING btree ("brand_banner_mobile_id");
  CREATE INDEX "brands_updated_at_idx" ON "brands" USING btree ("updated_at");
  CREATE INDEX "brands_created_at_idx" ON "brands" USING btree ("created_at");
  CREATE INDEX "orders_items_order_idx" ON "orders_items" USING btree ("_order");
  CREATE INDEX "orders_items_parent_id_idx" ON "orders_items" USING btree ("_parent_id");
  CREATE INDEX "orders_items_product_idx" ON "orders_items" USING btree ("product_id");
  CREATE INDEX "orders_user_idx" ON "orders" USING btree ("user_id");
  CREATE INDEX "orders_updated_at_idx" ON "orders" USING btree ("updated_at");
  CREATE INDEX "orders_created_at_idx" ON "orders" USING btree ("created_at");
  CREATE INDEX "partners_updated_at_idx" ON "partners" USING btree ("updated_at");
  CREATE INDEX "partners_created_at_idx" ON "partners" USING btree ("created_at");
  CREATE INDEX "products_promo_badge_order_idx" ON "products_promo_badge" USING btree ("order");
  CREATE INDEX "products_promo_badge_parent_idx" ON "products_promo_badge" USING btree ("parent_id");
  CREATE INDEX "products_variants_variant_gallery_order_idx" ON "products_variants_variant_gallery" USING btree ("_order");
  CREATE INDEX "products_variants_variant_gallery_parent_id_idx" ON "products_variants_variant_gallery" USING btree ("_parent_id");
  CREATE INDEX "products_variants_variant_gallery_image_idx" ON "products_variants_variant_gallery" USING btree ("image_id");
  CREATE INDEX "products_variants_order_idx" ON "products_variants" USING btree ("_order");
  CREATE INDEX "products_variants_parent_id_idx" ON "products_variants" USING btree ("_parent_id");
  CREATE INDEX "products_variants_vto_config_idx" ON "products_variants" USING btree ("vto_config_id");
  CREATE INDEX "products_variants_variant_featured_image_idx" ON "products_variants" USING btree ("variant_featured_image_id");
  CREATE UNIQUE INDEX "products_slug_idx" ON "products" USING btree ("slug");
  CREATE INDEX "products_brand_idx" ON "products" USING btree ("brand_id");
  CREATE INDEX "products_main_category_idx" ON "products" USING btree ("main_category_id");
  CREATE INDEX "products_sub_category_idx" ON "products" USING btree ("sub_category_id");
  CREATE INDEX "products_sold_by_idx" ON "products" USING btree ("sold_by_id");
  CREATE INDEX "products_updated_at_idx" ON "products" USING btree ("updated_at");
  CREATE INDEX "products_created_at_idx" ON "products" USING btree ("created_at");
  CREATE INDEX "promotions_desktop_banner_idx" ON "promotions" USING btree ("desktop_banner_id");
  CREATE INDEX "promotions_mobile_banner_idx" ON "promotions" USING btree ("mobile_banner_id");
  CREATE INDEX "promotions_updated_at_idx" ON "promotions" USING btree ("updated_at");
  CREATE INDEX "promotions_created_at_idx" ON "promotions" USING btree ("created_at");
  CREATE INDEX "promotions_rels_order_idx" ON "promotions_rels" USING btree ("order");
  CREATE INDEX "promotions_rels_parent_idx" ON "promotions_rels" USING btree ("parent_id");
  CREATE INDEX "promotions_rels_path_idx" ON "promotions_rels" USING btree ("path");
  CREATE INDEX "promotions_rels_categories_id_idx" ON "promotions_rels" USING btree ("categories_id");
  CREATE INDEX "promotions_rels_brands_id_idx" ON "promotions_rels" USING btree ("brands_id");
  CREATE INDEX "promotions_rels_products_id_idx" ON "promotions_rels" USING btree ("products_id");
  CREATE INDEX "reviews_review_images_order_idx" ON "reviews_review_images" USING btree ("_order");
  CREATE INDEX "reviews_review_images_parent_id_idx" ON "reviews_review_images" USING btree ("_parent_id");
  CREATE INDEX "reviews_review_images_image_idx" ON "reviews_review_images" USING btree ("image_id");
  CREATE INDEX "reviews_product_idx" ON "reviews" USING btree ("product_id");
  CREATE INDEX "reviews_updated_at_idx" ON "reviews" USING btree ("updated_at");
  CREATE INDEX "reviews_created_at_idx" ON "reviews" USING btree ("created_at");
  CREATE INDEX "virtual_try_on_vto_category_idx" ON "virtual_try_on" USING btree ("vto_category_id");
  CREATE INDEX "virtual_try_on_updated_at_idx" ON "virtual_try_on" USING btree ("updated_at");
  CREATE INDEX "virtual_try_on_created_at_idx" ON "virtual_try_on" USING btree ("created_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("categories_id");
  CREATE INDEX "payload_locked_documents_rels_brands_id_idx" ON "payload_locked_documents_rels" USING btree ("brands_id");
  CREATE INDEX "payload_locked_documents_rels_orders_id_idx" ON "payload_locked_documents_rels" USING btree ("orders_id");
  CREATE INDEX "payload_locked_documents_rels_partners_id_idx" ON "payload_locked_documents_rels" USING btree ("partners_id");
  CREATE INDEX "payload_locked_documents_rels_products_id_idx" ON "payload_locked_documents_rels" USING btree ("products_id");
  CREATE INDEX "payload_locked_documents_rels_promotions_id_idx" ON "payload_locked_documents_rels" USING btree ("promotions_id");
  CREATE INDEX "payload_locked_documents_rels_reviews_id_idx" ON "payload_locked_documents_rels" USING btree ("reviews_id");
  CREATE INDEX "payload_locked_documents_rels_virtual_try_on_id_idx" ON "payload_locked_documents_rels" USING btree ("virtual_try_on_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "home_mobile_hero_slider_order_idx" ON "home_mobile_hero_slider" USING btree ("_order");
  CREATE INDEX "home_mobile_hero_slider_parent_id_idx" ON "home_mobile_hero_slider" USING btree ("_parent_id");
  CREATE INDEX "home_mobile_hero_slider_product_image_idx" ON "home_mobile_hero_slider" USING btree ("product_image_id");
  CREATE INDEX "home_desktop_hero_order_idx" ON "home_desktop_hero" USING btree ("_order");
  CREATE INDEX "home_desktop_hero_parent_id_idx" ON "home_desktop_hero" USING btree ("_parent_id");
  CREATE INDEX "home_desktop_hero_main_hero_main_hero_image_idx" ON "home_desktop_hero" USING btree ("main_hero_image_id");
  CREATE INDEX "home_desktop_hero_right_card1_right_card1_image_idx" ON "home_desktop_hero" USING btree ("right_card1_image_id");
  CREATE INDEX "home_desktop_hero_right_card2_right_card2_image_idx" ON "home_desktop_hero" USING btree ("right_card2_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "users_roles" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "categories" CASCADE;
  DROP TABLE "brands" CASCADE;
  DROP TABLE "orders_items" CASCADE;
  DROP TABLE "orders" CASCADE;
  DROP TABLE "partners" CASCADE;
  DROP TABLE "products_promo_badge" CASCADE;
  DROP TABLE "products_variants_variant_gallery" CASCADE;
  DROP TABLE "products_variants" CASCADE;
  DROP TABLE "products" CASCADE;
  DROP TABLE "promotions" CASCADE;
  DROP TABLE "promotions_rels" CASCADE;
  DROP TABLE "reviews_review_images" CASCADE;
  DROP TABLE "reviews" CASCADE;
  DROP TABLE "virtual_try_on" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "home_mobile_hero_slider" CASCADE;
  DROP TABLE "home_desktop_hero" CASCADE;
  DROP TABLE "home" CASCADE;
  DROP TYPE "public"."enum_users_roles";
  DROP TYPE "public"."enum_categories_type";
  DROP TYPE "public"."enum_orders_status";
  DROP TYPE "public"."enum_products_promo_badge";
  DROP TYPE "public"."enum_products_formulation";
  DROP TYPE "public"."enum_promotions_promo_type";
  DROP TYPE "public"."enum_promotions_platform_restriction";
  DROP TYPE "public"."enum_promotions_applies_to";
  DROP TYPE "public"."enum_reviews_status";
  DROP TYPE "public"."enum_virtual_try_on_ar_type";
  DROP TYPE "public"."enum_virtual_try_on_tracking_precision";
  DROP TYPE "public"."enum_virtual_try_on_finish_effect";
  DROP TYPE "public"."enum_home_mobile_hero_slider_content_position";
  DROP TYPE "public"."enum_home_mobile_hero_slider_overlay_opacity";
  DROP TYPE "public"."enum_home_mobile_hero_slider_image_fit";
  DROP TYPE "public"."enum_home_desktop_hero_main_hero_overlay";
  DROP TYPE "public"."enum_home_desktop_hero_right_card1_overlay";
  DROP TYPE "public"."enum_home_desktop_hero_right_card2_overlay";`)
}
