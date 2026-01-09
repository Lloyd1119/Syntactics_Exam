/* Step 4 Created: Task List Page */
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/Components/ui/card';
import { Badge } from '@/Components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/Components/ui/select';
import { Plus, Search, Filter, MoreVertical, Edit, Trash } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/Components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/Components/ui/dropdown-menu';
import TaskForm from '@/Components/TaskForm';
import { useState } from 'react';

export default function Index({ auth, tasks, filters, users }) {
    const [open, setOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const { data, setData, get, delete: destroy } = useForm({
        search: filters.search || '',
        status: filters.status || '',
        priority: filters.priority || '',
        sort: filters.sort || 'created_at',
        order: filters.order || 'desc',
    });

    const handleFilter = () => {
        get(route('tasks.index'), {
            preserveState: true,
        });
    };

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this task?')) {
            destroy(route('tasks.destroy', id), {
                preserveScroll: true,
            });
        }
    };

    const handleEdit = (task) => {
        setEditingTask(task);
        setOpen(true);
    };

    const getStatusVariant = (status) => {
        switch (status) {
            case 'Todo': return 'outline';
            case 'InProgress': return 'warning';
            case 'Done': return 'success';
            default: return 'secondary';
        }
    };

    const getPriorityVariant = (priority) => {
        switch (priority) {
            case 'Low': return 'secondary';
            case 'Medium': return 'warning';
            case 'High': return 'destructive';
            default: return 'outline';
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Tasks</h2>}
        >
            <Head title="Tasks" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex gap-4 items-center">
                            <div className="relative">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Search tasks..."
                                    className="pl-8 w-[300px]"
                                    value={data.search}
                                    onChange={e => setData('search', e.target.value)}
                                    onKeyUp={e => e.key === 'Enter' && handleFilter()}
                                />
                            </div>
                            <Select value={data.status} onValueChange={val => setData('status', val)}>
                                <SelectTrigger className="w-[150px]">
                                    <SelectValue placeholder="Status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="null">All Status</SelectItem>
                                    <SelectItem value="Todo">Todo</SelectItem>
                                    <SelectItem value="InProgress">In Progress</SelectItem>
                                    <SelectItem value="Done">Done</SelectItem>
                                </SelectContent>
                            </Select>
                            <Select value={data.priority} onValueChange={val => setData('priority', val)}>
                                <SelectTrigger className="w-[150px]">
                                    <SelectValue placeholder="Priority" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="null">All Priority</SelectItem>
                                    <SelectItem value="Low">Low</SelectItem>
                                    <SelectItem value="Medium">Medium</SelectItem>
                                    <SelectItem value="High">High</SelectItem>
                                </SelectContent>
                            </Select>
                            <Button variant="ghost" onClick={handleFilter}>
                                <Filter className="h-4 w-4 mr-2" /> Filter
                            </Button>
                        </div>
                        <Dialog open={open} onOpenChange={(val) => {
                            setOpen(val);
                            if (!val) setEditingTask(null);
                        }}>
                            <DialogTrigger asChild>
                                <Button>
                                    <Plus className="h-4 w-4 mr-2" /> New Task
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>{editingTask ? 'Edit Task' : 'Create New Task'}</DialogTitle>
                                </DialogHeader>
                                <TaskForm
                                    task={editingTask}
                                    users={users}
                                    onSuccess={() => {
                                        setOpen(false);
                                        setEditingTask(null);
                                    }}
                                />
                            </DialogContent>
                        </Dialog>
                    </div>

                    <div className="grid gap-4">
                        {tasks.data.map((task) => (
                            <Card key={task.id} className="hover:shadow-md transition-shadow">
                                <CardHeader className="flex flex-row items-start justify-between pb-2">
                                    <div className="space-y-1">
                                        <CardTitle className="text-lg font-bold">{task.title}</CardTitle>
                                        <div className="flex gap-2">
                                            <Badge variant={getStatusVariant(task.status)}>{task.status}</Badge>
                                            <Badge variant={getPriorityVariant(task.priority)}>{task.priority}</Badge>
                                        </div>
                                    </div>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon">
                                                <MoreVertical className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem onClick={() => handleEdit(task)}>
                                                <Edit className="h-4 w-4 mr-2" /> Edit
                                            </DropdownMenuItem>
                                            <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(task.id)}>
                                                <Trash className="h-4 w-4 mr-2" /> Delete
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-gray-600 line-clamp-2">{task.description}</p>
                                    <div className="mt-4 flex justify-between items-center text-xs text-muted-foreground">
                                        <span>Assigned to: {task.user?.first_name} {task.user?.last_name}</span>
                                        <span>Due: {task.due_date ? new Date(task.due_date).toLocaleDateString() : 'No due date'}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Pagination Placeholder */}
                    <div className="mt-8 flex justify-center">
                        {/* Simple pagination would go here */}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
