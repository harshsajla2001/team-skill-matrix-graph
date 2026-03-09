import React, { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Code2 } from 'lucide-react';

const SkillNode = ({ data, selected }: NodeProps) => {
    return (
        <div className={`
      w-[120px] h-[120px] rounded-full flex flex-col items-center justify-center p-4 text-center
      border-2 shadow-md bg-white transition-all
      ${selected ? 'border-primary scale-110 shadow-lg' : 'border-green-200'}
    `}>
            <div className="bg-green-100 p-2 rounded-full text-green-600 mb-1">
                <Code2 size={24} />
            </div>
            <div className="font-bold text-xs truncate w-full">{data.label}</div>
            {data.category && <div className="text-[10px] text-muted-foreground truncate w-full">{data.category}</div>}

            <Handle type="target" position={Position.Top} className="w-2 h-2 bg-green-400" />
            <Handle type="source" position={Position.Bottom} className="w-2 h-2 bg-green-400" />
        </div>
    );
};

export default memo(SkillNode);
