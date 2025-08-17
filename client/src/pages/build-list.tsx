import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, Heart, Plus, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";

export default function BuildList() {
  const [step, setStep] = useState(1);
  const [giftListData, setGiftListData] = useState({
    coupleName: "",
    weddingDate: "",
    description: "",
    isPublic: true,
    password: "",
  });
  const { toast } = useToast();

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    toast({
      title: "Gift list created!",
      description: "Your wedding gift list has been created successfully.",
    });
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
              Create Your Wedding Gift List
            </h1>
            <p className="text-xl text-gray-600">
              Build your perfect gift list in just a few simple steps
            </p>
          </div>

          {/* Progress Steps */}
          <div className="flex justify-center mb-12">
            <div className="flex items-center space-x-4">
              {[1, 2, 3].map((stepNumber) => (
                <div key={stepNumber} className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                      step >= stepNumber
                        ? "bg-wedding-blue text-white"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {stepNumber}
                  </div>
                  {stepNumber < 3 && (
                    <div
                      className={`w-16 h-1 mx-2 ${
                        step > stepNumber ? "bg-wedding-blue" : "bg-gray-200"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">
              {step === 1 && "Basic Information"}
              {step === 2 && "Privacy Settings"}
              {step === 3 && "Review & Create"}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <Label htmlFor="coupleName">Couple's Names *</Label>
                  <Input
                    id="coupleName"
                    placeholder="e.g., John & Sarah Smith"
                    value={giftListData.coupleName}
                    onChange={(e) =>
                      setGiftListData({ ...giftListData, coupleName: e.target.value })
                    }
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="weddingDate">Wedding Date</Label>
                  <Input
                    id="weddingDate"
                    type="date"
                    value={giftListData.weddingDate}
                    onChange={(e) =>
                      setGiftListData({ ...giftListData, weddingDate: e.target.value })
                    }
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="description">Welcome Message</Label>
                  <Textarea
                    id="description"
                    placeholder="Write a personal message for your guests..."
                    value={giftListData.description}
                    onChange={(e) =>
                      setGiftListData({ ...giftListData, description: e.target.value })
                    }
                    className="mt-2"
                    rows={4}
                  />
                </div>

                <Button
                  onClick={handleNext}
                  className="w-full bg-wedding-blue hover:bg-blue-700"
                  disabled={!giftListData.coupleName}
                >
                  Next Step
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between p-6 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-semibold">Public Gift List</h3>
                    <p className="text-sm text-gray-600">
                      Anyone can find and view your gift list
                    </p>
                  </div>
                  <Switch
                    checked={giftListData.isPublic}
                    onCheckedChange={(checked) =>
                      setGiftListData({ ...giftListData, isPublic: checked })
                    }
                  />
                </div>

                {!giftListData.isPublic && (
                  <div>
                    <Label htmlFor="password">Password Protection</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter a password for your gift list"
                      value={giftListData.password}
                      onChange={(e) =>
                        setGiftListData({ ...giftListData, password: e.target.value })
                      }
                      className="mt-2"
                    />
                    <p className="text-sm text-gray-500 mt-2">
                      Guests will need this password to view your gift list
                    </p>
                  </div>
                )}

                <div className="flex gap-4">
                  <Button onClick={handleBack} variant="outline" className="flex-1">
                    Back
                  </Button>
                  <Button
                    onClick={handleNext}
                    className="flex-1 bg-wedding-blue hover:bg-blue-700"
                  >
                    Next Step
                  </Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <Heart className="w-16 h-16 text-wedding-pink mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Almost There!
                  </h3>
                  <p className="text-gray-600">
                    Review your gift list details and create your list
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg space-y-4">
                  <div>
                    <span className="font-semibold">Couple's Names:</span>
                    <span className="ml-2">{giftListData.coupleName}</span>
                  </div>
                  {giftListData.weddingDate && (
                    <div>
                      <span className="font-semibold">Wedding Date:</span>
                      <span className="ml-2">{giftListData.weddingDate}</span>
                    </div>
                  )}
                  <div>
                    <span className="font-semibold">Visibility:</span>
                    <span className="ml-2">
                      {giftListData.isPublic ? "Public" : "Private (Password Protected)"}
                    </span>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-gray-600 mb-6">
                    After creating your list, you'll be able to add gifts, cash funds, and customize your page.
                  </p>
                </div>

                <div className="flex gap-4">
                  <Button onClick={handleBack} variant="outline" className="flex-1">
                    Back
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    className="flex-1 bg-wedding-blue hover:bg-blue-700"
                  >
                    Create Gift List
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Features Preview */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card>
            <CardContent className="p-6 text-center">
              <Plus className="w-12 h-12 text-wedding-blue mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Add Any Gift</h3>
              <p className="text-sm text-gray-600">
                Add items from any online store with just a URL
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <DollarSign className="w-12 h-12 text-wedding-blue mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Cash Funds</h3>
              <p className="text-sm text-gray-600">
                Create honeymoon or cash funds with zero fees
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <Heart className="w-12 h-12 text-wedding-blue mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Thank You Manager</h3>
              <p className="text-sm text-gray-600">
                Keep track of gifts and send thank you cards easily
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
