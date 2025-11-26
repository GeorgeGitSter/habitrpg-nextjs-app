export type TaskType = 'HABIT' | 'DAILY' | 'TODO';

export interface Task {
    id: string;
    title: string;
    description?: string;
    type: TaskType;
    completed: boolean;
    createdAt: number;

    // Habit specific
    positiveCount?: number;
    negativeCount?: number;

    // Daily specific
    streak?: number;
    lastCompletedDate?: string; // ISO Date string YYYY-MM-DD

    // Todo specific
    deadline?: number;
}

export interface Stats {
    hp: number;
    maxHp: number;
    xp: number;
    maxXp: number;
    level: number;
    gold: number;

    // Attributes
    str: number; // Strength - Damage
    end: number; // Endurance - Defense
    int: number; // Intelligence - XP Gain
    luck: number; // Luck - Drop rate
}

export interface Item {
    id: string;
    name: string;
    description: string;
    price: number;
    type: 'WEAPON' | 'ARMOR' | 'POTION';
    statBonus?: {
        str?: number;
        end?: number;
        int?: number;
        luck?: number;
    };
    image?: string;
}

export interface User {
    name: string;
    avatar: string; // URL or identifier
    stats: Stats;
    inventory: Item[];
    equipped: {
        weapon?: string; // Item ID
        armor?: string; // Item ID
    };
}

export interface Monster {
    id: string;
    name: string;
    hp: number;
    maxHp: number;
    damage: number;
    xpReward: number;
    goldReward: number;
    image?: string;
}
