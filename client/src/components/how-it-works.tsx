import { Copy, Clipboard, CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function HowItWorks() {
  return (
    <section className="py-20 bg-gradient-to-br from-soft-gray to-white" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Build your custom wedding gift list in under 5 minutes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Add gifts from any store, include a honeymoon fund or support a favourite cause, all with no fees or markups.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center group">
            <div className="bg-white rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
              <Copy className="w-8 h-8 text-wedding-blue" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Copy</h3>
            <p className="text-gray-600 leading-relaxed">
              Find any gift from any online store and copy the web address
            </p>
          </div>

          <div className="text-center group">
            <div className="bg-white rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
              <Clipboard className="w-8 h-8 text-wedding-blue" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Paste</h3>
            <p className="text-gray-600 leading-relaxed">
              Paste the link into your gift list and we'll do the rest
            </p>
          </div>

          <div className="text-center group">
            <div className="bg-white rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
              <CheckCircle className="w-8 h-8 text-wedding-blue" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Done</h3>
            <p className="text-gray-600 leading-relaxed">
              Share your list with friends and family. No fees, no markups
            </p>
          </div>
        </div>

        <Card className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Gifts, funds, experiences & charity donations. All in one place.
          </h3>
          <p className="text-lg text-gray-600 text-center mb-8">
            Whatever you fancy adding to your gift list, all we need is a web address.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <span className="text-3xl font-bold text-wedding-blue">Copy. Paste. Done.</span>
          </div>
        </Card>
      </div>
    </section>
  );
}
