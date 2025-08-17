import { Heart, LogIn } from "lucide-react";
import { FaGoogle } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    isSignUp: false,
  });

  // Registry creation mutation
  const createRegistryMutation = useMutation({
    mutationFn: async (registryData: { title: string; description: string }) => {
      const response = await apiRequest("POST", "/api/registries", registryData);
      return await response.json();
    },
    onSuccess: (registry) => {
      setLocation(`/registry/${registry.slug}`);
    },
  });

  const authMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const endpoint = data.isSignUp ? "/api/auth/signup" : "/api/auth/login";
      const response = await apiRequest("POST", endpoint, {
        email: data.email,
        password: data.password,
        name: data.isSignUp ? data.name : undefined,
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Authentication failed");
      }
      return await response.json();
    },
    onSuccess: () => {
      toast({ title: `${formData.isSignUp ? "Account created" : "Logged in"} successfully!` });
      // Create registry after successful authentication
      createRegistryMutation.mutate({
        title: "My Gift Registry",
        description: "Thank you for celebrating with us!",
      });
    },
    onError: (error: Error) => {
      toast({ 
        title: "Authentication failed", 
        description: error.message,
        variant: "destructive" 
      });
    },
  });

  // Demo login function
  const handleDemoLogin = () => {
    const demoEmail = "demo@example.com";
    authMutation.mutate({
      email: demoEmail,
      password: "demo123",
      name: "Demo User",
      isSignUp: true,
    });
  };

  // Google OAuth function (placeholder for future implementation)
  const handleGoogleLogin = () => {
    toast({
      title: "Google Sign-In",
      description: "Google OAuth integration coming soon! Use demo login for now.",
      variant: "default"
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.password || (formData.isSignUp && !formData.name)) {
      toast({ 
        title: "Missing information", 
        description: "Please fill in all required fields",
        variant: "destructive" 
      });
      return;
    }
    authMutation.mutate(formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        
        {/* Header */}
        <div className="text-center mb-8">
          <Heart className="w-12 h-12 text-wedding-blue mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome to
            <span className="text-wedding-blue"> Giftify</span>
          </h1>
          <p className="text-gray-600">
            {formData.isSignUp ? "Create your account to get started" : "Sign in to manage your gift lists"}
          </p>
        </div>

        {/* Auth Form */}
        <Card className="shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2 text-xl">
              <LogIn className="w-5 h-5 text-wedding-blue" />
              {formData.isSignUp ? "Create Account" : "Sign In"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              {formData.isSignUp && (
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Your full name"
                    required={formData.isSignUp}
                  />
                </div>
              )}
              
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="your@email.com"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  placeholder="Enter your password"
                  required
                />
              </div>
              
              <div className="space-y-4 pt-6">
                <Button 
                  type="submit"
                  disabled={authMutation.isPending || createRegistryMutation.isPending}
                  className="w-full bg-wedding-blue hover:bg-blue-700"
                >
                  {authMutation.isPending 
                    ? (formData.isSignUp ? "Creating Account..." : "Signing In...") 
                    : createRegistryMutation.isPending
                    ? "Creating Registry..."
                    : (formData.isSignUp ? "Create Account" : "Sign In")
                  }
                </Button>
                
                <div className="relative my-4">
                  <Separator />
                  <span className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-3 text-sm text-gray-500">
                    or
                  </span>
                </div>
                
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleGoogleLogin}
                  disabled={authMutation.isPending || createRegistryMutation.isPending}
                  className="w-full flex items-center justify-center gap-2"
                >
                  <FaGoogle className="w-4 h-4 text-red-500" />
                  Continue with Google
                </Button>
                
                <Button
                  type="button"
                  variant="secondary"
                  onClick={handleDemoLogin}
                  disabled={authMutation.isPending || createRegistryMutation.isPending}
                  className="w-full bg-green-100 hover:bg-green-200 text-green-800"
                >
                  Try Demo (No Sign-up Required)
                </Button>
                
                <div className="text-center pt-4">
                  <Button
                    type="button"
                    variant="link"
                    onClick={() => setFormData(prev => ({ 
                      ...prev, 
                      isSignUp: !prev.isSignUp,
                      name: "",
                      email: "",
                      password: ""
                    }))}
                    className="text-wedding-blue"
                  >
                    {formData.isSignUp ? "Already have an account? Sign In" : "Need an account? Sign Up"}
                  </Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
        
        {/* Demo Note */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Demo: Use any email and password to create an account
          </p>
        </div>
      </div>
    </div>
  );
}