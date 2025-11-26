"use client";

import { AppLayout } from "@/components/layout/AppLayout";
import { QuestBoard } from "@/components/quests/QuestBoard";
import { useEffect, useState } from "react";

export default function QuestsPage() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <AppLayout>
            <QuestBoard />
        </AppLayout>
    );
}
