import React, { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { User } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Badge } from '@/components/ui/badge';
import { PROFICIENCY_COLORS } from '@/lib/graphUtils';
import { Proficiency } from '@/types/graph';

const PersonNode = ({ data, selected }: NodeProps) => {
    return (
        <Tooltip>
            <TooltipTrigger>
                <Card className={`w-[180px] border-2 ${selected ? 'border-primary' : 'border-blue-200'} shadow-md cursor-pointer hover:shadow-lg transition-shadow animate-in zoom-in fade-in slide-in-from-top-4 duration-500`}>
                    <CardContent className="p-4 flex items-center gap-3">
                        <div className="bg-blue-100 p-2 rounded-full text-blue-600 shrink-0">
                            <User size={20} />
                        </div>
                        <div className="overflow-hidden">
                            <div className="font-bold text-sm truncate">{data.label}</div>
                            {data.role && <div className="text-xs text-muted-foreground truncate">{data.role}</div>}
                        </div>
                    </CardContent>
                    <Handle type="source" position={Position.Bottom} className="w-2 h-2 bg-blue-400" />
                    <Handle type="target" position={Position.Top} className="w-2 h-2 bg-blue-400" />
                </Card>
            </TooltipTrigger>
            <TooltipContent side="right" className="p-3 w-64">
                <div className="space-y-2">
                    <div>
                        <div className="font-bold">{data.label}</div>
                        <div className="text-xs text-muted-foreground">{data.role}</div>
                    </div>
                    {data.skills && data.skills.length > 0 && (
                        <div className="pt-2 border-t">
                            <div className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Skills</div>
                            <div className="flex flex-wrap gap-1">
                                {data.skills.map((s: any, i: number) => (
                                    <Badge
                                        key={i}
                                        variant="secondary"
                                        className="text-[10px] px-1 h-4"
                                        style={{ borderLeft: `3px solid ${PROFICIENCY_COLORS[s.proficiency as Proficiency]}` }}
                                    >
                                        {s.name}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </TooltipContent>
        </Tooltip>
    );
};

export default memo(PersonNode);
