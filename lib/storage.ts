import { GraphData } from '@/types/graph';
import { seedData } from './seedData';

const STORAGE_KEY = 'team-skill-graph';

export const getStoredData = (): GraphData => {
    if (typeof window === 'undefined') return seedData;

    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
        saveData(seedData);
        return seedData;
    }

    try {
        return JSON.parse(stored);
    } catch (e) {
        console.error('Failed to parse stored data', e);
        return seedData;
    }
};

export const saveData = (data: GraphData) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};
