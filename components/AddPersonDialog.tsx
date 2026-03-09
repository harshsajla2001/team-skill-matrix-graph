'use client';

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Person } from '@/types/graph';
import { Plus } from 'lucide-react';

interface AddPersonDialogProps {
    onAdd: (person: Omit<Person, 'id'>) => void;
}

const AddPersonDialog = ({ onAdd }: AddPersonDialogProps) => {
    const [open, setOpen] = useState(false);
    const [name, setName] = useState('');
    const [role, setRole] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;
        onAdd({ name, role });
        setName('');
        setRole('');
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            {/* 
        In Base UI version of Shadcn, DialogTrigger uses 'render' prop for custom elements 
        or just wraps them. 'asChild' is not used here.
      */}
            <DialogTrigger render={
                <Button variant="outline" className="gap-2">
                    <Plus size={16} /> Add Person
                </Button>
            } />
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Add New Person</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Alice"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="role">Role</Label>
                        <Input
                            id="role"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            placeholder="e.g. Frontend Engineer"
                        />
                    </div>
                    <DialogFooter>
                        <Button type="submit">Add Person</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default AddPersonDialog;
