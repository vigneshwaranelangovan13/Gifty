import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function CashFunds() {
  const sampleFund = {
    name: "Honeymoon Snorkeling",
    description: "Help us create unforgettable memories exploring the beautiful coral reefs during our honeymoon in the Maldives.",
    goalAmount: 160,
    currentAmount: 50,
  };

  const progressPercentage = (sampleFund.currentAmount / sampleFund.goalAmount) * 100;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Zero-Fee cash funds for your registry
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Simply connect your PayPal.Me account to allow guests to contribute cash towards anything you desire with zero fees
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">{sampleFund.name}</h3>
                <Badge className="bg-wedding-blue text-white">
                  Cash Fund
                </Badge>
              </div>
              
              <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>£{sampleFund.currentAmount} contributed</span>
                  <span>£{sampleFund.goalAmount} Goal</span>
                </div>
                <Progress value={progressPercentage} className="h-3" />
              </div>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {sampleFund.description}
              </p>
              
              <Button className="w-full bg-wedding-blue text-white hover:bg-blue-700 transition-colors duration-300">
                Contribute to Fund
              </Button>
            </Card>
          </div>

          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1583212292454-1fe6229603b7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Sea turtle swimming underwater with sunlight rays" 
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent rounded-2xl"></div>
            
            <div className="absolute bottom-4 left-4 right-4">
              <Card className="bg-white/90 backdrop-blur p-4">
                <div className="flex items-center gap-3">
                  <img 
                    src="https://images.unsplash.com/photo-1530549387789-4c1017266635?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100" 
                    alt="Snorkeling masks and gear" 
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">Snorkeling Adventure</h4>
                    <p className="text-sm text-gray-600">Professional gear included</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
