import { useState, useEffect } from "react";
import QRCode from "qrcode";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { 
  Copy, 
  Download, 
  Share2, 
  MessageCircle, 
  Facebook, 
  Twitter,
  Instagram,
  Mail,
  X
} from "lucide-react";

interface QRCodeShareProps {
  registryUrl: string;
  registryTitle: string;
  onClose: () => void;
}

export default function QRCodeShare({ registryUrl, registryTitle, onClose }: QRCodeShareProps) {
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>("");
  const { toast } = useToast();

  useEffect(() => {
    generateQRCode();
  }, [registryUrl]);

  const generateQRCode = async () => {
    try {
      const dataUrl = await QRCode.toDataURL(registryUrl, {
        width: 300,
        margin: 2,
        color: {
          dark: '#1e40af', // wedding-blue
          light: '#ffffff'
        }
      });
      setQrCodeDataUrl(dataUrl);
    } catch (error) {
      console.error('Error generating QR code:', error);
      toast({
        title: "Error generating QR code",
        description: "Please try again later",
        variant: "destructive"
      });
    }
  };

  const copyToClipboard = async (text: string, type: string = "Text") => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: `${type} copied to clipboard!`,
        description: "You can now paste it anywhere"
      });
    } catch (error) {
      console.error('Error copying to clipboard:', error);
      toast({
        title: "Failed to copy",
        description: "Please try selecting and copying manually",
        variant: "destructive"
      });
    }
  };

  const copyQRCodeImage = async () => {
    if (!qrCodeDataUrl) return;
    
    try {
      const response = await fetch(qrCodeDataUrl);
      const blob = await response.blob();
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob })
      ]);
      toast({
        title: "QR code copied!",
        description: "You can now paste the QR code image"
      });
    } catch (error) {
      console.error('Error copying QR code:', error);
      toast({
        title: "Failed to copy QR code",
        description: "Please try downloading instead",
        variant: "destructive"
      });
    }
  };

  const downloadQRCode = () => {
    if (!qrCodeDataUrl) return;
    
    const link = document.createElement('a');
    link.download = `${registryTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_qr_code.png`;
    link.href = qrCodeDataUrl;
    link.click();
    
    toast({
      title: "QR code downloaded!",
      description: "Check your downloads folder"
    });
  };

  const shareToSocial = (platform: 'whatsapp' | 'facebook' | 'twitter' | 'instagram' | 'email') => {
    const message = `Check out our wedding registry: ${registryTitle}`;
    const encodedMessage = encodeURIComponent(message);
    const encodedUrl = encodeURIComponent(registryUrl);
    
    let shareUrl = '';
    
    switch (platform) {
      case 'whatsapp':
        shareUrl = `https://wa.me/?text=${encodedMessage}%20${encodedUrl}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedMessage}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodedMessage}&url=${encodedUrl}`;
        break;
      case 'instagram':
        // Instagram doesn't support direct URL sharing, so copy to clipboard
        copyToClipboard(`${message} ${registryUrl}`, "Instagram message");
        return;
      case 'email':
        shareUrl = `mailto:?subject=${encodeURIComponent(registryTitle)}&body=${encodedMessage}%20${encodedUrl}`;
        break;
      default:
        return;
    }
    
    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="max-w-lg w-full bg-white max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2">
              <Share2 className="w-5 h-5" />
              Share Your Registry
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
          
          {/* QR Code */}
          <div className="text-center">
            <h3 className="font-semibold mb-4">QR Code</h3>
            {qrCodeDataUrl ? (
              <div className="bg-white p-4 rounded-lg border-2 border-gray-100 inline-block">
                <img 
                  src={qrCodeDataUrl} 
                  alt="Registry QR Code" 
                  className="w-48 h-48 mx-auto"
                />
              </div>
            ) : (
              <div className="w-48 h-48 mx-auto bg-gray-100 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">Generating QR code...</p>
              </div>
            )}
            
            <div className="flex gap-2 justify-center mt-4">
              <Button
                variant="outline"
                onClick={copyQRCodeImage}
                disabled={!qrCodeDataUrl}
                className="disabled:opacity-50"
              >
                <Copy className="w-4 h-4 mr-2" />
                Copy QR
              </Button>
              <Button
                variant="outline"
                onClick={downloadQRCode}
                disabled={!qrCodeDataUrl}
                className="disabled:opacity-50"
              >
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          </div>

          {/* Registry Link */}
          <div>
            <Label>Registry Link</Label>
            <div className="flex gap-2 mt-1">
              <Input value={registryUrl} readOnly className="text-sm" />
              <Button
                variant="outline"
                size="sm"
                onClick={() => copyToClipboard(registryUrl, "Link")}
                className="px-3"
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Social Media Sharing */}
          <div>
            <h3 className="font-semibold mb-3">Share on Social Media</h3>
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                onClick={() => shareToSocial('whatsapp')}
                className="flex items-center gap-2 justify-start"
              >
                <MessageCircle className="w-4 h-4 text-green-600" />
                WhatsApp
              </Button>
              <Button
                variant="outline"
                onClick={() => shareToSocial('facebook')}
                className="flex items-center gap-2 justify-start"
              >
                <Facebook className="w-4 h-4 text-blue-600" />
                Facebook
              </Button>
              <Button
                variant="outline"
                onClick={() => shareToSocial('twitter')}
                className="flex items-center gap-2 justify-start"
              >
                <Twitter className="w-4 h-4 text-blue-400" />
                Twitter
              </Button>
              <Button
                variant="outline"
                onClick={() => shareToSocial('instagram')}
                className="flex items-center gap-2 justify-start"
              >
                <Instagram className="w-4 h-4 text-pink-600" />
                Instagram
              </Button>
              <Button
                variant="outline"
                onClick={() => shareToSocial('email')}
                className="flex items-center gap-2 justify-start col-span-2"
              >
                <Mail className="w-4 h-4 text-gray-600" />
                Email
              </Button>
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-medium text-wedding-blue mb-2">How to share:</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Save or screenshot the QR code to share in messages</li>
              <li>• Copy the link to paste anywhere</li>
              <li>• Use social media buttons for direct sharing</li>
              <li>• Print the QR code for wedding invitations</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}