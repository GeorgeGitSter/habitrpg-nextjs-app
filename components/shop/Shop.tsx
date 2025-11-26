import { useStore } from '@/store/useStore';
import { Item } from '@/types';
import { Coins, ShoppingBag } from 'lucide-react';
import { cn } from '@/lib/utils';

const SHOP_ITEMS: Item[] = [
    {
        id: 'sword-1',
        name: 'Wooden Sword',
        description: 'A basic sword for beginners.',
        price: 50,
        type: 'WEAPON',
        statBonus: { str: 2 },
    },
    {
        id: 'armor-1',
        name: 'Leather Armor',
        description: 'Provides basic protection.',
        price: 50,
        type: 'ARMOR',
        statBonus: { end: 2 },
    },
    {
        id: 'potion-1',
        name: 'Health Potion',
        description: 'Restores 20 HP.',
        price: 20,
        type: 'POTION',
    },
    {
        id: 'sword-2',
        name: 'Iron Sword',
        description: 'A stronger sword.',
        price: 150,
        type: 'WEAPON',
        statBonus: { str: 5 },
    },
];

export function Shop() {
    const { user, buyItem, heal } = useStore();

    const handleBuy = (item: Item) => {
        if (user.stats.gold >= item.price) {
            if (item.type === 'POTION') {
                buyItem(item); // Buy it
                heal(20); // Use it immediately for now (or add to inventory logic)
                // Actually, store logic adds to inventory. We might want to consume it.
                // For simplicity, let's say potions are instant use in this version or stored.
            } else {
                buyItem(item);
            }
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3">
                <ShoppingBag className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">Item Shop</h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {SHOP_ITEMS.map((item) => {
                    const canAfford = user.stats.gold >= item.price;
                    const isOwned = user.inventory.some((i) => i.id === item.id) && item.type !== 'POTION';

                    return (
                        <div
                            key={item.id}
                            className="flex flex-col justify-between rounded-lg border border-slate-700 bg-card p-4 transition-all hover:border-primary/50"
                        >
                            <div>
                                <div className="flex items-start justify-between">
                                    <h3 className="font-bold">{item.name}</h3>
                                    <span className="flex items-center gap-1 text-sm font-medium text-yellow-400">
                                        <Coins className="h-3 w-3 fill-current" />
                                        {item.price}
                                    </span>
                                </div>
                                <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                                {item.statBonus && (
                                    <div className="mt-2 flex gap-2 text-xs">
                                        {item.statBonus.str && <span className="text-red-400">+STR {item.statBonus.str}</span>}
                                        {item.statBonus.end && <span className="text-green-400">+END {item.statBonus.end}</span>}
                                    </div>
                                )}
                            </div>

                            <button
                                onClick={() => handleBuy(item)}
                                disabled={!canAfford || isOwned}
                                className={cn(
                                    "mt-4 w-full rounded-md py-2 text-sm font-medium transition-colors",
                                    isOwned
                                        ? "bg-slate-700 text-slate-400 cursor-not-allowed"
                                        : canAfford
                                            ? "bg-primary text-primary-foreground hover:bg-primary/90"
                                            : "bg-slate-800 text-slate-500 cursor-not-allowed"
                                )}
                            >
                                {isOwned ? "Owned" : canAfford ? "Buy" : "Not enough gold"}
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
