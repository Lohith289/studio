
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/logo";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function LoginPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [activeTab, setActiveTab] = useState("login");
    
    // Login state
    const [loginEmail, setLoginEmail] = useState('');
    const [loginPassword, setLoginPassword] = useState('');
    const [loginLoading, setLoginLoading] = useState(false);

    // Signup state
    const [signupName, setSignupName] = useState('');
    const [signupEmail, setSignupEmail] = useState('');
    const [signupPassword, setSignupPassword] = useState('');
    const [signupLoading, setSignupLoading] = useState(false);

    const handleLogin = () => {
        setLoginLoading(true);
        // Simulate API call
        setTimeout(() => {
            if (loginEmail && loginPassword) {
                toast({
                    title: "Login Successful",
                    description: "Welcome back!",
                });
                sessionStorage.setItem('isLoggedIn', 'true');
                router.push('/');
            } else {
                toast({
                    variant: 'destructive',
                    title: "Login Failed",
                    description: "Please enter your email and password.",
                });
            }
            setLoginLoading(false);
        }, 1000);
    };

    const handleSignUp = () => {
        setSignupLoading(true);
        // Simulate API call
        setTimeout(() => {
             if (signupName && signupEmail && signupPassword) {
                toast({
                    title: "Sign Up Successful",
                    description: "Your account has been created. Please log in.",
                });
                // switch to login tab after successful signup
                setActiveTab("login");
            } else {
                toast({
                    variant: 'destructive',
                    title: "Sign Up Failed",
                    description: "Please fill in all fields.",
                });
            }
            setSignupLoading(false);
        }, 1000);
    }

    return (
        <div className="relative flex items-center justify-center min-h-screen bg-background overflow-hidden">
             <Image
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
                alt="Blurred universe background"
                fill
                className="absolute inset-0 z-0 filter blur-sm object-cover"
                data-ai-hint="galaxy universe"
            />
            <div className="absolute inset-0 bg-black/30 z-0"></div>

            <Card className="w-full max-w-sm z-10 bg-background/80 backdrop-blur-sm">
                <CardHeader className="text-center">
                    <div className="flex justify-center items-center mb-4">
                        <Logo className="h-16 w-16 text-primary" />
                    </div>
                    <CardTitle className="text-2xl font-bold font-headline">
                        Welcome to <span className="text-red-600">U</span>ni<span className="text-red-600">V</span>erse
                    </CardTitle>
                    <CardDescription>Enter your credentials to access your account</CardDescription>
                </CardHeader>
                <CardContent>
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="login">Login</TabsTrigger>
                            <TabsTrigger value="signup">Sign Up</TabsTrigger>
                        </TabsList>
                        <TabsContent value="login" className="space-y-4 pt-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input 
                                    id="email" 
                                    type="email" 
                                    placeholder="m@example.com" 
                                    required 
                                    value={loginEmail}
                                    onChange={(e) => setLoginEmail(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input 
                                    id="password" 
                                    type="password" 
                                    required 
                                    value={loginPassword}
                                    onChange={(e) => setLoginPassword(e.target.value)}
                                />
                            </div>
                            <Button className="w-full" onClick={handleLogin} disabled={loginLoading}>
                                {loginLoading ? 'Logging in...' : 'Login'}
                            </Button>
                        </TabsContent>
                        <TabsContent value="signup" className="space-y-4 pt-4">
                            <div className="space-y-2">
                                <Label htmlFor="signup-name">Name</Label>
                                <Input 
                                    id="signup-name" 
                                    type="text" 
                                    placeholder="Your Name" 
                                    required 
                                    value={signupName}
                                    onChange={(e) => setSignupName(e.target.value)}
                                />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="signup-email">Email</Label>
                                <Input 
                                    id="signup-email" 
                                    type="email" 
                                    placeholder="m@example.com" 
                                    required 
                                    value={signupEmail}
                                    onChange={(e) => setSignupEmail(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="signup-password">Password</Label>
                                <Input 
                                    id="signup-password" 
                                    type="password" 
                                    required 
                                    value={signupPassword}
                                    onChange={(e) => setSignupPassword(e.target.value)}
                                />
                            </div>
                             <Button className="w-full" onClick={handleSignUp} disabled={signupLoading}>
                                {signupLoading ? 'Signing up...' : 'Sign Up'}
                            </Button>
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    );
}
