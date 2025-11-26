"use client";

import { AppLayout } from "@/components/layout/AppLayout";
import { AvatarDisplay } from "@/components/avatar/AvatarDisplay";
import { Inventory } from "@/components/inventory/Inventory";
import { useEffect, useState } from "react";

export default function ProfilePage() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <AppLayout>
            <div className="space-y-8">
                <AvatarDisplay />
                <Inventory />
            </div>
        </AppLayout>
    );
}
