import { useStore } from '@/store/useStore';
import { Item } from '@/types';
import { Shield, Sword, FlaskConical } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Inventory() {
    const { user, equipItem } = useStore();

    const handleEquip = (item: Item) => {
        if (item.type === 'WEAPON') {
            equipItem(item.id, 'weapon');
        } else if (item.type === 'ARMOR') {
            equipItem(item.id, 'armor');
        }
    };

    const weapons = user.inventory.filter((i) => i.type === 'WEAPON');
    const armor = user.inventory.filter((i) => i.type === 'ARMOR');
    const potions = user.inventory.filter((i) => i.type === 'POTION');

    const renderItem = (item: Item) => {
        const isEquipped = user.equipped.weapon === item.id || user.equipped.armor === item.id;

        return (
            <div
                key={item.id}
                className={cn(
                    "flex items-center justify-between rounded-lg border p-3 transition-all",
                    isEquipped
                        ? "border-primary bg-primary/10"
                        : "border-slate-700 bg-card hover:border-slate-500"
                )}
            >
                <div className="flex items-center gap-3">
                    <div className={cn(
                        "rounded-md p-2",
                        item.type === 'WEAPON' && "bg-red-500/20 text-red-400",
                        item.type === 'ARMOR' && "bg-green-500/20 text-green-400",
                        item.type === 'POTION' && "bg-blue-500/20 text-blue-400",
                    )}>
                        {item.type === 'WEAPON' && <Sword className="h-5 w-5" />}
                        {item.type === 'ARMOR' && <Shield className="h-5 w-5" />}
                        {item.type === 'POTION' && <FlaskConical className="h-5 w-5" />}
                    </div>
                    <div>
                        <div className="font-medium">{item.name}</div>
                        <div className="text-xs text-muted-foreground">{item.description}</div>
                    </div>
                </div>

                {item.type !== 'POTION' && (
                    <button
                        onClick={() => handleEquip(item)}
                        disabled={isEquipped}
                        className={cn(
                            "rounded px-3 py-1 text-xs font-medium transition-colors",
                            isEquipped
                                ? "bg-primary text-primary-foreground"
                                : "bg-slate-700 hover:bg-slate-600"
                        )}
                    >
                        {isEquipped ? "Equipped" : "Equip"}
                    </button>
                )}
            </div>
        );
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold">Inventory</h2>

            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-muted-foreground">Weapons</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                    {weapons.length > 0 ? weapons.map(renderItem) : <div className="text-sm text-muted-foreground">No weapons owned.</div>}
                </div>

                <h3 className="text-lg font-semibold text-muted-foreground">Armor</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                    {armor.length > 0 ? armor.map(renderItem) : <div className="text-sm text-muted-foreground">No armor owned.</div>}
                </div>

                <h3 className="text-lg font-semibold text-muted-foreground">Potions</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                    {potions.length > 0 ? potions.map(renderItem) : <div className="text-sm text-muted-foreground">No potions owned.</div>}
                </div>
            </div>
        </div>
    );
}
