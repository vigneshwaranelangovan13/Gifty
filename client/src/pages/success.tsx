import { useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import QRCodeShare from "@/components/qr-code-share";
import { 
  CheckCircle, 
  Edit, 
  Share2, 
  QrCode, 
  Heart,
  Gift as GiftIcon,
  ExternalLink,
  MessageSquare 
} from "lucide-react";
import { useState } from "react";
import type { Registry, Gift } from "@shared/schema";

export default function SuccessPage() {
  const [match, params] = useRoute("/success/:slug");
  const [showQRShare, setShowQRShare] = useState(false);
  const slug = params?.slug;

  // Fetch registry data
  const { data: registry, isLoading: registryLoading } = useQuery<Registry>({
    queryKey: ["/api/registries", slug],
    enabled: !!slug,
  });

  // Fetch gifts for this registry
  const { data: gifts = [], isLoading: giftsLoading } = useQuery<Gift[]>({
    queryKey: ["/api/registries", registry?.id, "gifts"],
    enabled: !!registry?.id,
  });

  if (!match) return null;

  if (registryLoading || giftsLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center">
        <div className="text-center">
          <Heart className="w-12 h-12 text-wedding-blue mx-auto mb-4 animate-pulse" />
          <p className="text-gray-600">Loading your registry...</p>
        </div>
      </div>
    );
  }

  if (!registry) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Registry not found</p>
        </div>
      </div>
    );
  }

  const shareUrl = `${window.location.origin}/registry/${slug}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-8 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Success Header */}
        <div className="text-center mb-8">
          <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🎉 Your Gift List is Live!
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            "{registry.title}" has been successfully created
          </p>
          <p className="text-lg text-gray-500 italic">
            "May all your dreams come true and every gift bring you joy on your special day"
          </p>
        </div>

        {/* Gift List Summary */}
        <Card className="mb-8 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GiftIcon className="w-6 h-6 text-wedding-blue" />
              Your Gift List ({gifts.length} {gifts.length === 1 ? 'item' : 'items'})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {gifts.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <GiftIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No gifts added yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {gifts.map((gift, index) => (
                  <div key={gift.id} className="border rounded-lg p-4 bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="bg-wedding-blue text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold">
                            {index + 1}
                          </span>
                          <h3 className="font-semibold text-gray-900">{gift.title}</h3>
                        </div>
                        
                        {gift.imageUrl && (
                          <div className="mb-3">
                            <img 
                              src={gift.imageUrl} 
                              alt={gift.title}
                              className="w-24 h-24 object-cover rounded-lg border"
                            />
                          </div>
                        )}
                        
                        {gift.notes && (
                          <p className="text-gray-600 text-sm mb-2">{gift.notes}</p>
                        )}
                        
                        {gift.url && (
                          <a
                            href={gift.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-wedding-blue hover:underline text-sm flex items-center gap-1"
                          >
                            <ExternalLink className="w-3 h-3" />
                            View Item
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Button
            asChild
            className="flex items-center justify-center gap-2 p-4 text-center bg-wedding-blue hover:bg-blue-700"
          >
            <a href={`/registry/${slug}`}>
              <Edit className="w-5 h-5" />
              Edit Gift List
            </a>
          </Button>
          
          <Button
            variant="secondary"
            onClick={() => setShowQRShare(true)}
            className="flex items-center justify-center gap-2 p-4 bg-green-100 hover:bg-green-200 text-green-800"
          >
            <Share2 className="w-5 h-5" />
            Share with Friends
          </Button>
          
          <Button
            variant="outline"
            onClick={() => setShowQRShare(true)}
            className="flex items-center justify-center gap-2 p-4"
          >
            <QrCode className="w-5 h-5" />
            QR for Invitations
          </Button>
        </div>

        {/* Feedback Section */}
        <Card className="mb-8 shadow-lg border-2 border-blue-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-wedding-blue">
              <MessageSquare className="w-6 h-6" />
              Help Us Improve Giftify
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <p className="text-gray-600 mb-4">
                Your feedback helps us make Giftify better for couples and their loved ones. 
                Share your experience with us!
              </p>
              <Button
                onClick={() => window.open('https://docs.google.com/forms/d/e/1FAIpQLSdEyZH7v93iAs2sQuFdK6J3wcvSdZaNFvkrGyXiJY3qOe08nQ/viewform?usp=header', '_blank')}
                className="bg-green-600 hover:bg-green-700 text-white px-6"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Share Feedback
              </Button>
              <p className="text-xs text-gray-500 mt-2">
                Takes less than 2 minutes • Helps us serve you better
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Sharing Instructions */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <h3 className="font-semibold text-wedding-blue mb-4">How to share your gift list:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
              <div>
                <h4 className="font-medium mb-2">Digital Sharing:</h4>
                <ul className="space-y-1">
                  <li>• Share the link via WhatsApp, email, or social media</li>
                  <li>• Send directly to family and friends</li>
                  <li>• Post on your wedding website</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Print Options:</h4>
                <ul className="space-y-1">
                  <li>• Download QR code for wedding invitations</li>
                  <li>• Print QR code on save-the-date cards</li>
                  <li>• Include QR code in wedding programs</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Registry Link */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500 mb-2">Your registry link:</p>
          <div className="bg-gray-100 rounded-lg p-3 font-mono text-sm break-all">
            {shareUrl}
          </div>
        </div>
      </div>

      {/* QR Code Share Modal */}
      {showQRShare && (
        <QRCodeShare
          registryUrl={shareUrl}
          registryTitle={registry.title}
          onClose={() => setShowQRShare(false)}
        />
      )}
    </div>
  );
}