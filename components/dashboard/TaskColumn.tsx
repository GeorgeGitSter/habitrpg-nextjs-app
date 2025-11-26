import { Task, TaskType } from '@/types';
import { TaskCard } from './TaskCard';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '@/store/useStore';

interface TaskColumnProps {
    title: string;
    type: TaskType;
    tasks: Task[];
}

export function TaskColumn({ title, type, tasks }: TaskColumnProps) {
    const { addTask } = useStore();
    const [isAdding, setIsAdding] = useState(false);
    const [newTaskTitle, setNewTaskTitle] = useState('');

    const handleAdd = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;

        addTask({
            title: newTaskTitle,
            type,
        });
        setNewTaskTitle('');
        setIsAdding(false);
    };

    return (
        <div className="flex flex-col gap-4 min-w-[300px] flex-1">
            <div className="flex items-center justify-between rounded-lg bg-slate-800/50 p-3 backdrop-blur-sm">
                <h2 className="font-bold text-lg">{title}</h2>
                <button
                    onClick={() => setIsAdding(!isAdding)}
                    className="rounded p-1 hover:bg-white/10"
                >
                    <Plus className="h-5 w-5" />
                </button>
            </div>

            <div className="flex flex-col gap-3">
                {isAdding && (
                    <form onSubmit={handleAdd} className="p-3 bg-card rounded-lg border border-slate-700">
                        <input
                            autoFocus
                            type="text"
                            placeholder={`Add a ${title.toLowerCase()}...`}
                            className="w-full bg-transparent outline-none text-sm"
                            value={newTaskTitle}
                            onChange={(e) => setNewTaskTitle(e.target.value)}
                            onBlur={() => !newTaskTitle && setIsAdding(false)}
                        />
                    </form>
                )}

                {tasks.map((task) => (
                    <TaskCard key={task.id} task={task} />
                ))}

                {tasks.length === 0 && !isAdding && (
                    <div className="text-center py-8 text-muted-foreground text-sm border-2 border-dashed border-slate-800 rounded-lg">
                        No {title.toLowerCase()} yet
                    </div>
                )}
            </div>
        </div>
    );
}
