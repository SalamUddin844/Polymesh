import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, BarChart3, Users, Zap, ArrowRight, Layout, Layers } from "lucide-react";

export default function Index() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    // TODO: Implement authentication
    setTimeout(() => {
      setIsLoading(false);
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-primary/5">
      {/* Hero Section */}
      <div className="container mx-auto px-4 pt-16 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Hero content */}
          <div className="space-y-6">
            <div className="space-y-2">
              <h1 className="text-5xl font-bold tracking-tight text-foreground">
                Organize everything with{" "}
                <span className="text-primary">Polymesh</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                The visual project management tool that helps teams stay organized, 
                productive, and focused on what matters most.
              </p>
            </div>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-4 pt-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-task-green/10 rounded-lg">
                  <Layout className="w-5 h-5 text-task-green" />
                </div>
                <span className="text-sm font-medium">Visual Boards</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-task-blue/10 rounded-lg">
                  <Layers className="w-5 h-5 text-task-blue" />
                </div>
                <span className="text-sm font-medium">Drag & Drop</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-task-purple/10 rounded-lg">
                  <Users className="w-5 h-5 text-task-purple" />
                </div>
                <span className="text-sm font-medium">Team Collaboration</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-task-orange/10 rounded-lg">
                  <Zap className="w-5 h-5 text-task-orange" />
                </div>
                <span className="text-sm font-medium">Real-time Updates</span>
              </div>
            </div>
          </div>

          {/* Right side - Auth forms */}
          <div className="flex justify-center lg:justify-end">
            <Card className="w-full max-w-md shadow-lg border-0 bg-card/80 backdrop-blur">
              <CardHeader className="space-y-1">
                <CardTitle className="text-2xl font-bold text-center">Get Started</CardTitle>
                <CardDescription className="text-center">
                  Create your account to start organizing your projects
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="signup" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="signup">Sign Up</TabsTrigger>
                    <TabsTrigger value="login">Login</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="signup" className="space-y-4 mt-6">
                    <form onSubmit={handleAuth} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          placeholder="Enter your full name"
                          type="text"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          placeholder="Enter your email"
                          type="email"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                          id="password"
                          placeholder="Create a password"
                          type="password"
                          required
                        />
                      </div>
                      <Button
                        type="submit"
                        className="w-full"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          "Creating account..."
                        ) : (
                          <>
                            Create Account
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </>
                        )}
                      </Button>
                    </form>
                  </TabsContent>
                  
                  <TabsContent value="login" className="space-y-4 mt-6">
                    <form onSubmit={handleAuth} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="login-email">Email</Label>
                        <Input
                          id="login-email"
                          placeholder="Enter your email"
                          type="email"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="login-password">Password</Label>
                        <Input
                          id="login-password"
                          placeholder="Enter your password"
                          type="password"
                          required
                        />
                      </div>
                      <Button
                        type="submit"
                        className="w-full"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          "Signing in..."
                        ) : (
                          <>
                            Sign In
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </>
                        )}
                      </Button>
                    </form>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Why teams choose Polymesh</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience the power of visual project management with features designed for modern teams
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Stay Organized</h3>
              <p className="text-muted-foreground">
                Keep all your projects, tasks, and deadlines in one visual workspace
              </p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-task-green/10 rounded-2xl flex items-center justify-center">
                <BarChart3 className="w-8 h-8 text-task-green" />
              </div>
              <h3 className="text-xl font-semibold">Track Progress</h3>
              <p className="text-muted-foreground">
                Monitor project status and team productivity with clear visual indicators
              </p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-task-purple/10 rounded-2xl flex items-center justify-center">
                <Users className="w-8 h-8 text-task-purple" />
              </div>
              <h3 className="text-xl font-semibold">Collaborate Better</h3>
              <p className="text-muted-foreground">
                Work together seamlessly with real-time updates and team visibility
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-foreground/5 py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Layout className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-foreground">Polymesh</span>
          </div>
          <p className="text-muted-foreground">
            Built for teams who value clarity, productivity, and beautiful design.
          </p>
        </div>
      </footer>
    </div>
  );
}
