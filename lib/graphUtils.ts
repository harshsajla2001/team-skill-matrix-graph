import { Node, Edge } from 'reactflow';
import { GraphData, Person, Skill, Connection, Proficiency } from '@/types/graph';

export const PROFICIENCY_COLORS: Record<Proficiency, string> = {
    learning: '#eab308', // yellow-500
    familiar: '#3b82f6', // blue-500
    expert: '#22c55e',   // green-500
};

// Function to apply a better layout
export const applyBetterLayout = (data: GraphData) => {
    const personNodes = data.people.map((person, index) => {
        const angle = (index / data.people.length) * 2 * Math.PI;
        const radius = 300;
        const centerX = 400;
        const centerY = 300;

        const personSkills = data.connections
            .filter(c => c.personId === person.id)
            .map(c => {
                const skill = data.skills.find(s => s.id === c.skillId);
                return { name: skill?.name, proficiency: c.proficiency };
            });

        return {
            id: person.id,
            type: 'person',
            data: {
                label: person.name,
                role: person.role,
                skills: personSkills
            },
            position: {
                x: centerX + radius * Math.cos(angle),
                y: centerY + radius * Math.sin(angle)
            },
        };
    });

    const skillNodes = data.skills.map((skill, index) => {
        const cols = 4;
        const spacingX = 150;
        const spacingY = 150;
        const offsetX = 200;
        const offsetY = 700;

        const skillPeople = data.connections
            .filter(c => c.skillId === skill.id)
            .map(c => {
                const person = data.people.find(p => p.id === c.personId);
                return { name: person?.name, proficiency: c.proficiency };
            });

        return {
            id: skill.id,
            type: 'skill',
            data: {
                label: skill.name,
                category: skill.category,
                people: skillPeople
            },
            position: {
                x: offsetX + (index % cols) * spacingX,
                y: offsetY + Math.floor(index / cols) * spacingY
            },
        };
    });

    const edges: Edge[] = data.connections.map((conn) => ({
        id: `${conn.personId}-${conn.skillId}`,
        source: conn.personId,
        target: conn.skillId,
        label: conn.proficiency,
        style: { stroke: PROFICIENCY_COLORS[conn.proficiency], strokeWidth: 2 },
        data: { proficiency: conn.proficiency },
    }));

    return {
        nodes: [...personNodes, ...skillNodes] as Node[],
        edges: edges as Edge[]
    };
};

// Simple circular layout helper if needed later
export const applyLayout = (nodes: Node[]) => {
    const radius = 400;
    const centerX = 500;
    const centerY = 400;

    return nodes.map((node, index) => {
        const angle = (index / nodes.length) * 2 * Math.PI;
        return {
            ...node,
            position: {
                x: centerX + radius * Math.cos(angle),
                y: centerY + radius * Math.sin(angle),
            },
        };
    });
};
