import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import StartupCard from "@/components/StartupCard";
import { useEffect, useState } from "react";
import { db } from "@/lib/db";
import { authors, startups } from "@/lib/schema";
import { eq, desc } from "drizzle-orm";
import type { Startup } from "@/lib/data";

type Author = {
  id: number;
  firebaseUid: string;
  name: string;
  username: string;
  email: string;
  image: string | null;
  bio: string | null;
};

const Profile = () => {
  const { username: id } = useParams(); // Using 'username' param as 'id' or 'uid'
  const [profile, setProfile] = useState<Author | null>(null);
  const [userStartups, setUserStartups] = useState<Startup[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      setLoading(true);
      try {
        // Try searching by firebaseUid first
        let author = await db.query.authors.findFirst({
          where: eq(authors.firebaseUid, id),
        });

        // If not found, try searching by numeric id (for legacy or direct links)
        if (!author && !isNaN(Number(id))) {
          author = await db.query.authors.findFirst({
            where: eq(authors.id, Number(id)),
          });
        }

        if (author) {
          setProfile(author);
          const results = await db.query.startups.findMany({
            where: eq(startups.authorId, author.id),
            with: { author: true },
            orderBy: [desc(startups.createdAt)],
          });
          setUserStartups(results);
        }
      } catch (error) {
        console.error("Profile fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
          <p className="text-xl">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">User Not Found</h1>
          <Link to="/" className="text-primary font-semibold hover:underline">
            ← Back to directory
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="bg-primary py-12 px-6">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          <img
            src={profile.image || `https://api.dicebear.com/9.x/adventurer/svg?seed=${profile.name}`}
            alt={profile.name}
            className="w-28 h-28 rounded-full bg-muted border-4 border-background mb-4"
          />
          <h1 className="text-3xl font-black text-primary-foreground mb-1">{profile.name}</h1>
          <p className="text-primary-foreground/80 font-medium mb-2">@{profile.username}</p>
          <p className="text-primary-foreground/90 text-lg max-w-lg">{profile.bio}</p>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-8">
          All Startups by {profile.name}
        </h2>
        {userStartups.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userStartups.map((startup) => (
              <StartupCard key={startup.id} startup={startup} />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground text-lg">
            No startups yet.
          </p>
        )}
      </main>
    </div>
  );
};

export default Profile;
