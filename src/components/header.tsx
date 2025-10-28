
'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { LogIn, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ThemeToggle } from './theme-toggle';
import { useSearch } from '@/context/SearchProvider';
import { useState, useEffect } from 'react';
import { ProfileDialog } from './profile-dialog';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { Logo } from './logo';

export function Header() {
  const { searchQuery, setSearchQuery } = useSearch();
  const [isProfileDialogOpen, setIsProfileDialogOpen] = useState(false);
  const [profileImage, setProfileImage] = useState("https://picsum.photos/seed/user1/40/40");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    // Check sessionStorage only on client side
    if (typeof window !== 'undefined') {
      const loggedInStatus = sessionStorage.getItem('isLoggedIn');
      setIsLoggedIn(loggedInStatus === 'true');
    }
  }, []);


  const handleLogout = () => {
    sessionStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
    router.push('/login');
  }

  return (
    <>
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
        <div className="flex items-center">
            <SidebarTrigger className="group-data-[collapsible=icon]:hidden md:flex" />
             <Link href="/" className="font-bold font-headline text-lg items-center group-data-[collapsible=icon]:hidden md:flex hidden ml-2">
                <Logo className="h-8 w-8 mr-2 text-primary" />
                <span className="text-2xl font-bold font-headline">
                    <span className="text-red-500">U</span>ni<span className="text-red-500">V</span>erse
                </span>
            </Link>
        </div>
        <div className="flex flex-1 items-center justify-end gap-4">
          <div className="relative flex-initial md:grow-0">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search..."
              className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
              suppressHydrationWarning={true}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <ThemeToggle />
          {isLoggedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                  <Avatar className="h-9 w-9">
                    <AvatarImage
                      src={profileImage}
                      alt="User"
                      data-ai-hint="user avatar"
                    />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => setIsProfileDialogOpen(true)}>Profile</DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/settings">Settings</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={handleLogout}>Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild>
                <Link href="/login">
                    <LogIn className="mr-2 h-4 w-4"/>
                    Login
                </Link>
            </Button>
          )}
        </div>
      </header>
      <ProfileDialog 
        isOpen={isProfileDialogOpen}
        onOpenChange={setIsProfileDialogOpen}
        currentImage={profileImage}
        onSave={setProfileImage}
      />
    </>
  );
}
