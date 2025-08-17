import { useState, useEffect } from "react";
import { useRoute, useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import confetti from "canvas-confetti";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { 
  Heart, 
  Plus, 
  Edit, 
  Trash2, 
  Share2, 
  QrCode, 
  Eye, 
  ExternalLink,
  Copy,
  Upload,
  Image,
  DollarSign
} from "lucide-react";
import type { Registry, Gift } from "@shared/schema";
import QRCodeShare from "@/components/qr-code-share";
import UpiPaymentModal from "@/components/upi-payment-modal";
import { Switch } from "@/components/ui/switch";

export default function RegistryPage() {
  const [match, params] = useRoute("/registry/:slug");
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [isEditing, setIsEditing] = useState(false);
  const [showAddGift, setShowAddGift] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showQRCodeShare, setShowQRCodeShare] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedGift, setSelectedGift] = useState<Gift | null>(null);
  const [editingRegistry, setEditingRegistry] = useState<Partial<Registry>>({});
  const [newGift, setNewGift] = useState({
    title: "",
    url: "",
    notes: "",
    imageUrl: "",
    allowFunding: false,
    fundingGoal: "",
    upiQrCode: "",
    upiId: "",
  });
  
  // Setup questions state
  const [showSetupQuestions, setShowSetupQuestions] = useState(false);
  const [setupData, setSetupData] = useState({
    registryName: "",
    category: "marriage"
  });

  if (!match) return null;

  const slug = params?.slug;
  const shareUrl = `${window.location.origin}/registry/${slug}`;

  // Get current user
  const { data: currentUser } = useQuery({
    queryKey: ["/api/auth/user"],
    retry: false,
  }) as { data: { id: string; username: string; email: string } | undefined };

  // Get registry
  const { data: registry, isLoading: registryLoading } = useQuery({
    queryKey: ["/api/registries", slug],
  }) as { data: Registry | undefined, isLoading: boolean };

  // Get gifts
  const { data: gifts = [] } = useQuery({
    queryKey: ["/api/registries", registry?.id, "gifts"],
    enabled: !!registry?.id,
  }) as { data: Gift[] };

  // Mutations
  const updateRegistryMutation = useMutation({
    mutationFn: async (data: Partial<Registry> & { shouldRedirect?: boolean }) => {
      if (!registry?.id) throw new Error("Registry not found");
      const { shouldRedirect, ...updateData } = data;
      const response = await apiRequest("PATCH", `/api/registries/${registry.id}`, updateData);
      return { data: response.json(), shouldRedirect };
    },
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ["/api/registries", slug] });
      // Only redirect to success page if explicitly publishing
      if (result.shouldRedirect) {
        setLocation(`/success/${slug}`);
      }
    },
    onError: (error) => {
      toast({ 
        title: "Failed to update registry", 
        description: error.message,
        variant: "destructive" 
      });
    },
  });

  const addGiftMutation = useMutation({
    mutationFn: async (gift: typeof newGift) => {
      if (!registry?.id) throw new Error("Registry not found");
      const response = await apiRequest("POST", `/api/registries/${registry.id}/gifts`, gift);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/registries", registry?.id, "gifts"] });
      setNewGift({ 
        title: "", 
        url: "", 
        notes: "", 
        imageUrl: "",
        allowFunding: false,
        fundingGoal: "",
        upiQrCode: "",
        upiId: ""
      });
      setShowAddGift(false);
      
      // Trigger confetti animation
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6']
      });
      
      toast({ title: "Gift added successfully! 🎉" });
    },
  });

  const deleteGiftMutation = useMutation({
    mutationFn: async (giftId: string) => {
      await apiRequest("DELETE", `/api/gifts/${giftId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/registries", registry?.id, "gifts"] });
      toast({ title: "Gift removed successfully!" });
    },
  });

  const handlePublish = () => {
    updateRegistryMutation.mutate({ isPublished: true, shouldRedirect: true });
  };

  const handleSetupSubmit = () => {
    if (!setupData.registryName.trim()) {
      toast({
        title: "Registry name required",
        description: "Please enter a name for your registry",
        variant: "destructive"
      });
      return;
    }
    
    const newTitle = `${setupData.registryName.trim()}'s Registry`;
    updateRegistryMutation.mutate({ 
      title: newTitle,
      description: `A ${setupData.category} gift registry`,
      shouldRedirect: false 
    });
    setShowSetupQuestions(false);
    
    // After updating registry, proceed with adding the gift
    setTimeout(() => {
      // Validate mandatory fields when funding is enabled
      if (newGift.allowFunding) {
        if (!newGift.upiId || !newGift.upiQrCode) {
          toast({
            title: "Missing payment details",
            description: "UPI ID and QR Code are required when allowing payments",
            variant: "destructive"
          });
          return;
        }
      }
      
      addGiftMutation.mutate(newGift);
    }, 100);
  };

  const handleAddGift = () => {
    if (!newGift.title.trim()) return;
    
    // Show setup questions only if registry title is exactly the default title
    if (registry?.title === "Our Wedding Gift Registry") {
      setShowSetupQuestions(true);
      return;
    }
    
    // Validate mandatory fields when funding is enabled
    if (newGift.allowFunding) {
      if (!newGift.upiId || !newGift.upiQrCode) {
        toast({
          title: "Missing payment details",
          description: "UPI ID and QR Code are required when allowing payments",
          variant: "destructive"
        });
        return;
      }
    }
    
    addGiftMutation.mutate(newGift);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copied to clipboard!" });
  };

  if (registryLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Heart className="w-12 h-12 text-wedding-blue mx-auto mb-4 animate-spin" />
          <p className="text-gray-600">Loading your registry...</p>
        </div>
      </div>
    );
  }

  if (!registry) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md mx-4 p-8 text-center">
          <Heart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Registry not found</h2>
          <p className="text-gray-600">This registry doesn't exist or has been removed.</p>
        </Card>
      </div>
    );
  }

  // If registry is published and user is not the owner, show read-only view for guests
  if (registry.isPublished && !currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <Card className="mb-8">
            <CardContent className="p-8 text-center">
              <Heart className="w-16 h-16 text-wedding-blue mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{registry.title}</h1>
              {registry.description && (
                <p className="text-gray-600 max-w-2xl mx-auto">{registry.description}</p>
              )}
            </CardContent>
          </Card>

          {/* Gifts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gifts.map((gift: Gift) => {
              const fundingGoal = parseFloat(gift.fundingGoal || "0");
              const fundingReceived = parseFloat(gift.fundingReceived || "0");
              const fundingPercentage = fundingGoal > 0 ? (fundingReceived / fundingGoal) * 100 : 0;

              return (
                <Card key={gift.id} className="overflow-hidden">
                  <CardContent className="p-6">
                    {gift.imageUrl && (
                      <div className="mb-4">
                        <img
                          src={gift.imageUrl}
                          alt={gift.title}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                      </div>
                    )}
                    <h3 className="font-semibold text-gray-900 mb-2">{gift.title}</h3>
                    {gift.notes && (
                      <p className="text-gray-600 text-sm mb-4">{gift.notes}</p>
                    )}
                    
                    {/* Funding Progress */}
                    {gift.allowFunding && fundingGoal > 0 && (
                      <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                          <span>₹{fundingReceived.toFixed(0)} raised</span>
                          <span>Goal: ₹{fundingGoal.toFixed(0)}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                          <div 
                            className="bg-wedding-blue h-2 rounded-full transition-all duration-300"
                            style={{ width: `${Math.min(fundingPercentage, 100)}%` }}
                          />
                        </div>
                        <div className="text-sm text-wedding-blue font-medium">
                          {fundingPercentage.toFixed(0)}% funded
                        </div>
                      </div>
                    )}

                    <div className="space-y-2">
                      {gift.url && (
                        <Button
                          className="w-full bg-wedding-blue hover:bg-blue-700"
                          onClick={() => window.open(gift.url!, "_blank")}
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          View Item
                        </Button>
                      )}
                      
                      {/* Donation Button */}
                      {gift.allowFunding && fundingGoal > 0 && (
                        <Button
                          variant="outline"
                          className="w-full border-wedding-blue text-wedding-blue hover:bg-wedding-blue hover:text-white"
                          onClick={() => {
                            setSelectedGift(gift);
                            setShowPaymentModal(true);
                          }}
                        >
                          <DollarSign className="w-4 h-4 mr-2" />
                          Pay via UPI
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {gifts.length === 0 && (
            <Card className="text-center p-12">
              <Heart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No gifts have been added yet.</p>
            </Card>
          )}

          {/* UPI Payment Modal for Guest View */}
          {showPaymentModal && selectedGift && (
            <UpiPaymentModal
              gift={selectedGift}
              onClose={() => {
                setShowPaymentModal(false);
                setSelectedGift(null);
              }}
            />
          )}
        </div>
      </div>
    );
  }

  // Registry editor/management view (for authenticated users or unpublished registries)
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {registry?.title || "Manage Your Registry"}
            </h1>
            <p className="text-gray-600">Edit gifts, add new items, or share with guests</p>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={handlePublish}
              className="flex items-center gap-2 disabled:opacity-50 bg-wedding-blue hover:bg-blue-700"
              disabled={updateRegistryMutation.isPending}
            >
              <Heart className="w-4 h-4" />
              {updateRegistryMutation.isPending ? "Publishing..." : registry.isPublished ? "Re-publish Registry" : "Publish Registry"}
            </Button>
            
            {registry.isPublished && (
              <>
                <Button
                  variant="outline"
                  onClick={() => setShowQRCodeShare(true)}
                  className="flex items-center gap-2"
                >
                  <QrCode className="w-4 h-4" />
                  QR Code
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowShareModal(true)}
                  className="flex items-center gap-2"
                >
                  <Share2 className="w-4 h-4" />
                  Share
                </Button>
                <Button
                  variant="outline"
                  onClick={() => window.open(shareUrl, "_blank")}
                  className="flex items-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  Preview
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Gifts Section */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Gifts ({gifts.length})</CardTitle>
              <Button
                onClick={() => setShowAddGift(!showAddGift)}
                className="bg-wedding-blue hover:bg-blue-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Gift
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Gift List */}
            {gifts.length > 0 ? (
              <div className="space-y-4">
                {gifts.map((gift: Gift) => {
                  const fundingGoal = parseFloat(gift.fundingGoal || "0");
                  const fundingReceived = parseFloat(gift.fundingReceived || "0");
                  const fundingPercentage = fundingGoal > 0 ? (fundingReceived / fundingGoal) * 100 : 0;

                  return (
                    <div key={gift.id} className="p-4 border border-blue-200 rounded-lg bg-white">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900 flex items-center gap-2">
                            {gift.title}
                            {gift.allowFunding && fundingGoal > 0 && (
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                ₹ UPI Payments
                              </span>
                            )}
                          </h3>
                          {gift.notes && (
                            <p className="text-sm text-gray-600 mt-1">{gift.notes}</p>
                          )}
                          {gift.url && (
                            <a 
                              href={gift.url} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-sm text-wedding-blue hover:underline mt-1 inline-block"
                            >
                              View Store Link
                            </a>
                          )}
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => deleteGiftMutation.mutate(gift.id)}
                          disabled={deleteGiftMutation.isPending}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>

                      {/* Funding Progress for Owner View */}
                      {gift.allowFunding && fundingGoal > 0 && (
                        <div className="mt-3 p-3 bg-green-50 rounded-lg">
                          <div className="flex justify-between items-center text-sm text-gray-600 mb-1">
                            <span>₹{fundingReceived.toFixed(0)} raised of ₹{fundingGoal.toFixed(0)} goal</span>
                            <span className="font-medium text-green-600">{fundingPercentage.toFixed(0)}% funded</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                            <div 
                              className="bg-green-500 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${Math.min(fundingPercentage, 100)}%` }}
                            />
                          </div>
                          
                          {/* Payment Methods Display */}
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            {gift.upiId && (
                              <span className="px-2 py-1 bg-white rounded border">
                                UPI ID: {gift.upiId}
                              </span>
                            )}
                            {gift.upiQrCode && (
                              <span className="px-2 py-1 bg-white rounded border">
                                QR Code Added
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <Heart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No gifts added yet. Click "Add Gift" to get started!</p>
              </div>
            )}

            {/* Add Gift Form */}
            {showAddGift && (
              <Card className="mt-6 bg-blue-50 border-blue-200">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="title">Gift Name</Label>
                      <Input
                        id="title"
                        value={newGift.title}
                        onChange={(e) => setNewGift({...newGift, title: e.target.value})}
                        placeholder="e.g., Coffee Maker"
                      />
                    </div>
                    <div>
                      <Label htmlFor="url">Store URL (optional)</Label>
                      <Input
                        id="url"
                        value={newGift.url}
                        onChange={(e) => setNewGift({...newGift, url: e.target.value})}
                        placeholder="https://store.com/product"
                      />
                    </div>
                    <div>
                      <Label htmlFor="notes">Notes (optional)</Label>
                      <Textarea
                        id="notes"
                        value={newGift.notes}
                        onChange={(e) => setNewGift({...newGift, notes: e.target.value})}
                        placeholder="Any specific details or preferences"
                        rows={3}
                      />
                    </div>

                    {/* Funding Options */}
                    <div className="border-t pt-4">
                      <div className="flex items-center space-x-2 mb-4">
                        <Switch
                          id="allow-funding"
                          checked={newGift.allowFunding}
                          onCheckedChange={(checked) => setNewGift({...newGift, allowFunding: checked, fundingGoal: checked ? newGift.fundingGoal : ""})}
                        />
                        <Label htmlFor="allow-funding" className="text-sm font-medium">
                          Allow monetary donations for this gift
                        </Label>
                      </div>

                      {newGift.allowFunding && (
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="funding-goal">Funding Goal (₹)</Label>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">₹</span>
                              <Input
                                id="funding-goal"
                                type="number"
                                min="1"
                                step="1"
                                value={newGift.fundingGoal}
                                onChange={(e) => setNewGift({...newGift, fundingGoal: e.target.value})}
                                placeholder="25000"
                                className="pl-8"
                              />
                            </div>
                          </div>

                          <div>
                            <Label htmlFor="upi-id">UPI ID *</Label>
                            <Input
                              id="upi-id"
                              value={newGift.upiId}
                              onChange={(e) => setNewGift({...newGift, upiId: e.target.value})}
                              placeholder="yourname@paytm, yourname@phonepe, etc."
                              required
                            />
                            <p className="text-sm text-red-500 mt-1">
                              UPI ID is required for guests to send payments
                            </p>
                          </div>

                          <div>
                            <Label htmlFor="upi-qr">Payment QR Code URL *</Label>
                            <div className="space-y-2">
                              <Input
                                id="upi-qr"
                                value={newGift.upiQrCode}
                                onChange={(e) => setNewGift({...newGift, upiQrCode: e.target.value})}
                                placeholder="Upload QR code screenshot or paste image URL"
                                required
                              />
                              <div className="flex items-center gap-2">
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  className="text-xs"
                                  onClick={() => {
                                    // Simple file input trigger
                                    const fileInput = document.createElement('input');
                                    fileInput.type = 'file';
                                    fileInput.accept = 'image/*';
                                    fileInput.onchange = (e) => {
                                      const file = (e.target as HTMLInputElement).files?.[0];
                                      if (file) {
                                        // Convert file to data URL for direct image upload
                                        const reader = new FileReader();
                                        reader.onload = (event) => {
                                          const dataUrl = event.target?.result as string;
                                          setNewGift({...newGift, upiQrCode: dataUrl});
                                          toast({
                                            title: "QR Code uploaded successfully",
                                            description: "Your QR code screenshot has been added."
                                          });
                                        };
                                        reader.readAsDataURL(file);
                                      }
                                    };
                                    fileInput.click();
                                  }}
                                >
                                  📷 Upload QR Image
                                </Button>
                                <span className="text-xs text-gray-500">
                                  Upload screenshot of your QR code
                                </span>
                              </div>
                            </div>
                            <p className="text-sm text-red-500 mt-1">
                              QR code image is required for guests to scan and pay easily
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-3">
                      <Button
                        onClick={handleAddGift}
                        disabled={!newGift.title.trim() || addGiftMutation.isPending}
                        className="bg-wedding-blue hover:bg-blue-700"
                      >
                        {addGiftMutation.isPending ? "Adding..." : "Add Gift"}
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setShowAddGift(false);
                          setNewGift({ 
                            title: "", 
                            url: "", 
                            notes: "", 
                            imageUrl: "",
                            allowFunding: false,
                            fundingGoal: "",
                            upiQrCode: "",
                            upiId: ""
                          });
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>

        {/* Setup Questions Modal */}
        {showSetupQuestions && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="max-w-md w-full bg-white">
              <CardHeader>
                <CardTitle className="text-center">Personalize Your Registry</CardTitle>
                <p className="text-center text-gray-600 text-sm">
                  Answer these two questions to customize your registry
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Registry Name */}
                <div>
                  <Label htmlFor="setup-name">Your Name</Label>
                  <Input
                    id="setup-name"
                    value={setupData.registryName}
                    onChange={(e) => setSetupData({...setupData, registryName: e.target.value})}
                    placeholder="e.g., Viki"
                  />
                  <p className="text-sm text-gray-600 mt-1">
                    {setupData.registryName ? `Will show as "${setupData.registryName}'s Registry"` : "This will appear as the registry title"}
                  </p>
                </div>

                {/* Category Selection */}
                <div>
                  <Label htmlFor="setup-category">What's the occasion?</Label>
                  <select
                    id="setup-category"
                    value={setupData.category}
                    onChange={(e) => setSetupData({...setupData, category: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded-md bg-white"
                  >
                    <option value="marriage">💒 Marriage</option>
                    <option value="birthday">🎂 Birthday</option>
                    <option value="baby-shower">👶 Baby Shower</option>
                    <option value="christmas">🎄 Christmas</option>
                    <option value="diwali">🪔 Diwali</option>
                  </select>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={handleSetupSubmit}
                    className="flex-1 bg-wedding-blue hover:bg-blue-700"
                    disabled={!setupData.registryName.trim()}
                  >
                    Continue
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowSetupQuestions(false)}
                    className="flex-1"
                  >
                    Skip
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Share Modals */}
        {showQRCodeShare && (
          <QRCodeShare
            registryUrl={shareUrl}
            registryTitle={registry.title}
            onClose={() => setShowQRCodeShare(false)}
          />
        )}

        {showShareModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <Card className="max-w-md mx-4 p-6 bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Share2 className="w-5 h-5" />
                  Quick Share
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Registry Link</Label>
                  <div className="flex gap-2 mt-1">
                    <Input value={shareUrl} readOnly className="text-sm" />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(shareUrl)}
                      className="px-3"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <Button
                    onClick={() => {
                      const message = `Check out our wedding registry: ${shareUrl}`;
                      window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank");
                    }}
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white"
                  >
                    WhatsApp
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setShowShareModal(false);
                      setShowQRCodeShare(true);
                    }}
                  >
                    <QrCode className="w-4 h-4 mr-2" />
                    QR Code
                  </Button>
                </div>
                
                <Button
                  variant="outline"
                  onClick={() => setShowShareModal(false)}
                  className="w-full"
                >
                  Close
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* UPI Payment Modal */}
        {showPaymentModal && selectedGift && (
          <UpiPaymentModal
            gift={selectedGift}
            onClose={() => {
              setShowPaymentModal(false);
              setSelectedGift(null);
            }}
          />
        )}
      </div>
    </div>
  );
}