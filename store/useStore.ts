import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Task, Item, Monster, Stats } from '@/types';
import { v4 as uuidv4 } from 'uuid';

interface GameState {
    user: User;
    tasks: Task[];
    activeMonster: Monster | null;

    addTask: (task: Omit<Task, 'id' | 'createdAt' | 'completed'>) => void;
    toggleTask: (taskId: string) => void;
    deleteTask: (taskId: string) => void;
    performHabit: (taskId: string, type: 'positive' | 'negative') => void;

    updateStats: (stats: Partial<Stats>) => void;
    addGold: (amount: number) => void;
    addXp: (amount: number) => void;
    takeDamage: (amount: number) => void;
    heal: (amount: number) => void;

    buyItem: (item: Item) => void;
    equipItem: (itemId: string, type: 'weapon' | 'armor') => void;
    setActiveMonster: (monster: Monster | null) => void;
}

const INITIAL_STATS: Stats = {
    hp: 50,
    maxHp: 50,
    xp: 0,
    maxXp: 100,
    level: 1,
    gold: 0,
    str: 1,
    end: 1,
    int: 1,
    luck: 1,
};

const INITIAL_USER: User = {
    name: 'Hero',
    avatar: '/avatars/default.png',
    stats: INITIAL_STATS,
    inventory: [],
    equipped: {},
};

export const useStore = create<GameState>()(
    persist(
        (set, get) => ({
            user: INITIAL_USER,
            tasks: [],
            activeMonster: null,

            addTask: (taskData) =>
                set((state) => ({
                    tasks: [
                        ...state.tasks,
                        {
                            ...taskData,
                            id: uuidv4(),
                            createdAt: Date.now(),
                            completed: false,
                            positiveCount: 0,
                            negativeCount: 0,
                            streak: 0,
                        },
                    ],
                })),

            toggleTask: (taskId) => {
                const state = get();
                const task = state.tasks.find((t) => t.id === taskId);
                if (!task) return;

                if (!task.completed) {
                    const xpGain = 10 * (1 + state.user.stats.int * 0.1);
                    const goldGain = 5;

                    state.addXp(xpGain);
                    state.addGold(goldGain);

                    if (state.activeMonster) {
                        const damage = state.user.stats.str * 2;
                        const newMonsterHp = Math.max(0, state.activeMonster.hp - damage);

                        if (newMonsterHp === 0) {
                            state.addXp(state.activeMonster.xpReward);
                            state.addGold(state.activeMonster.goldReward);
                            set({ activeMonster: null });
                        } else {
                            set({ activeMonster: { ...state.activeMonster, hp: newMonsterHp } });
                        }
                    }
                }

                set((state) => ({
                    tasks: state.tasks.map((t) =>
                        t.id === taskId ? { ...t, completed: !t.completed } : t
                    ),
                }));
            },

            deleteTask: (taskId) =>
                set((state) => ({
                    tasks: state.tasks.filter((t) => t.id !== taskId),
                })),

            performHabit: (taskId, type) => {
                const state = get();
                const task = state.tasks.find((t) => t.id === taskId);
                if (!task) return;

                if (type === 'positive') {
                    const xpGain = 5 * (1 + state.user.stats.int * 0.1);
                    const goldGain = 2;

                    state.addXp(xpGain);
                    state.addGold(goldGain);

                    if (state.activeMonster) {
                        const damage = state.user.stats.str;
                        const newMonsterHp = Math.max(0, state.activeMonster.hp - damage);

                        if (newMonsterHp === 0) {
                            state.addXp(state.activeMonster.xpReward);
                            state.addGold(state.activeMonster.goldReward);
                            set({ activeMonster: null });
                        } else {
                            set({ activeMonster: { ...state.activeMonster, hp: newMonsterHp } });
                        }
                    }

                    set((state) => ({
                        tasks: state.tasks.map((t) =>
                            t.id === taskId
                                ? { ...t, positiveCount: (t.positiveCount || 0) + 1 }
                                : t
                        ),
                    }));
                } else {
                    const damage = Math.max(1, 5 - state.user.stats.end * 0.5);
                    state.takeDamage(damage);

                    set((state) => ({
                        tasks: state.tasks.map((t) =>
                            t.id === taskId
                                ? { ...t, negativeCount: (t.negativeCount || 0) + 1 }
                                : t
                        ),
                    }));
                }
            },

            updateStats: (newStats) =>
                set((state) => ({
                    user: { ...state.user, stats: { ...state.user.stats, ...newStats } },
                })),

            addGold: (amount) =>
                set((state) => ({
                    user: {
                        ...state.user,
                        stats: { ...state.user.stats, gold: state.user.stats.gold + amount },
                    },
                })),

            addXp: (amount) => {
                const state = get();
                let newXp = state.user.stats.xp + amount;
                let newLevel = state.user.stats.level;
                let newMaxXp = state.user.stats.maxXp;
                let newMaxHp = state.user.stats.maxHp;
                let currentHp = state.user.stats.hp;

                if (newXp >= newMaxXp) {
                    newXp -= newMaxXp;
                    newLevel += 1;
                    newMaxXp = Math.floor(newMaxXp * 1.5);
                    newMaxHp += 10;
                    currentHp = newMaxHp;
                }

                set((state) => ({
                    user: {
                        ...state.user,
                        stats: {
                            ...state.user.stats,
                            xp: newXp,
                            maxXp: newMaxXp,
                            level: newLevel,
                            maxHp: newMaxHp,
                            hp: currentHp,
                        },
                    },
                }));
            },

            takeDamage: (amount) => {
                const state = get();
                const newHp = Math.max(0, state.user.stats.hp - amount);

                set((state) => ({
                    user: { ...state.user, stats: { ...state.user.stats, hp: newHp } },
                }));
            },

            heal: (amount) => {
                const state = get();
                const newHp = Math.min(state.user.stats.maxHp, state.user.stats.hp + amount);

                set((state) => ({
                    user: { ...state.user, stats: { ...state.user.stats, hp: newHp } },
                }));
            },

            buyItem: (item) => {
                const state = get();
                if (state.user.stats.gold >= item.price) {
                    set((state) => ({
                        user: {
                            ...state.user,
                            inventory: [...state.user.inventory, item],
                            stats: {
                                ...state.user.stats,
                                gold: state.user.stats.gold - item.price,
                            },
                        },
                    }));
                }
            },

            equipItem: (itemId, type) =>
                set((state) => ({
                    user: {
                        ...state.user,
                        equipped: { ...state.user.equipped, [type]: itemId },
                    },
                })),

            setActiveMonster: (monster) => set({ activeMonster: monster }),
        }),
        {
            name: 'habitrpg-storage',
        }
    )
);
