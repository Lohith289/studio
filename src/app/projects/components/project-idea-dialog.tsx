
'use client';

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import type { ProjectIdea } from "@/lib/project-data";

type ProjectIdeaDialogProps = {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    onSave: (idea: Omit<ProjectIdea, 'id' | 'ownerId' | 'members' | 'chat'>) => void;
    projectIdea: ProjectIdea | null;
}

export function ProjectIdeaDialog({ isOpen, onOpenChange, onSave, projectIdea }: ProjectIdeaDialogProps) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [skills, setSkills] = useState('');
    const { toast } = useToast();

    useEffect(() => {
        if (projectIdea) {
            setTitle(projectIdea.title);
            setDescription(projectIdea.description);
            setSkills(projectIdea.skills);
        } else {
            setTitle('');
            setDescription('');
            setSkills('');
        }
    }, [projectIdea, isOpen]);

    const handleSubmit = () => {
        if (!title || !description) {
            toast({
                variant: 'destructive',
                title: 'Missing fields',
                description: 'Please fill out the title and description.',
            });
            return;
        }
        onSave({ title, description, skills });
    };

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{projectIdea ? 'Edit Project Idea' : 'Add New Project Idea'}</DialogTitle>
                    <DialogDescription>
                        {projectIdea ? 'Update the details for your project idea.' : 'Fill in the details for your new project idea.'}
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="title">Project Title</Label>
                        <Input id="title" placeholder="e.g., Campus Event Finder" value={title} onChange={(e) => setTitle(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea id="description" placeholder="Describe your project idea in detail..." value={description} onChange={(e) => setDescription(e.target.value)} rows={5} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="skills">Skills Needed (comma-separated)</Label>
                        <Input id="skills" placeholder="e.g., React, Python, UI/UX Design" value={skills} onChange={(e) => setSkills(e.target.value)} />
                    </div>
                </div>
                <DialogFooter>
                    <Button type="button" onClick={handleSubmit}>Save changes</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
