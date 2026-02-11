import { useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import HeroSearch from "@/components/HeroSearch";
import StartupCard from "@/components/StartupCard";
import { useEffect, useState } from "react";
import { db } from "@/lib/db";
import { startups } from "@/lib/schema";
import { desc } from "drizzle-orm";
import type { Startup } from "@/lib/data";

const Index = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query")?.toLowerCase() || "";
  const [data, setData] = useState<Startup[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const results = await db.query.startups.findMany({
          with: { author: true },
          orderBy: [desc(startups.createdAt)],
        });
        setData(results);
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filtered = query
    ? data.filter(
      (s) =>
        s.title.toLowerCase().includes(query) ||
        s.category.toLowerCase().includes(query) ||
        s.author?.name?.toLowerCase().includes(query)
    )
    : data;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSearch />
      <main className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-8">
          {query ? `Search results for "${query}"` : "All Startups"}
        </h2>
        {loading ? (
          <p className="text-center text-muted-foreground text-lg mt-8">Loading startups...</p>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((startup) => (
                <StartupCard key={startup.id} startup={startup} />
              ))}
            </div>
            {filtered.length === 0 && (
              <p className="text-center text-muted-foreground text-lg mt-8">
                No startups found matching your search.
              </p>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default Index;
