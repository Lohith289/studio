
'use client';

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { useEffect, useState } from "react";
import type { Resource } from "../page";
import { useToast } from "@/hooks/use-toast";

type ResourceDialogProps = {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    onSave: (resource: Omit<Resource, 'id' | 'status' | 'updatedAt'>) => void;
    resource: Resource | null;
}

export function ResourceDialog({ isOpen, onOpenChange, onSave, resource }: ResourceDialogProps) {
    const [name, setName] = useState('');
    const [type, setType] = useState('');
    const [occupancy, setOccupancy] = useState([50]);
    const { toast } = useToast();

    useEffect(() => {
        if (resource) {
            setName(resource.name);
            setType(resource.type);
            setOccupancy([resource.occupancy]);
        } else {
            // Reset for new resource
            setName('');
            setType('');
            setOccupancy([50]);
        }
    }, [resource, isOpen]);

    const handleSubmit = () => {
        if (!name || !type) {
            toast({
                variant: 'destructive',
                title: 'Missing fields',
                description: 'Please fill in all fields to save the resource.',
            });
            return;
        }
        onSave({ name, type, occupancy: occupancy[0] });
    };

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{resource ? 'Edit Resource' : 'Add New Resource'}</DialogTitle>
                    <DialogDescription>
                        {resource ? 'Update the details for this resource.' : 'Fill in the details for the new resource.'}
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">
                            Name
                        </Label>
                        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="type" className="text-right">
                            Type
                        </Label>
                        <Select value={type} onValueChange={setType}>
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Select a type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Library">Library</SelectItem>
                                <SelectItem value="Computer Lab">Computer Lab</SelectItem>
                                <SelectItem value="Student Center">Student Center</SelectItem>
                                <SelectItem value="Lab">Lab</SelectItem>
                                <SelectItem value="Dining">Dining</SelectItem>
                                <SelectItem value="Study Space">Study Space</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="occupancy" className="text-right">
                            Occupancy
                        </Label>
                        <div className="col-span-3 flex items-center gap-4">
                           <Slider
                                id="occupancy"
                                min={0}
                                max={100}
                                step={1}
                                value={occupancy}
                                onValueChange={setOccupancy}
                                className="flex-1"
                            />
                            <span className="text-sm font-medium w-12 text-center">{occupancy[0]}%</span>
                        </div>
                    </div>
                </div>
                <DialogFooter>
                    <Button type="button" onClick={handleSubmit}>Save changes</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
