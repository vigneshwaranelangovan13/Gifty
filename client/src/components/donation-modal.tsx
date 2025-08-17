import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Heart, X, DollarSign } from "lucide-react";
import type { Gift } from "@shared/schema";

interface DonationModalProps {
  gift: Gift;
  onClose: () => void;
}

export default function DonationModal({ gift, onClose }: DonationModalProps) {
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const donationMutation = useMutation({
    mutationFn: async (donationData: {
      donorName: string;
      donorEmail?: string;
      amount: string;
      message?: string;
    }) => {
      const response = await apiRequest("POST", `/api/gifts/${gift.id}/donations`, donationData);
      return await response.json();
    },
    onSuccess: () => {
      toast({
        title: "Thank you for your donation!",
        description: `Your contribution of $${amount} has been added to ${gift.title}`,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/registries", gift.registryId, "gifts"] });
      onClose();
    },
    onError: (error: Error) => {
      toast({
        title: "Donation failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!donorName.trim() || !amount.trim()) {
      toast({
        title: "Missing information",
        description: "Please enter your name and donation amount",
        variant: "destructive",
      });
      return;
    }

    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      toast({
        title: "Invalid amount",
        description: "Please enter a valid donation amount",
        variant: "destructive",
      });
      return;
    }

    donationMutation.mutate({
      donorName: donorName.trim(),
      donorEmail: donorEmail.trim() || undefined,
      amount: amountNum.toFixed(2),
      message: message.trim() || undefined,
    });
  };

  const fundingGoal = parseFloat(gift.fundingGoal || "0");
  const fundingReceived = parseFloat(gift.fundingReceived || "0");
  const fundingPercentage = fundingGoal > 0 ? (fundingReceived / fundingGoal) * 100 : 0;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="max-w-md w-full bg-white max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-wedding-blue" />
              Contribute to {gift.title}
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
                  <span>${fundingReceived.toFixed(2)} raised</span>
                  <span>Goal: ${fundingGoal.toFixed(2)}</span>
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

          {/* Donation Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="donorName">Your Name *</Label>
              <Input
                id="donorName"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                placeholder="Enter your name"
                required
              />
            </div>

            <div>
              <Label htmlFor="donorEmail">Email (optional)</Label>
              <Input
                id="donorEmail"
                type="email"
                value={donorEmail}
                onChange={(e) => setDonorEmail(e.target.value)}
                placeholder="your.email@example.com"
              />
            </div>

            <div>
              <Label htmlFor="amount">Donation Amount *</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  id="amount"
                  type="number"
                  min="1"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="25.00"
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="message">Message (optional)</Label>
              <Textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Leave a congratulatory message..."
                rows={3}
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-wedding-blue hover:bg-blue-700 text-white"
              disabled={donationMutation.isPending}
            >
              {donationMutation.isPending ? "Processing..." : `Donate $${amount || "0.00"}`}
            </Button>
          </form>

          {/* Note */}
          <div className="bg-blue-50 p-3 rounded-lg text-sm text-gray-700">
            <p className="font-medium text-wedding-blue mb-1">Note:</p>
            <p>This is a demo donation system. In a real application, this would integrate with payment processing like Stripe or PayPal.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}