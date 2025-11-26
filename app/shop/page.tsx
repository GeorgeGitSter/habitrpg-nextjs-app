"use client";

import { AppLayout } from "@/components/layout/AppLayout";
import { Shop } from "@/components/shop/Shop";
import { useStore } from "@/store/useStore";
import { useEffect, useState } from "react";

export default function ShopPage() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <AppLayout>
            <Shop />
        </AppLayout>
    );
}
