import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Code, Target, AlertTriangle } from 'lucide-react';
import { GraphData } from '@/types/graph';

interface SummaryPanelProps {
    data: GraphData;
}

const SummaryPanel = ({ data }: SummaryPanelProps) => {
    const totalPeople = data.people.length;
    const totalSkills = data.skills.length;

    // Most common skill
    const skillCounts = data.connections.reduce((acc, curr) => {
        acc[curr.skillId] = (acc[curr.skillId] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    let mostCommonSkillName = 'None';
    let maxCount = 0;
    Object.entries(skillCounts).forEach(([id, count]) => {
        if (count > maxCount) {
            maxCount = count;
            const skill = data.skills.find(s => s.id === id);
            mostCommonSkillName = skill?.name || 'Unknown';
        }
    });

    // Skill gaps (skills with only one person)
    const skillGaps = data.skills.filter(skill => {
        const count = data.connections.filter(c => c.skillId === skill.id).length;
        return count === 1;
    });

    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 w-full">
            <Card className="bg-white/50 backdrop-blur-sm border-blue-100">
                <CardContent className="pt-6 flex items-center gap-4">
                    <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                        <Users size={20} />
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground uppercase font-semibold">Total People</p>
                        <p className="text-2xl font-bold">{totalPeople}</p>
                    </div>
                </CardContent>
            </Card>

            <Card className="bg-white/50 backdrop-blur-sm border-green-100">
                <CardContent className="pt-6 flex items-center gap-4">
                    <div className="bg-green-100 p-2 rounded-lg text-green-600">
                        <Code size={20} />
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground uppercase font-semibold">Total Skills</p>
                        <p className="text-2xl font-bold">{totalSkills}</p>
                    </div>
                </CardContent>
            </Card>

            <Card className="bg-white/50 backdrop-blur-sm border-purple-100">
                <CardContent className="pt-6 flex items-center gap-4">
                    <div className="bg-purple-100 p-2 rounded-lg text-purple-600">
                        <Target size={20} />
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground uppercase font-semibold">Most Common</p>
                        <p className="text-xl font-bold truncate max-w-[120px]">{mostCommonSkillName}</p>
                    </div>
                </CardContent>
            </Card>

            <Card className="bg-white/50 backdrop-blur-sm border-orange-100">
                <CardContent className="pt-6 flex items-center gap-4">
                    <div className="bg-orange-100 p-2 rounded-lg text-orange-600">
                        <AlertTriangle size={20} />
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground uppercase font-semibold">Skill Gaps</p>
                        <p className="text-2xl font-bold">{skillGaps.length}</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default SummaryPanel;
