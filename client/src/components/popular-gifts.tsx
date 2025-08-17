import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import type { Gift } from "@shared/schema";

export default function PopularGifts() {
  const { data: popularGifts, isLoading } = useQuery<Gift[]>({
    queryKey: ["/api/gifts/popular"],
  });

  if (isLoading) {
    return (
      <section className="py-20 bg-white" id="popular-gifts">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Popular Wedding Gifts</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Be inspired by our most popular gift requests from thousands of happy couples
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <Card key={i}>
                <Skeleton className="w-full h-48" />
                <CardContent className="p-4">
                  <Skeleton className="h-4 w-20 mb-2" />
                  <Skeleton className="h-5 w-full mb-2" />
                  <Skeleton className="h-6 w-16 mb-3" />
                  <Skeleton className="h-9 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-white" id="popular-gifts">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Popular Wedding Gifts</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Be inspired by our most popular gift requests from thousands of happy couples
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-12">
          {popularGifts?.slice(0, 5).map((gift) => (
            <Card key={gift.id} className="bg-white shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden group">
              <img 
                src={gift.imageUrl || "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"} 
                alt={gift.name} 
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <CardContent className="p-4">
                <div className="flex items-center mb-2">
                  <Badge variant="secondary" className="text-xs">
                    {gift.retailer}
                  </Badge>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                  {gift.name}
                </h3>
                <p className="text-2xl font-bold text-wedding-blue mb-3">
                  £{gift.price}
                </p>
                <Button className="w-full bg-wedding-blue text-white hover:bg-blue-700 transition-colors">
                  Add to list
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {popularGifts && popularGifts.length > 5 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularGifts.slice(5).map((gift) => (
              <Card key={gift.id} className="bg-white shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden group">
                <img 
                  src={gift.imageUrl || "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"} 
                  alt={gift.name} 
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <CardContent className="p-4">
                  <div className="flex items-center mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {gift.retailer}
                    </Badge>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {gift.name}
                  </h3>
                  <p className="text-2xl font-bold text-wedding-blue mb-3">
                    £{gift.price}
                  </p>
                  <Button className="w-full bg-wedding-blue text-white hover:bg-blue-700 transition-colors">
                    Add to list
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <p className="text-lg text-gray-600 mb-6">There are no costs to you or your friends and family.</p>
          <Button className="bg-wedding-blue text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300 shadow-lg">
            Start for free
          </Button>
        </div>
      </div>
    </section>
  );
}
