'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import React, { useState, useEffect, useRef } from 'react';

type ProfileDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  currentImage: string;
  onSave: (newImage: string) => void;
};

export function ProfileDialog({ isOpen, onOpenChange, currentImage, onSave }: ProfileDialogProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
      setPreviewUrl(currentImage);
      setSelectedFile(null);
    }
  }, [isOpen, currentImage]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // 2MB limit
        toast({
          variant: "destructive",
          title: "File too large",
          description: "Please select an image smaller than 2MB.",
        });
        return;
      }
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (previewUrl && previewUrl !== currentImage) {
      onSave(previewUrl);
      toast({
        title: "Profile updated!",
        description: "Your new profile picture has been saved.",
      });
    }
    onOpenChange(false);
  };
  
  const handleChooseFile = () => {
    fileInputRef.current?.click();
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
          <DialogDescription>
            Update your profile picture and details.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
            <div className="flex flex-col items-center gap-4">
                 <Avatar className="h-32 w-32">
                    <AvatarImage src={previewUrl || ''} alt="Profile Preview" />
                    <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <Input 
                    id="pictureFile" 
                    type="file" 
                    accept="image/png, image/jpeg, image/gif"
                    onChange={handleFileChange}
                    ref={fileInputRef}
                    className="hidden"
                />
                <Button variant="outline" onClick={handleChooseFile}>Choose Photo</Button>
                <p className="text-xs text-muted-foreground">Max file size: 2MB. JPG, PNG, or GIF.</p>
            </div>
             <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" defaultValue="Your Name" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue="your.email@university.edu" disabled/>
            </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
