import { pgTable, serial, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const authors = pgTable("authors", {
    id: serial("id").primaryKey(),
    firebaseUid: varchar("firebase_uid", { length: 255 }).notNull().unique(),
    name: varchar("name", { length: 255 }).notNull(),
    username: varchar("username", { length: 255 }).notNull().unique(),
    email: varchar("email", { length: 255 }).notNull().unique(),
    image: text("image"),
    bio: text("bio"),
});

export const startups = pgTable("startups", {
    id: serial("id").primaryKey(),
    title: varchar("title", { length: 255 }).notNull(),
    slug: varchar("slug", { length: 255 }).notNull().unique(),
    description: text("description").notNull(),
    category: varchar("category", { length: 255 }).notNull(),
    image: text("image").notNull(),
    pitch: text("pitch"),
    views: integer("views").default(0),
    authorId: integer("author_id").references(() => authors.id).notNull(),
    createdAt: timestamp("created_at").defaultNow(),
});

export const playlists = pgTable("playlists", {
    id: serial("id").primaryKey(),
    title: varchar("title", { length: 255 }).notNull(),
    slug: varchar("slug", { length: 255 }).notNull().unique(),
});

export const playlistStartups = pgTable("playlist_startups", {
    id: serial("id").primaryKey(),
    playlistId: integer("playlist_id").references(() => playlists.id).notNull(),
    startupId: integer("startup_id").references(() => startups.id).notNull(),
});

export const startupsRelations = relations(startups, ({ one }) => ({
    author: one(authors, {
        fields: [startups.authorId],
        references: [authors.id],
    }),
}));

export const authorsRelations = relations(authors, ({ many }) => ({
    startups: many(startups),
}));
