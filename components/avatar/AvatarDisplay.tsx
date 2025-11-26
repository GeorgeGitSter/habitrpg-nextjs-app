import { useStore } from '@/store/useStore';
import { Shield, Sword, Brain, Clover } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AvatarDisplay() {
    const { user } = useStore();
    const { str, end, int, luck } = user.stats;

    return (
        <div className="flex flex-col items-center gap-6 rounded-xl bg-slate-800/50 p-6 backdrop-blur-sm border border-white/10">
            {/* Avatar Image */}
            <div className="relative group">
                <div className="h-32 w-32 overflow-hidden rounded-full border-4 border-slate-700 bg-slate-900 shadow-xl transition-transform group-hover:scale-105">
                    {/* Placeholder for Avatar */}
                    <div className="flex h-full w-full items-center justify-center text-4xl font-bold text-slate-600">
                        {user.name.charAt(0)}
                    </div>
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-bold text-white shadow-lg">
                    LVL {user.stats.level}
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid w-full grid-cols-2 gap-4">
                <div className="flex items-center gap-3 rounded-lg bg-slate-900/50 p-3 border border-white/5">
                    <div className="rounded-md bg-red-500/20 p-2 text-red-400">
                        <Sword className="h-5 w-5" />
                    </div>
                    <div>
                        <div className="text-xs text-muted-foreground">STR</div>
                        <div className="font-bold">{str}</div>
                    </div>
                </div>

                <div className="flex items-center gap-3 rounded-lg bg-slate-900/50 p-3 border border-white/5">
                    <div className="rounded-md bg-green-500/20 p-2 text-green-400">
                        <Shield className="h-5 w-5" />
                    </div>
                    <div>
                        <div className="text-xs text-muted-foreground">END</div>
                        <div className="font-bold">{end}</div>
                    </div>
                </div>

                <div className="flex items-center gap-3 rounded-lg bg-slate-900/50 p-3 border border-white/5">
                    <div className="rounded-md bg-blue-500/20 p-2 text-blue-400">
                        <Brain className="h-5 w-5" />
                    </div>
                    <div>
                        <div className="text-xs text-muted-foreground">INT</div>
                        <div className="font-bold">{int}</div>
                    </div>
                </div>

                <div className="flex items-center gap-3 rounded-lg bg-slate-900/50 p-3 border border-white/5">
                    <div className="rounded-md bg-yellow-500/20 p-2 text-yellow-400">
                        <Clover className="h-5 w-5" />
                    </div>
                    <div>
                        <div className="text-xs text-muted-foreground">LUCK</div>
                        <div className="font-bold">{luck}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
