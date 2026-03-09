import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { Person, Skill, Connection, Proficiency } from '@/types/graph';
import { PROFICIENCY_COLORS } from '@/lib/graphUtils';
import EditPersonDialog from './EditPersonDialog';
import EditSkillDialog from './EditSkillDialog';

interface DetailPanelProps {
    selectedNode: { type: 'person' | 'skill'; data: any; id: string } | null;
    allPeople: Person[];
    allSkills: Skill[];
    allConnections: Connection[];
    onDeletePerson: (id: string) => void;
    onDeleteSkill: (id: string) => void;
    onDeleteConnection: (personId: string, skillId: string) => void;
    onEditPerson: (person: Person) => void;
    onEditSkill: (skill: Skill) => void;
}

const DetailPanel = ({
    selectedNode,
    allPeople,
    allSkills,
    allConnections,
    onDeletePerson,
    onDeleteSkill,
    onDeleteConnection,
    onEditPerson,
    onEditSkill
}: DetailPanelProps) => {
    if (!selectedNode) {
        return (
            <Card className="h-full flex items-center justify-center text-muted-foreground border-none shadow-none bg-transparent">
                <p>Select a node to see details</p>
            </Card>
        );
    }

    const isPerson = selectedNode.type === 'person';

    if (isPerson) {
        const person = allPeople.find(p => p.id === selectedNode.id);
        const personSkills = allConnections
            .filter(c => c.personId === selectedNode.id)
            .map(c => ({
                ...allSkills.find(s => s.id === c.skillId),
                proficiency: c.proficiency
            }));

        return (
            <div className="flex flex-col h-full">
                <div className="mb-6 flex justify-between items-start">
                    <div className="flex-1">
                        <h2 className="text-2xl font-bold">{person?.name}</h2>
                        <p className="text-muted-foreground">{person?.role}</p>
                    </div>
                    <div className="flex gap-1">
                        {person && <EditPersonDialog person={person} onEdit={onEditPerson} />}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                            onClick={() => onDeletePerson(selectedNode.id)}
                        >
                            <Trash2 size={18} />
                        </Button>
                    </div>
                </div>

                <Separator className="mb-6" />

                <h3 className="text-lg font-semibold mb-3">Skills</h3>
                <ScrollArea className="flex-1">
                    <div className="space-y-4 pr-4">
                        {personSkills.length > 0 ? (
                            personSkills.map((ps, idx) => (
                                <div key={idx} className="flex items-center justify-between p-2 border rounded-md group">
                                    <div className="flex flex-col">
                                        <span className="font-medium text-sm">{ps?.name}</span>
                                        <Badge
                                            style={{ backgroundColor: PROFICIENCY_COLORS[ps.proficiency as Proficiency] }}
                                            className="text-[10px] w-fit h-4 px-1 text-white border-none mt-1"
                                        >
                                            {ps.proficiency}
                                        </Badge>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8 opacity-0 group-hover:opacity-100 text-destructive"
                                        onClick={() => onDeleteConnection(selectedNode.id, ps.id!)}
                                    >
                                        <Trash2 size={14} />
                                    </Button>
                                </div>
                            ))
                        ) : (
                            <p className="text-sm text-muted-foreground italic">No skills connected yet.</p>
                        )}
                    </div>
                </ScrollArea>
            </div>
        );
    } else {
        const skill = allSkills.find(s => s.id === selectedNode.id);
        const skillPeople = allConnections
            .filter(c => c.skillId === selectedNode.id)
            .map(c => ({
                ...allPeople.find(p => p.id === c.personId),
                proficiency: c.proficiency
            }));

        return (
            <div className="flex flex-col h-full">
                <div className="mb-6 flex justify-between items-start">
                    <div className="flex-1">
                        <h2 className="text-2xl font-bold">{skill?.name}</h2>
                        <p className="text-muted-foreground">{skill?.category}</p>
                    </div>
                    <div className="flex gap-1">
                        {skill && <EditSkillDialog skill={skill} onEdit={onEditSkill} />}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                            onClick={() => onDeleteSkill(selectedNode.id)}
                        >
                            <Trash2 size={18} />
                        </Button>
                    </div>
                </div>

                <Separator className="mb-6" />

                <h3 className="text-lg font-semibold mb-3">People with this Skill</h3>
                <ScrollArea className="flex-1">
                    <div className="space-y-4 pr-4">
                        {skillPeople.length > 0 ? (
                            skillPeople.map((sp, idx) => (
                                <div key={idx} className="flex items-center justify-between p-2 border rounded-md">
                                    <span className="font-medium text-sm">{sp.name}</span>
                                    <Badge
                                        style={{ backgroundColor: PROFICIENCY_COLORS[sp.proficiency as Proficiency] }}
                                        className="text-white border-none"
                                    >
                                        {sp.proficiency}
                                    </Badge>
                                </div>
                            ))
                        ) : (
                            <p className="text-sm text-muted-foreground italic">No one with this skill yet.</p>
                        )}
                    </div>
                </ScrollArea>
            </div>
        );
    }
};

export default DetailPanel;
