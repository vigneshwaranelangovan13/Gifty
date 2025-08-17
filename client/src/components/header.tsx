import { useState } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link href="/">
                <h1 className="text-xl font-bold text-wedding-blue cursor-pointer">
                  Marriage Gift List
                </h1>
              </Link>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <a href="#how-it-works" className="text-gray-600 hover:text-wedding-blue px-3 py-2 rounded-md text-sm font-medium transition-colors">
                How it works
              </a>
              <a href="#popular-gifts" className="text-gray-600 hover:text-wedding-blue px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Popular gifts
              </a>
              <Link href="/find-list">
                <span className="text-gray-600 hover:text-wedding-blue px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer">
                  Find a list
                </span>
              </Link>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Link href="/build">
              <Button className="bg-wedding-blue text-white hover:bg-blue-700 transition-colors duration-300 shadow-sm">
                Get Started
              </Button>
            </Link>
            <button 
              className="md:hidden text-gray-600 hover:text-wedding-blue"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-100">
            <a href="#how-it-works" className="text-gray-600 hover:text-wedding-blue block px-3 py-2 rounded-md text-base font-medium">
              How it works
            </a>
            <a href="#popular-gifts" className="text-gray-600 hover:text-wedding-blue block px-3 py-2 rounded-md text-base font-medium">
              Popular gifts
            </a>
            <Link href="/find-list">
              <span className="text-gray-600 hover:text-wedding-blue block px-3 py-2 rounded-md text-base font-medium cursor-pointer">
                Find a list
              </span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
