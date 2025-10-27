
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
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ThemeToggle } from './theme-toggle';
import { useSearch } from '@/context/SearchProvider';
import { useState } from 'react';
import { ProfileDialog } from './profile-dialog';
import Link from 'next/link';

export function Header() {
  const { searchQuery, setSearchQuery } = useSearch();
  const [isProfileDialogOpen, setIsProfileDialogOpen] = useState(false);
  const [profileImage, setProfileImage] = useState("https://storage.googleapis.com/project-spark-34a19.appspot.com/6000-firebase-studio-1761567438739-assets/Screenshot%202025-10-27%20at%209.16.07%E2%80%AFPM.png");


  return (
    <>
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
        <div className="flex items-center gap-2">
            <SidebarTrigger className="group-data-[collapsible=icon]:hidden md:flex" />
            <span className="text-2xl font-bold font-headline group-data-[collapsible=icon]:hidden">
                <span className="text-red-600">U</span>ni<span className="text-red-600">V</span>erse
            </span>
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
              <DropdownMenuItem>Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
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
