'use client';

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Connection, Person, Skill, Proficiency } from '@/types/graph';
import { Link2 } from 'lucide-react';

interface AddConnectionDialogProps {
    people: Person[];
    skills: Skill[];
    onAdd: (connection: Connection) => void;
}

const AddConnectionDialog = ({ people, skills, onAdd }: AddConnectionDialogProps) => {
    const [open, setOpen] = useState(false);
    const [personId, setPersonId] = useState('');
    const [skillId, setSkillId] = useState('');
    const [proficiency, setProficiency] = useState<Proficiency>('learning');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!personId || !skillId) return;
        onAdd({ personId, skillId, proficiency });
        setPersonId('');
        setSkillId('');
        setProficiency('learning');
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger render={
                <Button variant="default" className="gap-2 bg-blue-600 hover:bg-blue-700">
                    <Link2 size={16} /> Add Connection
                </Button>
            } />
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Connect Person to Skill</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4 py-4">
                    <div className="space-y-2 flex flex-col">
                        <Label>Person</Label>
                        <Select value={personId} onValueChange={(val) => setPersonId(val ?? '')}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a person" />
                            </SelectTrigger>
                            <SelectContent>
                                {people.map((p) => (
                                    <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2 flex flex-col">
                        <Label>Skill</Label>
                        <Select value={skillId} onValueChange={(val) => setSkillId(val ?? '')}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a skill" />
                            </SelectTrigger>
                            <SelectContent>
                                {skills.map((s) => (
                                    <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2 flex flex-col">
                        <Label>Proficiency</Label>
                        <Select value={proficiency} onValueChange={(v) => setProficiency((v as Proficiency) ?? 'learning')}>
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="learning">Learning</SelectItem>
                                <SelectItem value="familiar">Familiar</SelectItem>
                                <SelectItem value="expert">Expert</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <DialogFooter>
                        <Button type="submit">Create Connection</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default AddConnectionDialog;
