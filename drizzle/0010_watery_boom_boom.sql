CREATE TABLE "addresses" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" varchar(255) NOT NULL,
	"label" varchar(50) DEFAULT 'Home' NOT NULL,
	"full_name" varchar(255) NOT NULL,
	"phone" varchar(30) NOT NULL,
	"street" text NOT NULL,
	"city" varchar(120) NOT NULL,
	"state" varchar(120) DEFAULT '' NOT NULL,
	"postal_code" varchar(30) DEFAULT '' NOT NULL,
	"country" varchar(120) DEFAULT '' NOT NULL,
	"latitude" double precision,
	"longitude" double precision,
	"is_default" boolean DEFAULT false NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "addresses" ADD CONSTRAINT "addresses_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;