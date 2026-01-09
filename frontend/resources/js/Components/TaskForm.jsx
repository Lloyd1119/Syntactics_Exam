/* Step 4 Created: Task Form Component */
import { useForm } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/Components/ui/select';
import InputError from '@/Components/InputError';

export default function TaskForm({ task = null, users = [], onSuccess }) {
    const { data, setData, post, put, processing, errors } = useForm({
        title: task?.title || '',
        description: task?.description || '',
        user_id: task?.user_id || '',
        priority: task?.priority || 'Medium',
        status: task?.status || 'Todo',
        due_date: task?.due_date ? task.due_date.substring(0, 16) : '',
    });

    const submit = (e) => {
        e.preventDefault();
        if (task) {
            put(route('tasks.update', task.id), {
                onSuccess: () => onSuccess?.(),
            });
        } else {
            post(route('tasks.store'), {
                onSuccess: () => onSuccess?.(),
            });
        }
    };

    return (
        <form onSubmit={submit} className="space-y-4">
            <div>
                <Label htmlFor="title">Title</Label>
                <Input
                    id="title"
                    value={data.title}
                    onChange={e => setData('title', e.target.value)}
                    required
                />
                <InputError message={errors.title} />
            </div>

            <div>
                <Label htmlFor="description">Description</Label>
                <textarea
                    id="description"
                    className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={data.description}
                    onChange={e => setData('description', e.target.value)}
                />
                <InputError message={errors.description} />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <Label>Assignee</Label>
                    <Select value={String(data.user_id)} onValueChange={val => setData('user_id', val)}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select user" />
                        </SelectTrigger>
                        <SelectContent>
                            {users.map(user => (
                                <SelectItem key={user.id} value={String(user.id)}>
                                    {user.first_name} {user.last_name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <InputError message={errors.user_id} />
                </div>

                <div>
                    <Label>Priority</Label>
                    <Select value={data.priority} onValueChange={val => setData('priority', val)}>
                        <SelectTrigger>
                            <SelectValue placeholder="Priority" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Low">Low</SelectItem>
                            <SelectItem value="Medium">Medium</SelectItem>
                            <SelectItem value="High">High</SelectItem>
                        </SelectContent>
                    </Select>
                    <InputError message={errors.priority} />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <Label>Status</Label>
                    <Select value={data.status} onValueChange={val => setData('status', val)}>
                        <SelectTrigger>
                            <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Todo">Todo</SelectItem>
                            <SelectItem value="InProgress">In Progress</SelectItem>
                            <SelectItem value="Done">Done</SelectItem>
                        </SelectContent>
                    </Select>
                    <InputError message={errors.status} />
                </div>

                <div>
                    <Label htmlFor="due_date">Due Date</Label>
                    <Input
                        id="due_date"
                        type="datetime-local"
                        value={data.due_date}
                        onChange={e => setData('due_date', e.target.value)}
                    />
                    <InputError message={errors.due_date} />
                </div>
            </div>

            <div className="flex justify-end pt-4">
                <Button type="submit" disabled={processing}>
                    {task ? 'Update Task' : 'Create Task'}
                </Button>
            </div>
        </form>
    );
}
