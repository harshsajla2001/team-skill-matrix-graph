import React, { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Code2 } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Badge } from '@/components/ui/badge';
import { PROFICIENCY_COLORS } from '@/lib/graphUtils';
import { Proficiency } from '@/types/graph';

const SkillNode = ({ data, selected }: NodeProps) => {
    return (
        <Tooltip>
            <TooltipTrigger>
                <div className={`
                    w-[120px] h-[120px] rounded-full flex flex-col items-center justify-center p-4 text-center
                    border-2 shadow-md bg-white transition-all cursor-pointer animate-in zoom-in fade-in slide-in-from-bottom-4 duration-500
                    ${selected ? 'border-primary lg:scale-110 shadow-lg' : 'border-green-200 hover:border-green-400'}
                `}>
                    <div className="bg-green-100 p-2 rounded-full text-green-600 mb-1">
                        <Code2 size={24} />
                    </div>
                    <div className="font-bold text-xs truncate w-full">{data.label}</div>
                    {data.category && <div className="text-[10px] text-muted-foreground truncate w-full">{data.category}</div>}

                    <Handle type="target" position={Position.Top} className="w-2 h-2 bg-green-400" />
                    <Handle type="source" position={Position.Bottom} className="w-2 h-2 bg-green-400" />
                </div>
            </TooltipTrigger>
            <TooltipContent side="right" className="p-3 w-64">
                <div className="space-y-2">
                    <div>
                        <div className="font-bold">{data.label}</div>
                        <div className="text-xs text-muted-foreground">{data.category}</div>
                    </div>
                    {data.people && data.people.length > 0 && (
                        <div className="pt-2 border-t">
                            <div className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Team Members</div>
                            <div className="flex flex-wrap gap-1">
                                {data.people.map((p: any, i: number) => (
                                    <Badge
                                        key={i}
                                        variant="secondary"
                                        className="text-[10px] px-1 h-4"
                                        style={{ borderLeft: `3px solid ${PROFICIENCY_COLORS[p.proficiency as Proficiency]}` }}
                                    >
                                        {p.name}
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

export default memo(SkillNode);
