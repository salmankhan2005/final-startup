import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Eye } from "lucide-react";
import Navbar from "@/components/Navbar";
import { useEffect, useState } from "react";
import { db } from "@/lib/db";
import { startups } from "@/lib/schema";
import { eq } from "drizzle-orm";
import type { Startup } from "@/lib/data";

const StartupDetail = () => {
  const { id } = useParams();
  const [startup, setStartup] = useState<Startup | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStartup = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const result = await db.query.startups.findFirst({
          where: eq(startups.id, Number(id)),
          with: { author: true },
        });
        setStartup(result || null);
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStartup();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
          <p className="text-xl">Loading...</p>
        </div>
      </div>
    );
  }

  if (!startup) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Startup Not Found</h1>
          <Link to="/" className="text-primary font-semibold hover:underline">
            ← Back to directory
          </Link>
        </div>
      </div>
    );
  }

  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="bg-primary py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="inline-block bg-accent text-accent-foreground px-4 py-1.5 rounded-sm font-bold text-sm tracking-wide mb-4 rotate-[-1deg] uppercase">
            {formatDate(startup.createdAt)}
          </p>
          <h1 className="heading-primary mb-4 uppercase">{startup.title}</h1>
          <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto">
            {startup.description}
          </p>
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground font-medium transition-colors"
          >
            <ArrowLeft size={18} />
            Back to directory
          </Link>
          <span className="flex items-center gap-2 bg-secondary text-secondary-foreground px-4 py-2 rounded-full font-semibold text-sm">
            <Eye size={16} className="text-primary" />
            {startup.views || 0} Views
          </span>
        </div>

        <img
          src={startup.image}
          alt={startup.title}
          className="w-full h-80 object-cover rounded-2xl mb-8"
        />

        <Link to={`/profile/${startup.author?.firebaseUid}`} className="flex items-center gap-4 mb-8 hover:opacity-80 transition-opacity">
          <img
            src={startup.author?.image || `https://api.dicebear.com/9.x/adventurer/svg?seed=${startup.author?.name}`}
            alt={startup.author?.name}
            className="w-16 h-16 rounded-full bg-muted"
          />
          <div>
            <p className="font-bold text-lg">{startup.author?.name}</p>
            <p className="text-muted-foreground text-sm">@{startup.author?.username}</p>
          </div>
          <span className="ml-auto tag">{startup.category}</span>
        </Link>

        {startup.pitch && (
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold mb-4">Pitch Details</h2>
            <div className="bg-muted rounded-2xl p-8">
              {startup.pitch.split("\n").map((line, i) => {
                if (line.startsWith("## ")) {
                  return (
                    <h3 key={i} className="text-xl font-bold mt-6 mb-3">
                      {line.replace("## ", "")}
                    </h3>
                  );
                }
                if (line.startsWith("- ")) {
                  return (
                    <li key={i} className="text-muted-foreground ml-4 mb-1">
                      {line.replace("- ", "")}
                    </li>
                  );
                }
                if (line.trim() === "") return <br key={i} />;
                return (
                  <p key={i} className="text-muted-foreground mb-2">
                    {line}
                  </p>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default StartupDetail;
