import { Link } from "wouter";
import { Heart, List, Search, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-soft-gray to-white py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <div className="inline-flex items-center px-4 py-2 bg-wedding-pink/10 rounded-full text-wedding-pink text-sm font-medium mb-6">
              <Heart className="w-4 h-4 mr-2" />
              Try it out first and if you like it sign up for free 🎉
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Create the perfect 
              <span className="text-wedding-blue"> gift list</span> 
              for your wedding
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Add any item from any online store. Free to use. Simple to set up.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <Link href="/build">
                <Button className="bg-wedding-blue text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                  <List className="w-5 h-5 mr-2" />
                  Start your list
                </Button>
              </Link>
              <Link href="/find-list">
                <Button variant="outline" className="border-2 border-wedding-blue text-wedding-blue px-8 py-4 rounded-lg font-semibold hover:bg-wedding-blue hover:text-white transition-all duration-300">
                  <Search className="w-5 h-5 mr-2" />
                  Find a gift list
                </Button>
              </Link>
            </div>
            
            <p className="text-sm text-gray-500 flex items-center">
              <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
              No signup required
            </p>
          </div>
          
          <div className="relative animate-fade-in">
            <img 
              src="https://images.unsplash.com/photo-1606216794074-735e91aa2c92?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Happy couple walking down the aisle after wedding ceremony" 
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-wedding-pink/20 rounded-full blur-xl animate-bounce-gentle"></div>
            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-wedding-blue/20 rounded-full blur-lg animate-bounce-gentle delay-300"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
