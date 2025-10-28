
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/logo";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";

export default function LoginPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = () => {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            if (email && password) {
                toast({
                    title: "Login Successful",
                    description: "Welcome back!",
                });
                router.push('/home');
            } else {
                toast({
                    variant: 'destructive',
                    title: "Login Failed",
                    description: "Please enter your email and password.",
                });
            }
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="relative flex items-center justify-center min-h-screen bg-background overflow-hidden">
             <Image
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
                alt="Blurred universe background"
                layout="fill"
                objectFit="cover"
                className="absolute inset-0 z-0 filter blur-sm"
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
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input 
                            id="email" 
                            type="email" 
                            placeholder="m@example.com" 
                            required 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input 
                            id="password" 
                            type="password" 
                            required 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-4">
                    <Button className="w-full" onClick={handleLogin} disabled={loading}>
                        {loading ? 'Logging in...' : 'Login'}
                    </Button>
                    <p className="text-xs text-center text-muted-foreground">
                        Don't have an account?{' '}
                        <Link href="#" className="underline hover:text-primary">
                            Sign up
                        </Link>
                    </p>
                </CardFooter>
            </Card>
        </div>
    );
}
