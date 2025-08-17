
import { Heart, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useLocation } from "wouter";

interface Registry {
  id: string;
  slug: string;
  title: string;
  description?: string;
  isPublished: boolean;
}

export default function Home() {
  const [, setLocation] = useLocation();

  const createRegistryMutation = useMutation({
    mutationFn: async (data: { title: string; description?: string }) => {
      const response = await apiRequest("POST", "/api/registries", data);
      return await response.json() as Registry;
    },
    onSuccess: (registry) => {
      // Redirect to the registry editor
      setLocation(`/registry/${registry.slug}`);
    },
  });

  const handleCreateList = () => {
    // Redirect to login page for authentication
    setLocation("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex flex-col items-center justify-center px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Header */}
        <div className="mb-8">
          <Heart className="w-16 h-16 text-wedding-blue mx-auto mb-6" />
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
            Create the perfect 
            <span className="text-wedding-blue"> gift list</span> 
            <br />for any celebration
          </h1>
        </div>

        {/* Subtitle */}
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Create your gift registry for weddings, birthdays, baby showers & more in under 5 minutes
        </p>
        
        {/* Event Types */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">💒 Weddings</span>
          <span className="px-4 py-2 bg-pink-100 text-pink-800 rounded-full text-sm font-medium">🎂 Birthdays</span>
          <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">👶 Baby Showers</span>
          <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">🎉 Any Celebration</span>
        </div>

        {/* ChatGPT-style prompt box */}
        <Card className="max-w-2xl mx-auto p-8 shadow-xl bg-white border-2 border-gray-100 hover:border-wedding-blue/30 transition-all duration-300">
          <div className="flex items-center justify-between p-6 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200 hover:border-wedding-blue/50 transition-all duration-300 cursor-pointer group" onClick={handleCreateList}>
            <div className="flex items-center gap-3">
              <Plus className="w-6 h-6 text-gray-400 group-hover:text-wedding-blue transition-colors" />
              <span className="text-lg text-gray-500 group-hover:text-gray-700 transition-colors">
                Create a list
              </span>
            </div>
            <Button 
              className="bg-wedding-blue hover:bg-blue-700 text-white px-6 py-2 disabled:opacity-50"
              disabled={createRegistryMutation.isPending}
            >
              {createRegistryMutation.isPending ? "Creating..." : "Start"}
            </Button>
          </div>
          
          <p className="text-sm text-gray-400 mt-4">
            No signup required • Free forever • Takes under 5 minutes
          </p>
        </Card>


      </div>
    </div>
  );
}
