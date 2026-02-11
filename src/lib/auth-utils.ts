import { db } from "./db";
import { authors } from "./schema";
import { eq } from "drizzle-orm";
import { User } from "firebase/auth";

export const syncUserWithDb = async (user: User) => {
    if (!user) return null;

    try {
        const existing = await db
            .select()
            .from(authors)
            .where(eq(authors.firebaseUid, user.uid))
            .limit(1);

        if (existing.length > 0) {
            return existing[0];
        }

        // Create new author if doesn't exist
        const [newAuthor] = await db
            .insert(authors)
            .values({
                firebaseUid: user.uid,
                name: user.displayName || "Anonymous",
                username: user.email?.split("@")[0] || user.uid.substring(0, 8),
                email: user.email || `${user.uid}@placeholder.com`,
                image: user.photoURL,
                bio: "",
            })
            .returning();

        return newAuthor;
    } catch (error) {
        console.error("Error syncing user:", error);
        return null;
    }
};
