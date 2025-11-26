import { Task } from '@/types';
import { useStore } from '@/store/useStore';
import { Plus, Minus, Check, Trash2, Calendar, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TaskCardProps {
    task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
    const { performHabit, toggleTask, deleteTask } = useStore();

    const isHabit = task.type === 'HABIT';
    const isDaily = task.type === 'DAILY';
    const isTodo = task.type === 'TODO';

    return (
        <div className={cn(
            "group relative flex flex-col gap-2 rounded-lg border p-3 transition-all hover:shadow-md",
            task.completed ? "bg-slate-800/50 border-slate-700 opacity-70" : "bg-card border-slate-700",
            isHabit && "border-l-4 border-l-blue-500",
            isDaily && "border-l-4 border-l-orange-500",
            isTodo && "border-l-4 border-l-purple-500"
        )}>
            <div className="flex items-start justify-between gap-3">
                {/* Left Action (Check for Daily/Todo) */}
                {!isHabit && (
                    <button
                        onClick={() => toggleTask(task.id)}
                        className={cn(
                            "mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded border transition-colors",
                            task.completed
                                ? "bg-green-500 border-green-500 text-white"
                                : "border-slate-500 hover:bg-slate-700"
                        )}
                    >
                        {task.completed && <Check className="h-4 w-4" />}
                    </button>
                )}

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <h3 className={cn(
                        "font-medium leading-tight",
                        task.completed && "line-through text-muted-foreground"
                    )}>
                        {task.title}
                    </h3>
                    {task.description && (
                        <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                            {task.description}
                        </p>
                    )}

                    {/* Metadata */}
                    <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                        {isHabit && (
                            <>
                                <span className="text-green-400">+{task.positiveCount || 0}</span>
                                <span className="text-red-400">-{task.negativeCount || 0}</span>
                            </>
                        )}
                        {isDaily && (
                            <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" /> Streak: {task.streak || 0}
                            </span>
                        )}
                        {isTodo && task.deadline && (
                            <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" /> {new Date(task.deadline).toLocaleDateString()}
                            </span>
                        )}
                    </div>
                </div>

                {/* Right Actions (Habit +/-) */}
                {isHabit && (
                    <div className="flex flex-col gap-1">
                        <button
                            onClick={() => performHabit(task.id, 'positive')}
                            className="flex h-8 w-8 items-center justify-center rounded bg-slate-700 hover:bg-green-500/20 hover:text-green-400 transition-colors"
                        >
                            <Plus className="h-4 w-4" />
                        </button>
                        <button
                            onClick={() => performHabit(task.id, 'negative')}
                            className="flex h-8 w-8 items-center justify-center rounded bg-slate-700 hover:bg-red-500/20 hover:text-red-400 transition-colors"
                        >
                            <Minus className="h-4 w-4" />
                        </button>
                    </div>
                )}

                {/* Delete Action (Hover only) */}
                <button
                    onClick={() => deleteTask(task.id)}
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1 text-slate-500 hover:text-red-400 transition-opacity"
                >
                    <Trash2 className="h-4 w-4" />
                </button>
            </div>
        </div>
    );
}
