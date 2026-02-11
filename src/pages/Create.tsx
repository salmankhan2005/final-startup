import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Send } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { db } from "@/lib/db";
import { startups } from "@/lib/schema";
import { syncUserWithDb } from "@/lib/auth-utils";
import { toast } from "sonner";

const CATEGORIES = ["Tech", "Health", "Education", "Environment", "Finance", "Travel", "Food"];

const Create = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [authorId, setAuthorId] = useState<number | null>(null);

  useEffect(() => {
    const fetchAuthor = async () => {
      if (user) {
        const author = await syncUserWithDb(user);
        if (author) setAuthorId(author.id);
      }
    };
    fetchAuthor();
  }, [user]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    image: "",
    pitch: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-2xl mx-auto px-6 py-20 text-center">
          <h1 className="text-3xl font-black mb-4">Please sign in first</h1>
          <p className="text-muted-foreground mb-6">You need to be logged in to submit a startup.</p>
          <Link
            to="/login"
            className="bg-primary text-primary-foreground font-bold px-8 py-3 rounded-full hover:opacity-90 transition-opacity"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.title.trim()) errs.title = "Title is required";
    if (!form.description.trim()) errs.description = "Description is required";
    if (!form.category) errs.category = "Select a category";
    if (!form.image.trim()) errs.image = "Image URL is required";
    if (!form.pitch.trim()) errs.pitch = "Pitch is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || !authorId) return;

    setIsSubmitting(true);
    try {
      const slug = form.title.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, "");

      await db.insert(startups).values({
        title: form.title,
        slug,
        description: form.description,
        category: form.category,
        image: form.image,
        pitch: form.pitch,
        authorId: authorId,
      });

      toast.success("Startup submitted successfully!");
      navigate("/");
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("Failed to submit startup. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (field: string) =>
    `w-full rounded-2xl border-[3px] px-5 py-3.5 text-base font-medium placeholder:text-muted-foreground/60 focus:outline-none transition-colors ${errors[field] ? "border-destructive" : "border-foreground/20 focus:border-foreground"
    }`;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="bg-primary py-12 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="heading-primary mb-4">SUBMIT YOUR STARTUP</h1>
          <p className="text-primary-foreground/90 text-lg">
            Share your idea with the community and get noticed!
          </p>
        </div>
      </section>

      <main className="max-w-2xl mx-auto px-6 py-12">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="text-sm font-bold uppercase tracking-wide mb-2 block">Title</label>
            <input
              className={inputClass("title")}
              placeholder="Startup Name"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            {errors.title && <p className="text-destructive text-sm mt-1 font-medium">{errors.title}</p>}
          </div>

          <div>
            <label className="text-sm font-bold uppercase tracking-wide mb-2 block">Description</label>
            <textarea
              className={`${inputClass("description")} min-h-[100px] resize-none`}
              placeholder="A short description of your startup"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
            {errors.description && <p className="text-destructive text-sm mt-1 font-medium">{errors.description}</p>}
          </div>

          <div>
            <label className="text-sm font-bold uppercase tracking-wide mb-2 block">Category</label>
            <select
              className={inputClass("category")}
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option value="">Select a category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            {errors.category && <p className="text-destructive text-sm mt-1 font-medium">{errors.category}</p>}
          </div>

          <div>
            <label className="text-sm font-bold uppercase tracking-wide mb-2 block">Image URL</label>
            <input
              className={inputClass("image")}
              placeholder="https://example.com/image.jpg"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
            />
            {errors.image && <p className="text-destructive text-sm mt-1 font-medium">{errors.image}</p>}
          </div>

          <div>
            <label className="text-sm font-bold uppercase tracking-wide mb-2 block">Pitch</label>
            <textarea
              className={`${inputClass("pitch")} min-h-[200px]`}
              placeholder="Describe your idea, problem, and solution. Supports markdown (## headings, - lists)"
              value={form.pitch}
              onChange={(e) => setForm({ ...form, pitch: e.target.value })}
            />
            {errors.pitch && <p className="text-destructive text-sm mt-1 font-medium">{errors.pitch}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary text-primary-foreground font-black py-4 rounded-full text-lg flex items-center justify-center gap-3 hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {isSubmitting ? "Submitting..." : "Submit Your Pitch"}
            <Send size={20} />
          </button>
        </form>
      </main>
    </div>
  );
};

export default Create;
