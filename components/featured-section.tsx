import { Game } from "@/lib/types";
import GameCard from "./game-card";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

interface FeaturedSectionProps {
  title: string;
  description?: string;
  games: Game[];
  viewAllLink?: string;
}

export default function FeaturedSection({ 
  title, 
  description, 
  games,
  viewAllLink
}: FeaturedSectionProps) {
  if (games.length === 0) return null;

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">{title}</h2>
            {description && (
              <p className="text-muted-foreground max-w-2xl">{description}</p>
            )}
          </div>
          {viewAllLink && (
            <Link 
              href={viewAllLink}
              className="text-primary flex items-center mt-2 md:mt-0 group hover:underline"
            >
              View All 
              <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {games.map((game, index) => (
            <GameCard 
              key={game.id} 
              game={game} 
              priority={index < 4}
            />
          ))}
        </div>
      </div>
    </section>
  );
}