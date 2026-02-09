"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { Game } from "@/lib/types";
import { cn } from "@/lib/utils";

interface HeroSectionProps {
  games: Game[];
}

export default function HeroSection({ games }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % games.length);
    }, 6000);
    
    return () => clearInterval(interval);
  }, [games.length]);

  const handleDotClick = (index: number) => {
    setActiveIndex(index);
  };

  if (games.length === 0) return null;

  // Format date consistently for both server and client
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <section className="relative w-full h-[80vh] min-h-[500px] max-h-[800px] overflow-hidden">
      {/* Carousel */}
      <div className="relative w-full h-full">
        {games.map((game, index) => (
          <div
            key={game.id}
            className={cn(
              "absolute inset-0 transition-opacity duration-1000",
              index === activeIndex && mounted ? "opacity-100 z-10" : "opacity-0 z-0"
            )}
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src={game.bannerUrl}
                alt={game.title}
                fill
                priority={index === 0}
                className="object-cover"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent"></div>
            </div>
            
            {/* Content */}
            <div className="container mx-auto px-4 h-full flex items-center relative z-10">
              <div className="max-w-xl">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                  {game.title}
                </h1>
                <p className="text-lg md:text-xl mb-6 line-clamp-3">
                  {game.description}
                </p>
                <div className="flex flex-wrap gap-3 mb-6">
                  {game.genres.slice(0, 3).map((genre) => (
                    <span
                      key={genre}
                      className="bg-primary/15 backdrop-blur-sm text-primary-foreground px-3 py-1 rounded-full text-sm"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
                <div className="flex items-center text-sm text-muted-foreground mb-8">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>Released: {formatDate(game.releaseDate)}</span>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href={`/games/${game.id}`}
                    className="px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
                  >
                    View Game
                  </Link>
                  <Link
                    href={`/games/${game.id}#buy`}
                    className="px-6 py-3 bg-card text-card-foreground border border-border rounded-md font-medium hover:bg-muted transition-colors"
                  >
                    {game.discountedPrice ? (
                      <span className="flex items-center">
                        <span className="font-bold">${game.discountedPrice.toFixed(2)}</span>
                        <span className="ml-2 text-muted-foreground line-through">${game.price.toFixed(2)}</span>
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </span>
                    ) : (
                      <span className="flex items-center">
                        <span className="font-bold">${game.price.toFixed(2)}</span>
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </span>
                    )}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Dots - Only show when mounted */}
      {mounted && (
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
          {games.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={cn(
                "w-2.5 h-2.5 rounded-full transition-all duration-300",
                index === activeIndex 
                  ? "w-8 bg-primary" 
                  : "bg-muted-foreground/50 hover:bg-muted-foreground"
              )}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}