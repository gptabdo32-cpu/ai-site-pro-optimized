import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Eye, Copy, Star } from "lucide-react";

interface Template {
  id: string;
  name: string;
  category: string;
  image: string;
  rating: number;
  downloads: number;
  description: string;
}

const templates: Template[] = [
  {
    id: "1",
    name: "Portfolio Pro",
    category: "Portfolio",
    image: "Portfolio",
    rating: 4.8,
    downloads: 2543,
    description: "Professional portfolio template for designers and developers",
  },
  {
    id: "2",
    name: "E-Commerce Plus",
    category: "E-Commerce",
    image: "E-Commerce",
    rating: 4.9,
    downloads: 5234,
    description: "Complete e-commerce solution with shopping cart and payments",
  },
  {
    id: "3",
    name: "Blog Minimal",
    category: "Blog",
    image: "Blog",
    rating: 4.7,
    downloads: 1823,
    description: "Clean and minimal blog template for content creators",
  },
  {
    id: "4",
    name: "SaaS Landing",
    category: "SaaS",
    image: "SaaS",
    rating: 4.9,
    downloads: 3421,
    description: "Modern SaaS landing page with conversion optimization",
  },
  {
    id: "5",
    name: "Agency Showcase",
    category: "Agency",
    image: "Agency",
    rating: 4.8,
    downloads: 2156,
    description: "Creative agency showcase template with portfolio",
  },
  {
    id: "6",
    name: "Restaurant Menu",
    category: "Restaurant",
    image: "Restaurant",
    rating: 4.6,
    downloads: 1234,
    description: "Restaurant website with menu and reservation system",
  },
];

const categories = [
  "All",
  "Portfolio",
  "E-Commerce",
  "Blog",
  "SaaS",
  "Agency",
  "Restaurant",
];

export default function Templates() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [previewId, setPreviewId] = useState<string | null>(null);

  const filteredTemplates = templates.filter((template) => {
    const matchesCategory =
      selectedCategory === "All" || template.category === selectedCategory;
    const matchesSearch = template.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background pt-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-black mb-4">
            <span className="text-white">Template</span>
            <br />
            <span className="bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
              Library
            </span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Choose from hundreds of professionally designed templates to jumpstart your website creation
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search templates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 bg-tech-card border-tech-border/50 h-12"
            />
          </div>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? "btn-neon-cyan"
                    : "border border-tech-border hover:border-neon-cyan/50 text-muted-foreground hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => (
            <div
              key={template.id}
              className="tech-card group hover:border-neon-cyan/50 transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Preview Image */}
              <div className="relative h-48 bg-gradient-to-br from-neon-cyan/10 to-neon-purple/10 overflow-hidden mb-4">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl font-black text-neon-cyan/30 mb-2">
                      {template.image}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Template Preview
                    </p>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <Button
                    size="sm"
                    className="btn-neon-cyan"
                    onClick={() => setPreviewId(template.id)}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    Preview
                  </Button>
                  <Button size="sm" variant="outline" className="border-neon-purple text-neon-purple">
                    <Copy className="w-4 h-4 mr-1" />
                    Use
                  </Button>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col">
                <h3 className="font-bold text-lg mb-1">{template.name}</h3>
                <p className="text-xs text-neon-cyan font-tech mb-2">
                  {template.category}
                </p>
                <p className="text-sm text-muted-foreground mb-4 flex-1">
                  {template.description}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-tech-border/50">
                  <div className="flex items-center gap-1">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < Math.floor(template.rating)
                              ? "fill-neon-green text-neon-green"
                              : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground ml-1">
                      {template.rating}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {template.downloads} downloads
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredTemplates.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No templates found matching your criteria
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
