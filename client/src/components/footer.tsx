import { Link } from "wouter";
import { Facebook, Twitter, Instagram, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-wedding-blue mb-4">Marriage Gift List</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              The UK's leading wedding gift list service. Free to use, no markups, and trusted by thousands of couples.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-wedding-blue transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-wedding-blue transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-wedding-blue transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors">How it Works</a></li>
              <li><a href="#popular-gifts" className="text-gray-300 hover:text-white transition-colors">Popular Gifts</a></li>
              <li><Link href="/find-list"><span className="text-gray-300 hover:text-white transition-colors cursor-pointer">Find a List</span></Link></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Help Center</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Marriage Gift List. All rights reserved. Made with <Heart className="inline w-4 h-4 text-wedding-pink mx-1" /> for couples everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
}
