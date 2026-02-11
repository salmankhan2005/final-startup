import { Link } from "react-router-dom";
import { Eye } from "lucide-react";
import type { Startup } from "@/lib/data";

const StartupCard = ({ startup }: { startup: Startup }) => {
  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="startup-card flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <span className="tag">{startup.date || formatDate(startup.createdAt)}</span>
        <span className="flex items-center gap-1 text-muted-foreground text-sm font-medium">
          <Eye size={16} className="text-primary" />
          {startup.views || 0}
        </span>
      </div>

      <div className="flex items-center justify-between mb-4">
        <Link to={`/profile/${startup.author?.firebaseUid || startup.authorId}`}>
          <div className="flex items-center gap-3">
            <img
              src={startup.author?.image || `https://api.dicebear.com/9.x/adventurer/svg?seed=${startup.author?.name}`}
              alt={startup.author?.name}
              className="w-10 h-10 rounded-full bg-muted"
            />
            <div>
              <p className="text-sm font-bold line-clamp-1">{startup.author?.name}</p>
              <p className="text-xs text-muted-foreground">{startup.date || formatDate(startup.createdAt)}</p>
            </div>
          </div>
        </Link>
        <span className="text-sm font-bold bg-primary/10 text-primary px-3 py-1 rounded-full">
          {startup.category}
        </span>
      </div>

      <h3 className="text-xl font-bold mb-3">{startup.title}</h3>

      <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
        {startup.description}
      </p>

      <img
        src={startup.image}
        alt={startup.title}
        className="w-full h-40 object-cover rounded-xl mb-4"
      />

      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold">{startup.category}</span>
        <Link
          to={`/startup/${startup.id}`}
          className="bg-foreground text-background px-5 py-2 rounded-full text-sm font-bold hover:opacity-80 transition-opacity"
        >
          Details
        </Link>
      </div>
    </div>
  );
};

export default StartupCard;
