import { Gamepad2, Sword, Car, Brain, CrosshairIcon as CrosshairsIcon, Trophy, Users, Ghost } from "lucide-react";

import HeroSection from "@/components/hero-section";
import FeaturedSection from "@/components/featured-section";
import CategoriesSection from "@/components/categories-section";
import { 
  getFeaturedGames, 
  getTrendingGames, 
  games 
} from "@/lib/data";

export default function Home() {
  const featuredGames = getFeaturedGames();
  const trendingGames = getTrendingGames();
  
  // Sample discounted games
  const discountedGames = games.filter(game => game.discountedPrice);

  // Categories for the categories section
  const categories = [
    {
      name: "Action",
      slug: "action",
      description: "Fast-paced games focused on combat and movement with high intensity gameplay",
      color: "rose",
      icon: <Sword className="w-6 h-6" />
    },
    {
      name: "Adventure",
      slug: "adventure",
      description: "Story-driven games with exploration, puzzle-solving, and interactive narratives",
      color: "amber",
      icon: <Gamepad2 className="w-6 h-6" />
    },
    {
      name: "Racing",
      slug: "racing",
      description: "High-speed competitive games featuring vehicles and track-based gameplay",
      color: "blue",
      icon: <Car className="w-6 h-6" />
    },
    {
      name: "Strategy",
      slug: "strategy",
      description: "Games that require careful thinking, planning, and resource management",
      color: "emerald",
      icon: <Brain className="w-6 h-6" />
    },
    {
      name: "Shooter",
      slug: "shooter",
      description: "Action games focused on weapon-based combat from first or third-person perspectives",
      color: "orange",
      icon: <CrosshairsIcon className="w-6 h-6" />
    },
    {
      name: "Sports",
      slug: "sports",
      description: "Simulations of traditional sports as well as extreme sports and competitions",
      color: "cyan",
      icon: <Trophy className="w-6 h-6" />
    },
    {
      name: "Multiplayer",
      slug: "multiplayer",
      description: "Games designed for multiple players to compete or cooperate together",
      color: "purple",
      icon: <Users className="w-6 h-6" />
    },
    {
      name: "Horror",
      slug: "horror",
      description: "Atmospheric games designed to frighten players with suspense and terror",
      color: "slate",
      icon: <Ghost className="w-6 h-6" />
    }
  ];

  return (
    <>
      <HeroSection games={featuredGames} />
      
      <FeaturedSection 
        title="Trending Now" 
        description="The hottest games that everyone's playing right now" 
        games={trendingGames}
        viewAllLink="/trending"
      />
      
      <CategoriesSection categories={categories} />
      
      <FeaturedSection 
        title="Special Offers" 
        description="Limited-time deals you don't want to miss" 
        games={discountedGames}
        viewAllLink="/deals"
      />
    </>
  );
}