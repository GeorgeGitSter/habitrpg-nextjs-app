import { useStore } from '@/store/useStore';
import { Heart, Star, Coins, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Header({ onMenuClick }: { onMenuClick?: () => void }) {
    const { user } = useStore();
    const { hp, maxHp, xp, maxXp, gold, level } = user.stats;

    return (
        <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
            <div className="flex h-16 items-center justify-between px-4 sm:px-6">
                <div className="flex items-center gap-4">
                    <button
                        onClick={onMenuClick}
                        className="p-2 -ml-2 rounded-md hover:bg-white/5 md:hidden"
                    >
                        <Menu className="h-6 w-6" />
                    </button>
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 overflow-hidden rounded-full bg-slate-700 border-2 border-white/10">
                            {/* Avatar Placeholder */}
                            <div className="h-full w-full flex items-center justify-center text-xs font-bold">
                                LV.{level}
                            </div>
                        </div>
                        <span className="font-bold hidden sm:inline-block">{user.name}</span>
                    </div>
                </div>

                <div className="flex items-center gap-4 sm:gap-6 text-sm font-medium">
                    {/* HP Bar */}
                    <div className="flex flex-col gap-1 w-24 sm:w-32">
                        <div className="flex items-center justify-between text-xs text-red-400">
                            <span className="flex items-center gap-1"><Heart className="h-3 w-3 fill-current" /> HP</span>
                            <span>{hp}/{maxHp}</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                            <div
                                className="h-full bg-red-500 transition-all duration-500"
                                style={{ width: `${(hp / maxHp) * 100}%` }}
                            />
                        </div>
                    </div>

                    {/* XP Bar */}
                    <div className="flex flex-col gap-1 w-24 sm:w-32">
                        <div className="flex items-center justify-between text-xs text-blue-400">
                            <span className="flex items-center gap-1"><Star className="h-3 w-3 fill-current" /> XP</span>
                            <span>{xp}/{maxXp}</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                            <div
                                className="h-full bg-blue-500 transition-all duration-500"
                                style={{ width: `${(xp / maxXp) * 100}%` }}
                            />
                        </div>
                    </div>

                    {/* Gold */}
                    <div className="flex items-center gap-1.5 text-yellow-400 bg-yellow-400/10 px-3 py-1 rounded-full border border-yellow-400/20">
                        <Coins className="h-4 w-4 fill-current" />
                        <span>{gold}</span>
                    </div>
                </div>
            </div>
        </header>
    );
}
