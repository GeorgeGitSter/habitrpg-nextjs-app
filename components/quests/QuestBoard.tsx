import { useStore } from '@/store/useStore';
import { Monster } from '@/types';
import { Swords, Skull, Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const QUESTS: Monster[] = [
    {
        id: 'goblin-1',
        name: 'Pesky Goblin',
        hp: 50,
        maxHp: 50,
        damage: 5,
        xpReward: 20,
        goldReward: 10,
        image: '/monsters/goblin.png',
    },
    {
        id: 'wolf-1',
        name: 'Dire Wolf',
        hp: 100,
        maxHp: 100,
        damage: 10,
        xpReward: 50,
        goldReward: 25,
        image: '/monsters/wolf.png',
    },
    {
        id: 'dragon-1',
        name: 'Procrastination Dragon',
        hp: 500,
        maxHp: 500,
        damage: 25,
        xpReward: 500,
        goldReward: 200,
        image: '/monsters/dragon.png',
    },
];

export function QuestBoard() {
    const { activeMonster, user, setActiveMonster } = useStore();
    const [selectedQuest, setSelectedQuest] = useState<string | null>(null);

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3">
                <Swords className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">Quest Board</h2>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Active Quest Display */}
                <div className="rounded-xl border border-orange-500/30 bg-orange-500/5 p-6">
                    <h3 className="mb-4 text-lg font-bold text-orange-400 flex items-center gap-2">
                        <Skull className="h-5 w-5" />
                        Active Boss
                    </h3>

                    {activeMonster ? (
                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <div className="h-20 w-20 rounded-lg bg-slate-800 flex items-center justify-center">
                                    <Skull className="h-10 w-10 text-slate-600" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold">{activeMonster.name}</h4>
                                    <div className="text-sm text-muted-foreground">
                                        Deals {activeMonster.damage} damage on missed dailies
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <div className="flex justify-between text-sm">
                                    <span>HP</span>
                                    <span>{activeMonster.hp} / {activeMonster.maxHp}</span>
                                </div>
                                <div className="h-4 w-full overflow-hidden rounded-full bg-slate-800">
                                    <div
                                        className="h-full bg-red-500 transition-all"
                                        style={{ width: `${(activeMonster.hp / activeMonster.maxHp) * 100}%` }}
                                    />
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="py-8 text-center text-muted-foreground">
                            No active quest. Select one from the board!
                        </div>
                    )}
                </div>

                {/* Quest List */}
                <div className="space-y-4">
                    <h3 className="text-lg font-bold">Available Quests</h3>
                    <div className="grid gap-4">
                        {QUESTS.map((quest) => (
                            <div
                                key={quest.id}
                                className="flex items-center justify-between rounded-lg border border-slate-700 bg-card p-4 transition-all hover:border-primary/50"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-12 rounded bg-slate-800 flex items-center justify-center">
                                        <Skull className="h-6 w-6 text-slate-600" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold">{quest.name}</h4>
                                        <div className="flex gap-3 text-xs text-muted-foreground">
                                            <span className="flex items-center gap-1 text-yellow-400">
                                                <Trophy className="h-3 w-3" /> {quest.goldReward} Gold
                                            </span>
                                            <span className="text-blue-400">{quest.xpReward} XP</span>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    className="rounded bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                                    onClick={() => {
                                        setActiveMonster(quest);
                                    }}
                                >
                                    Start
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
