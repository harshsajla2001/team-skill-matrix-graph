'use client';

import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Person } from '@/types/graph';
import { Edit } from 'lucide-react';

interface EditPersonDialogProps {
    person: Person;
    onEdit: (person: Person) => void;
}

const EditPersonDialog = ({ person, onEdit }: EditPersonDialogProps) => {
    const [open, setOpen] = useState(false);
    const [name, setName] = useState(person.name);
    const [role, setRole] = useState(person.role || '');

    useEffect(() => {
        setName(person.name);
        setRole(person.role || '');
    }, [person]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;
        onEdit({ ...person, name, role });
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger render={
                <Button variant="ghost" size="icon" className="hover:bg-blue-50 text-blue-600">
                    <Edit size={18} />
                </Button>
            } />
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit Person</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="edit-name">Name</Label>
                        <Input
                            id="edit-name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="edit-role">Role</Label>
                        <Input
                            id="edit-role"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                        />
                    </div>
                    <DialogFooter>
                        <Button type="submit">Save Changes</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default EditPersonDialog;
