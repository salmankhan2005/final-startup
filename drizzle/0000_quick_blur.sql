CREATE TABLE "authors" (
	"id" serial PRIMARY KEY NOT NULL,
	"firebase_uid" varchar(255) NOT NULL,
	"name" varchar(255) NOT NULL,
	"username" varchar(255) NOT NULL,
	"email" varchar(255) NOT NULL,
	"image" text,
	"bio" text,
	CONSTRAINT "authors_firebase_uid_unique" UNIQUE("firebase_uid"),
	CONSTRAINT "authors_username_unique" UNIQUE("username"),
	CONSTRAINT "authors_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "playlist_startups" (
	"id" serial PRIMARY KEY NOT NULL,
	"playlist_id" integer NOT NULL,
	"startup_id" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "playlists" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" varchar(255) NOT NULL,
	"slug" varchar(255) NOT NULL,
	CONSTRAINT "playlists_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "startups" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" varchar(255) NOT NULL,
	"slug" varchar(255) NOT NULL,
	"description" text NOT NULL,
	"category" varchar(255) NOT NULL,
	"image" text NOT NULL,
	"pitch" text,
	"views" integer DEFAULT 0,
	"author_id" integer NOT NULL,
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "startups_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
ALTER TABLE "playlist_startups" ADD CONSTRAINT "playlist_startups_playlist_id_playlists_id_fk" FOREIGN KEY ("playlist_id") REFERENCES "public"."playlists"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "playlist_startups" ADD CONSTRAINT "playlist_startups_startup_id_startups_id_fk" FOREIGN KEY ("startup_id") REFERENCES "public"."startups"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "startups" ADD CONSTRAINT "startups_author_id_authors_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."authors"("id") ON DELETE no action ON UPDATE no action;