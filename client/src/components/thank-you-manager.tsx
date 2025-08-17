import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle } from "lucide-react";

export default function ThankYouManager() {
  const samplePurchases = [
    {
      id: 1,
      name: "Ben & Sarah",
      initials: "BS",
      gift: "Le Creuset Casserole Dish",
      thankYouSent: false,
      bgColor: "bg-wedding-blue",
    },
    {
      id: 2,
      name: "Rachel Anderson",
      initials: "RA",
      gift: "White Company Candle",
      thankYouSent: true,
      bgColor: "bg-green-500",
    },
    {
      id: 3,
      name: "Jake Cooper",
      initials: "JC",
      gift: "Espresso Machine",
      thankYouSent: false,
      bgColor: "bg-wedding-pink",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-soft-gray to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Easy to use thank you manager
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              We keep track of who has purchased your gift from your wedding registry, making it easy to know who to send your thank you cards to.
            </p>
            
            <Card className="bg-white shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Gift Purchases</h3>
                
                <div className="space-y-4">
                  {samplePurchases.map((purchase) => (
                    <div 
                      key={purchase.id} 
                      className={`flex items-center justify-between p-4 rounded-lg ${
                        purchase.thankYouSent ? 'bg-green-50' : 'bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 ${purchase.bgColor} rounded-full flex items-center justify-center text-white font-semibold`}>
                          {purchase.initials}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{purchase.name}</p>
                          <p className="text-sm text-gray-500">{purchase.gift}</p>
                        </div>
                      </div>
                      {purchase.thankYouSent ? (
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="bg-green-100 text-green-700">
                            Thank you card sent
                          </Badge>
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        </div>
                      ) : (
                        <Button className="bg-wedding-blue text-white hover:bg-blue-700 transition-colors">
                          Mark as sent
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="relative">
            <img 
              src="https://pixabay.com/get/g8726cb0698240dbc4a97745f9e95bd3e1f657c955bc228ffd41a7ebb1f73df8c6d0904dee3c204f309d12156237600681160a316ac353bce93f5c846765215c8_1280.jpg" 
              alt="Wedding thank you cards with elegant calligraphy" 
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
            
            <div className="absolute -top-4 -right-4 bg-wedding-pink text-white rounded-full p-3 shadow-lg animate-bounce-gentle">
              <CheckCircle className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
