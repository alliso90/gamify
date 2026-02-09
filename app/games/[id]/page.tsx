"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  ShoppingCart, 
  Calendar, 
  Tag, 
  Monitor, 
  ChevronLeft, 
  ChevronRight, 
  Star
} from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { getGameById } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function GamePage() {
  const params = useParams();
  const router = useRouter();
  const [activeScreenshot, setActiveScreenshot] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Get game data based on the ID from the URL
  const gameId = params.id as string;
  const game = getGameById(gameId);

  // Format date consistently for both server and client
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // If game not found, handle gracefully
  if (!game) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Game Not Found</h1>
        <p className="mb-8">The game you're looking for doesn't exist or has been removed.</p>
        <Link
          href="/games"
          className="px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
        >
          Browse Games
        </Link>
      </div>
    );
  }

  const hasDiscount = !!game.discountedPrice;
  const discountPercentage = hasDiscount 
    ? Math.round(((game.price - game.discountedPrice!) / game.price) * 100) 
    : 0;

  const handlePrevScreenshot = () => {
    setActiveScreenshot((prev) => 
      prev === 0 ? game.screenshots.length - 1 : prev - 1
    );
  };

  const handleNextScreenshot = () => {
    setActiveScreenshot((prev) => 
      prev === game.screenshots.length - 1 ? 0 : prev + 1
    );
  };

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
  };

  const handleShare = () => {
    if (typeof window !== 'undefined' && navigator.share) {
      navigator.share({
        title: game.title,
        text: `Check out ${game.title} on GameVerse!`,
        url: window.location.href,
      }).catch((error) => {
        console.log('Error sharing:', error);
      });
    } else if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const addToCart = () => {
    console.log(`Adding ${game.title} to cart`);
    // Add cart logic here
  };

  return (
    <div>
      {/* Back button and navigation */}
      <div className="bg-background">
        <div className="container mx-auto px-4 py-4">
          <button
            onClick={() => router.back()}
            className="flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </button>
        </div>
      </div>

      {/* Game banner */}
      <div className="relative w-full h-[40vh] md:h-[50vh] overflow-hidden">
        <Image
          src={game.bannerUrl}
          alt={game.title}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 -mt-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2">
            {/* Game info header */}
            <div className="bg-card rounded-lg p-6 shadow-lg mb-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                <h1 className="text-3xl md:text-4xl font-bold">{game.title}</h1>
                <div className="flex items-center mt-2 md:mt-0 space-x-2">
                  <button
                    onClick={toggleWishlist}
                    className={cn(
                      "p-2 rounded-full transition-colors",
                      isWishlisted 
                        ? "bg-primary/20 text-primary" 
                        : "bg-muted hover:bg-muted/80"
                    )}
                    aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                  >
                    <Heart className="h-5 w-5" fill={isWishlisted ? "currentColor" : "none"} />
                  </button>
                  {mounted && (
                    <button
                      onClick={handleShare}
                      className="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
                      aria-label="Share"
                    >
                      <Share2 className="h-5 w-5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {game.genres.map((genre) => (
                  <Link
                    key={genre}
                    href={`/categories/${genre.toLowerCase()}`}
                    className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm hover:bg-primary/20 transition-colors"
                  >
                    {genre}
                  </Link>
                ))}
              </div>

              <div className="flex flex-col md:flex-row md:items-center text-sm text-muted-foreground gap-4 md:gap-6">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>Released: {formatDate(game.releaseDate)}</span>
                </div>
                <div className="flex items-center">
                  <Tag className="h-4 w-4 mr-2" />
                  <span>Developer: {game.developer}</span>
                </div>
                <div className="flex items-center">
                  <Monitor className="h-4 w-4 mr-2" />
                  <span>Publisher: {game.publisher}</span>
                </div>
                <div className="flex items-center">
                  <Star className="h-4 w-4 mr-2 text-yellow-400 fill-yellow-400" />
                  <span>{game.rating.toFixed(1)} Rating</span>
                </div>
              </div>
            </div>

            {/* Screenshots carousel */}
            <div className="bg-card rounded-lg p-6 shadow-lg mb-8">
              <h2 className="text-xl font-bold mb-4">Screenshots</h2>
              <div className="relative rounded-lg overflow-hidden">
                <div className="aspect-video relative">
                  <Image
                    src={game.screenshots[activeScreenshot]}
                    alt={`${game.title} screenshot ${activeScreenshot + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
                <button
                  onClick={handlePrevScreenshot}
                  className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  onClick={handleNextScreenshot}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                  aria-label="Next screenshot"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-1">
                  {game.screenshots.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveScreenshot(index)}
                      className={cn(
                        "w-2 h-2 rounded-full transition-all",
                        index === activeScreenshot ? "bg-white w-4" : "bg-white/50"
                      )}
                      aria-label={`Go to screenshot ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
              <div className="flex mt-3 space-x-2 overflow-x-auto pb-2">
                {game.screenshots.map((screenshot, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveScreenshot(index)}
                    className={cn(
                      "flex-shrink-0 w-24 h-14 rounded overflow-hidden border-2 transition-all",
                      index === activeScreenshot ? "border-primary" : "border-transparent"
                    )}
                  >
                    <Image
                      src={screenshot}
                      alt={`Thumbnail ${index + 1}`}
                      width={96}
                      height={56}
                      className="object-cover w-full h-full"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Game description */}
            <div className="bg-card rounded-lg p-6 shadow-lg mb-8">
              <h2 className="text-xl font-bold mb-4">About The Game</h2>
              <p className="text-card-foreground/90 leading-relaxed">
                {game.description}
              </p>
              <div className="mt-6">
                <h3 className="font-bold mb-2">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {game.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Purchase info */}
          <div className="lg:sticky lg:top-20 h-fit">
            <div className="bg-card rounded-lg shadow-lg overflow-hidden">
              <div className="aspect-video relative">
                <Image
                  src={game.thumbnailUrl}
                  alt={game.title}
                  fill
                  className="object-cover"
                />
                {hasDiscount && (
                  <div className="absolute top-2 right-2 bg-rose-600 text-white text-sm font-bold px-3 py-1 rounded-full">
                    -{discountPercentage}%
                  </div>
                )}
              </div>
              <div className="p-6" id="buy">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold">Buy Now</h3>
                    <p className="text-sm text-muted-foreground">Digital Download</p>
                  </div>
                  <div className="text-right">
                    {hasDiscount ? (
                      <>
                        <div className="text-2xl font-bold">${game.discountedPrice?.toFixed(2)}</div>
                        <div className="text-sm text-muted-foreground line-through">${game.price.toFixed(2)}</div>
                      </>
                    ) : (
                      <div className="text-2xl font-bold">${game.price.toFixed(2)}</div>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={addToCart}
                    className="w-full py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="h-5 w-5" />
                    Add to Cart
                  </button>
                  <button
                    onClick={toggleWishlist}
                    className={cn(
                      "w-full py-3 rounded-md font-medium flex items-center justify-center gap-2 transition-colors",
                      isWishlisted
                        ? "bg-primary/10 text-primary hover:bg-primary/20"
                        : "bg-card text-card-foreground border border-border hover:bg-muted"
                    )}
                  >
                    <Heart className="h-5 w-5" fill={isWishlisted ? "currentColor" : "none"} />
                    {isWishlisted ? "Wishlisted" : "Add to Wishlist"}
                  </button>
                </div>

                <div className="mt-6 space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Available on</h4>
                    <div className="flex flex-wrap gap-2">
                      {game.platforms.map((platform) => (
                        <span
                          key={platform}
                          className="bg-muted text-muted-foreground px-3 py-1 rounded text-sm"
                        >
                          {platform}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-border">
                  <h4 className="font-medium mb-3">Game Information</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex justify-between">
                      <span className="text-muted-foreground">Developer</span>
                      <span className="font-medium">{game.developer}</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-muted-foreground">Publisher</span>
                      <span className="font-medium">{game.publisher}</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-muted-foreground">Release Date</span>
                      <span className="font-medium">{formatDate(game.releaseDate)}</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-muted-foreground">Rating</span>
                      <span className="font-medium flex items-center">
                        <Star className="h-4 w-4 mr-1 text-yellow-400 fill-yellow-400" />
                        {game.rating.toFixed(1)}/5
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}