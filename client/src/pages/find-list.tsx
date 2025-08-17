import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, Search, Lock, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export default function FindList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResult, setSearchResult] = useState<any>(null);
  const [isSearching, setIsSearching] = useState(false);
  const { toast } = useToast();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!searchTerm.trim()) {
      toast({
        title: "Please enter a couple's name",
        description: "You need to search for a couple's name to find their gift list.",
        variant: "destructive",
      });
      return;
    }

    setIsSearching(true);
    
    // Simulate search delay
    setTimeout(() => {
      // Mock search result - in real app, this would be an API call
      setSearchResult({
        id: "1",
        coupleName: "Sarah & John Smith",
        weddingDate: "2024-06-15",
        description: "Thank you for celebrating our special day with us!",
        isPublic: true,
      });
      setIsSearching(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-soft-gray to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Find a Couple's Gift List
            </h1>
            <p className="text-xl text-gray-600">
              Search for a wedding gift list by the couple's names
            </p>
          </div>
        </div>

        <Card className="shadow-xl mb-8">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">
              Search Gift Lists
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <form onSubmit={handleSearch} className="space-y-6">
              <div>
                <Input
                  type="text"
                  placeholder="Enter couple's names (e.g., John & Sarah)"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="text-lg py-4"
                />
              </div>
              
              <Button
                type="submit"
                className="w-full bg-wedding-blue hover:bg-blue-700 text-lg py-4"
                disabled={isSearching}
              >
                <Search className="w-5 h-5 mr-2" />
                {isSearching ? "Searching..." : "Find Gift List"}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500 flex items-center justify-center">
                <Lock className="w-4 h-4 mr-1" />
                Private lists require a password provided by the couple
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Search Result */}
        {searchResult && (
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-center text-wedding-blue">
                Gift List Found!
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <Heart className="w-16 h-16 text-wedding-pink mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  {searchResult.coupleName}
                </h2>
                {searchResult.weddingDate && (
                  <p className="text-lg text-gray-600 mb-4">
                    Wedding Date: {new Date(searchResult.weddingDate).toLocaleDateString()}
                  </p>
                )}
                {searchResult.description && (
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    {searchResult.description}
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-wedding-blue hover:bg-blue-700 px-8 py-3">
                  View Gift List
                </Button>
                <Button variant="outline" className="px-8 py-3">
                  View Cash Funds
                </Button>
              </div>

              <div className="mt-8 p-6 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">How to Purchase Gifts:</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Browse their gift list and select items you'd like to purchase</li>
                  <li>• Click on any gift to be redirected to the retailer's website</li>
                  <li>• Purchase directly from the retailer at the same price</li>
                  <li>• Mark the gift as purchased to avoid duplicates</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        )}

        {/* No Results */}
        {isSearching === false && searchTerm && !searchResult && (
          <Card className="shadow-xl">
            <CardContent className="p-8 text-center">
              <div className="text-gray-500 mb-4">
                <Search className="w-16 h-16 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Gift List Found</h3>
                <p>
                  We couldn't find a gift list for "{searchTerm}". Please check the spelling or try a different name format.
                </p>
              </div>
              
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold mb-2">Search Tips:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Try different name combinations (e.g., "John Smith" or "Sarah & John")</li>
                  <li>• Check if the couple used maiden names</li>
                  <li>• Make sure the gift list is set to public</li>
                  <li>• Contact the couple directly for their gift list link</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Help Section */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Need Help?</h2>
          <p className="text-gray-600 mb-6">
            If you're having trouble finding a gift list, here are some other options:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <h3 className="font-semibold mb-2">Contact the Couple</h3>
                <p className="text-sm text-gray-600">
                  Ask the couple directly for their gift list link or details
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <h3 className="font-semibold mb-2">Create Your Own List</h3>
                <p className="text-sm text-gray-600">
                  Planning your own wedding? Create your gift list today
                </p>
                <Link href="/build">
                  <Button className="mt-3 bg-wedding-blue hover:bg-blue-700">
                    Get Started
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
