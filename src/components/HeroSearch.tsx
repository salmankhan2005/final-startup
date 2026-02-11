import { Search, X } from "lucide-react";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

const HeroSearch = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("query") || "";
  const [input, setInput] = useState(query);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      setSearchParams({ query: input.trim() });
    } else {
      setSearchParams({});
    }
  };

  const clearSearch = () => {
    setInput("");
    setSearchParams({});
  };

  return (
    <section className="bg-primary py-16 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <p className="inline-block bg-accent text-accent-foreground px-4 py-1.5 rounded-sm font-bold text-sm tracking-wide mb-6 rotate-[-1deg]">
          PITCH, VOTE AND GROW
        </p>
        <h1 className="heading-primary mb-6">
          PITCH YOUR STARTUP,<br />
          CONNECT WITH ENTREPRENEURS
        </h1>
        <p className="text-primary-foreground/90 text-lg mb-8">
          Submit Ideas, Vote on Pitches, and Get Noticed in Virtual Competitions
        </p>
        <form onSubmit={handleSearch} className="relative max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Search Startup"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="search-input bg-background"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
            {input && (
              <button type="button" onClick={clearSearch} className="p-2 hover:bg-muted rounded-full transition-colors">
                <X size={20} />
              </button>
            )}
            <button type="submit" className="bg-foreground text-background p-2.5 rounded-full hover:opacity-80 transition-opacity">
              <Search size={20} />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default HeroSearch;
