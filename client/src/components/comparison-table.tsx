import { Check, X } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function ComparisonTable() {
  const features = [
    "Receive Your Gifts Without Delay",
    "Add Items From Any Store",
    "No Extra Costs For Guests",
    "Zero Fee Honeymoon Funds",
    "Free Personal Messages",
    "No Pricey Add-Ons",
    "No Commitments",
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-soft-gray to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">What sets us apart?</h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8">
            Data from The Telegraph shows some wedding gift lists charge guests up to twice the retail price for the same items. We don't believe in that. With our platform, your loved ones buy your gifts at the exact price you found from the retailer - no markups, no fees.
          </p>
          <p className="text-sm text-gray-500">
            Source: <a href="#" className="text-wedding-blue hover:underline">The Telegraph, 2019</a>
          </p>
        </div>

        <Card className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-lg font-semibold text-gray-900">Features</th>
                  <th className="px-6 py-4 text-center text-lg font-semibold text-gray-900">Other Gift Lists</th>
                  <th className="px-6 py-4 text-center text-lg font-semibold text-wedding-blue">Marriage Gift List</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {features.map((feature, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{feature}</td>
                    <td className="px-6 py-4 text-center">
                      <X className="w-6 h-6 text-red-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <Check className="w-6 h-6 text-green-500 mx-auto" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </section>
  );
}
