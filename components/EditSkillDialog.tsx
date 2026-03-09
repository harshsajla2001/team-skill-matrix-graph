'use client';

import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Skill } from '@/types/graph';
import { Edit } from 'lucide-react';

interface EditSkillDialogProps {
    skill: Skill;
    onEdit: (skill: Skill) => void;
}

const EditSkillDialog = ({ skill, onEdit }: EditSkillDialogProps) => {
    const [open, setOpen] = useState(false);
    const [name, setName] = useState(skill.name);
    const [category, setCategory] = useState(skill.category || '');

    useEffect(() => {
        setName(skill.name);
        setCategory(skill.category || '');
    }, [skill]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;
        onEdit({ ...skill, name, category });
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger render={
                <Button variant="ghost" size="icon" className="hover:bg-green-50 text-green-600">
                    <Edit size={18} />
                </Button>
            } />
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit Skill</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="edit-skill-name">Skill Name</Label>
                        <Input
                            id="edit-skill-name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="edit-category">Category</Label>
                        <Input
                            id="edit-category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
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

export default EditSkillDialog;
