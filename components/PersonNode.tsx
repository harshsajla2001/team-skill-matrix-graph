import React, { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { User } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const PersonNode = ({ data, selected }: NodeProps) => {
    return (
        <Card className={`w-[180px] border-2 ${selected ? 'border-primary' : 'border-blue-200'} shadow-md`}>
            <CardContent className="p-4 flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-full text-blue-600">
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
    );
};

export default memo(PersonNode);
