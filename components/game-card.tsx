"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { Game } from "@/lib/types";

interface GameCardProps {
  game: Game;
  priority?: boolean;
}

export default function GameCard({ game, priority = false }: GameCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const hasDiscount = !!game.discountedPrice;
  const discountPercentage = hasDiscount 
    ? Math.round(((game.price - game.discountedPrice!) / game.price) * 100) 
    : 0;

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  const addToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log(`Adding ${game.title} to cart`);
    // Add cart functionality here
  };

  return (
    <Link 
      href={`/games/${game.id}`}
      className="group block"
    >
      <div 
        className="bg-card rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image container with overlay */}
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image
            src={game.thumbnailUrl}
            alt={game.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={cn(
              "object-cover transition-transform duration-500",
              isHovered ? "scale-110" : "scale-100"
            )}
            priority={priority}
          />
          
          {/* Overlay with gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
            <div className="flex justify-between items-center">
              <span className="text-white font-medium">View Details</span>
              <div className="flex space-x-2">
                <button 
                  onClick={toggleFavorite}
                  className={cn(
                    "p-2 rounded-full backdrop-blur-sm bg-white/10 transition-colors",
                    isFavorite ? "text-rose-500" : "text-white hover:text-rose-500"
                  )}
                  aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
                >
                  <Heart className="h-5 w-5" fill={isFavorite ? "currentColor" : "none"} />
                </button>
                <button 
                  onClick={addToCart}
                  className="p-2 rounded-full backdrop-blur-sm bg-white/10 text-white hover:text-primary-foreground hover:bg-primary transition-colors"
                  aria-label="Add to cart"
                >
                  <ShoppingCart className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Platform badges */}
          <div className="absolute top-2 left-2 flex flex-wrap gap-1">
            {game.platforms.slice(0, 3).map((platform) => (
              <span 
                key={platform} 
                className="text-xs bg-black/70 backdrop-blur-sm text-white px-2 py-1 rounded"
              >
                {platform}
              </span>
            ))}
            {game.platforms.length > 3 && (
              <span className="text-xs bg-black/70 backdrop-blur-sm text-white px-2 py-1 rounded">
                +{game.platforms.length - 3}
              </span>
            )}
          </div>

          {/* Discount badge */}
          {hasDiscount && (
            <div className="absolute top-2 right-2 bg-rose-600 text-white text-xs font-bold px-2 py-1 rounded">
              -{discountPercentage}%
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between">
            <h3 className="font-bold text-lg line-clamp-1">{game.title}</h3>
            <div className="flex items-center ml-2 whitespace-nowrap">
              <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
              <span className="ml-1 text-sm font-medium">{game.rating.toFixed(1)}</span>
            </div>
          </div>

          <div className="mt-1 flex items-center text-sm text-muted-foreground">
            <span className="line-clamp-1">{game.developer}</span>
          </div>

          <div className="mt-1 flex flex-wrap gap-1">
            {game.genres.slice(0, 2).map((genre) => (
              <span 
                key={genre} 
                className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded"
              >
                {genre}
              </span>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center">
              {hasDiscount ? (
                <>
                  <span className="font-bold">${game.discountedPrice?.toFixed(2)}</span>
                  <span className="ml-2 text-sm text-muted-foreground line-through">${game.price.toFixed(2)}</span>
                </>
              ) : (
                <span className="font-bold">${game.price.toFixed(2)}</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}