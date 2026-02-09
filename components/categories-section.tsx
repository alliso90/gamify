"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Category {
  name: string;
  slug: string;
  description: string;
  color: string;
  icon: React.ReactNode;
}

interface CategoriesSectionProps {
  categories: Category[];
}

export default function CategoriesSection({ categories }: CategoriesSectionProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-16 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Browse by Category</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover games across different genres and find your next favorite adventure
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Link 
              href={`/categories/${category.slug}`}
              key={category.slug}
              className="block"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className={cn(
                "relative flex flex-col h-full rounded-lg overflow-hidden transition-all duration-300",
                "bg-gradient-to-br from-background to-muted border border-border",
                hoveredIndex === index ? "shadow-lg shadow-primary/10 transform -translate-y-1" : "shadow-md"
              )}>
                {/* Category Header */}
                <div className={cn(
                  "p-6 flex items-center",
                  `text-${category.color}-600 dark:text-${category.color}-400`
                )}>
                  <div className={cn(
                    "p-3 rounded-full mr-4 transition-colors duration-300",
                    `bg-${category.color}-100/10 dark:bg-${category.color}-900/10`
                  )}>
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold">{category.name}</h3>
                </div>

                {/* Category Content */}
                <div className="flex-1 p-6 pt-2">
                  <p className="text-muted-foreground">{category.description}</p>
                </div>

                {/* Category Footer */}
                <div className={cn(
                  "p-4 flex justify-end items-center transition-colors duration-300",
                  hoveredIndex === index ? "text-primary" : "text-muted-foreground"
                )}>
                  <span className="text-sm font-medium mr-1">Explore</span>
                  <ChevronRight className={cn(
                    "w-4 h-4 transition-transform duration-300",
                    hoveredIndex === index ? "transform translate-x-1" : ""
                  )} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}