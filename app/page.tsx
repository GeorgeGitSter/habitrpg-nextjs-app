"use client";

import { AppLayout } from "@/components/layout/AppLayout";
import { TaskColumn } from "@/components/dashboard/TaskColumn";
import { AvatarDisplay } from "@/components/avatar/AvatarDisplay";
import { useStore } from "@/store/useStore";
import { useEffect, useState } from "react";
import { Task } from "@/types";

export default function Home() {
  const { tasks } = useStore();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch for persisted store
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const habits = tasks.filter((t: Task) => t.type === 'HABIT');
  const dailies = tasks.filter((t: Task) => t.type === 'DAILY');
  const todos = tasks.filter((t: Task) => t.type === 'TODO');

  return (
    <AppLayout>
      <div className="mb-8">
        <AvatarDisplay />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <TaskColumn title="Habits" type="HABIT" tasks={habits} />
        <TaskColumn title="Dailies" type="DAILY" tasks={dailies} />
        <TaskColumn title="To-Dos" type="TODO" tasks={todos} />
      </div>
    </AppLayout>
  );
}
