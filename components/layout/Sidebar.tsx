import {
    LayoutDashboard,
    CheckSquare,
    Calendar,
    Swords,
    ShoppingBag,
    User,
    Settings
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
    className?: string;
}

const NAV_ITEMS = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/', active: true },
    { icon: CheckSquare, label: 'Tasks', href: '/' },
    { icon: Swords, label: 'Quest Board', href: '/quests' },
    { icon: ShoppingBag, label: 'Shop', href: '/shop' },
    { icon: User, label: 'Profile', href: '/profile' },
    { icon: Settings, label: 'Settings', href: '#' },
];

export function Sidebar({ className }: SidebarProps) {
    return (
        <aside className={cn("flex h-full w-64 flex-col border-r border-white/10 bg-background", className)}>
            <div className="flex h-16 items-center px-6 border-b border-white/10">
                <h1 className="text-xl font-bold tracking-tight text-primary">Habit RPG</h1>
            </div>
            <nav className="flex-1 space-y-1 p-4">
                {NAV_ITEMS.map((item) => (
                    <a
                        key={item.label}
                        href={item.href}
                        className={cn(
                            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                            item.href === '/quests' ? "text-muted-foreground hover:bg-white/5 hover:text-foreground" : // Logic for active state needs to be dynamic, simplified for now
                                "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                        )}
                    >
                        <item.icon className="h-5 w-5" />
                        {item.label}
                    </a>
                ))}
            </nav>
            <div className="p-4 border-t border-white/10">
                <div className="rounded-lg bg-slate-800/50 p-4">
                    <h4 className="text-xs font-semibold uppercase text-muted-foreground mb-2">Active Quest</h4>
                    <p className="text-sm font-medium">Defeat the procrastination dragon</p>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-700">
                        <div className="h-full bg-orange-500 w-[45%]" />
                    </div>
                </div>
            </div>
        </aside>
    );
}
