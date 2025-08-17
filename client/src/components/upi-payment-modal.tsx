import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Heart, X, Copy, Smartphone, IndianRupee } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Gift } from "@shared/schema";

interface UpiPaymentModalProps {
  gift: Gift;
  onClose: () => void;
}

export default function UpiPaymentModal({ gift, onClose }: UpiPaymentModalProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [donationAmount, setDonationAmount] = useState("");
  const [donorName, setDonorName] = useState("");
  const [donorMessage, setDonorMessage] = useState("");
  const [showDonationForm, setShowDonationForm] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard!",
      description: "UPI ID copied. You can now paste it in your payment app.",
    });
  };

  const fundingGoal = parseFloat(gift.fundingGoal || "0");
  const fundingReceived = parseFloat(gift.fundingReceived || "0");
  const fundingPercentage = fundingGoal > 0 ? (fundingReceived / fundingGoal) * 100 : 0;

  // Donation submission mutation
  const donationMutation = useMutation({
    mutationFn: async (donationData: { amount: number; donorName: string; message?: string }) => {
      return apiRequest("POST", `/api/gifts/${gift.id}/donations`, donationData);
    },
    onSuccess: () => {
      toast({
        title: "Thank you for your contribution!",
        description: "Your donation has been recorded and the couple will be notified.",
      });
      // Refresh gift data to show updated funding
      queryClient.invalidateQueries({ queryKey: ["/api/registries"] });
      setShowDonationForm(false);
      setDonationAmount("");
      setDonorName("");
      setDonorMessage("");
    },
    onError: (error: any) => {
      toast({
        title: "Donation Error",
        description: error.message || "Failed to record your donation. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleDonationSubmit = () => {
    const amount = parseFloat(donationAmount);
    if (!amount || amount <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid donation amount.",
        variant: "destructive",
      });
      return;
    }
    if (!donorName.trim()) {
      toast({
        title: "Name Required",
        description: "Please enter your name.",
        variant: "destructive",
      });
      return;
    }

    donationMutation.mutate({
      amount,
      donorName: donorName.trim(),
      message: donorMessage.trim() || undefined,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="max-w-md w-full bg-white max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-wedding-blue" />
              Pay for {gift.title}
            </CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={onClose}
              className="p-2"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          
          {/* Gift Info */}
          <div className="text-center">
            {gift.imageUrl && (
              <img 
                src={gift.imageUrl} 
                alt={gift.title}
                className="w-24 h-24 object-cover rounded-lg mx-auto mb-3 border"
              />
            )}
            <h3 className="font-semibold text-gray-900 mb-2">{gift.title}</h3>
            
            {/* Funding Progress */}
            {fundingGoal > 0 && (
              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>₹{fundingReceived.toFixed(0)} raised</span>
                  <span>Goal: ₹{fundingGoal.toFixed(0)}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-wedding-blue h-2 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(fundingPercentage, 100)}%` }}
                  />
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  {fundingPercentage.toFixed(0)}% funded
                </div>
              </div>
            )}
          </div>

          {/* QR Code Payment */}
          {gift.upiQrCode && (
            <div className="text-center">
              <h4 className="font-medium text-gray-900 mb-3">Scan QR Code to Pay</h4>
              <div className="bg-white p-4 rounded-lg border-2 border-gray-200 mb-3">
                <img 
                  src={gift.upiQrCode} 
                  alt="UPI QR Code"
                  className="w-48 h-48 mx-auto object-contain"
                />
              </div>
              <div className="flex flex-wrap gap-2 justify-center mb-4">
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">GPay</span>
                <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-medium">PhonePe</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">Paytm</span>
                <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-xs font-medium">Amazon Pay</span>
              </div>
            </div>
          )}

          {/* UPI ID Payment */}
          {gift.upiId && (
            <div className="space-y-3">
              <h4 className="font-medium text-gray-900">Or pay using UPI ID</h4>
              <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                <Smartphone className="w-4 h-4 text-gray-500" />
                <span className="flex-1 font-mono text-sm">{gift.upiId}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard(gift.upiId!)}
                  className="px-3"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Instructions */}
          <div className="bg-blue-50 p-4 rounded-lg text-sm">
            <h5 className="font-medium text-wedding-blue mb-2">How to pay:</h5>
            <ol className="space-y-1 text-gray-700">
              {gift.upiQrCode && <li>1. Open your payment app (GPay, PhonePe, Paytm, etc.)</li>}
              {gift.upiQrCode && <li>2. Scan the QR code above</li>}
              {gift.upiId && !gift.upiQrCode && <li>1. Open your payment app</li>}
              {gift.upiId && <li>{gift.upiQrCode ? "3" : "2"}. Or copy the UPI ID and make payment</li>}
              <li>{gift.upiQrCode ? "4" : "3"}. Enter your desired amount</li>
              <li>{gift.upiQrCode ? "5" : "4"}. Complete the payment</li>
            </ol>
          </div>

          {/* No payment method available */}
          {!gift.upiQrCode && !gift.upiId && (
            <div className="text-center py-8">
              <Heart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Payment details not available yet.</p>
              <p className="text-sm text-gray-500">The couple will add payment methods soon!</p>
              
              {/* Instructions Box */}
              <div className="bg-blue-50 p-4 rounded-lg text-sm mt-6">
                <h5 className="font-medium text-wedding-blue mb-2">How to pay:</h5>
                <ol className="space-y-1 text-gray-700 text-left">
                  <li>3. Enter your desired amount</li>
                  <li>4. Complete the payment</li>
                </ol>
              </div>
            </div>
          )}

          {/* Funding Amount Input for Funded Gifts */}
          {gift.allowFunding && fundingGoal > 0 && (
            <div className="space-y-4 border-t pt-4">
              {!showDonationForm ? (
                <Button
                  onClick={() => setShowDonationForm(true)}
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                >
                  <IndianRupee className="w-4 h-4 mr-2" />
                  Contribute to this Gift
                </Button>
              ) : (
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900">Record Your Contribution</h4>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label htmlFor="donorName" className="text-sm font-medium">Your Name</Label>
                      <Input
                        id="donorName"
                        placeholder="Enter your name"
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="amount" className="text-sm font-medium">Amount (₹)</Label>
                      <Input
                        id="amount"
                        type="number"
                        placeholder="Enter amount"
                        value={donationAmount}
                        onChange={(e) => setDonationAmount(e.target.value)}
                        className="mt-1"
                        min="1"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="message" className="text-sm font-medium">Message (Optional)</Label>
                    <Textarea
                      id="message"
                      placeholder="Leave a sweet message for the couple..."
                      value={donorMessage}
                      onChange={(e) => setDonorMessage(e.target.value)}
                      className="mt-1"
                      rows={2}
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={handleDonationSubmit}
                      disabled={donationMutation.isPending}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                    >
                      {donationMutation.isPending ? "Recording..." : "Record Contribution"}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setShowDonationForm(false)}
                      disabled={donationMutation.isPending}
                    >
                      Cancel
                    </Button>
                  </div>

                  <div className="bg-yellow-50 p-3 rounded-lg text-sm">
                    <p className="font-medium text-yellow-800 mb-1">Important:</p>
                    <p className="text-yellow-700">
                      Make sure to complete the actual payment using the UPI QR code or ID above, then record your contribution here so the couple knows you've paid.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          <Button
            onClick={onClose}
            variant={showDonationForm ? "outline" : "default"}
            className={`w-full ${!showDonationForm ? 'bg-wedding-blue hover:bg-blue-700 text-white' : ''}`}
          >
            {showDonationForm ? "Close" : "Done"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}