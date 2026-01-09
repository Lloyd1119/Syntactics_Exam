/* Step 4 Created: Admin Roles Page */
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/Components/ui/card';
import { Plus, Edit, Trash } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/Components/ui/dialog';
import { useState } from 'react';

export default function RolesIndex({ auth, roles }) {
    const [open, setOpen] = useState(false);
    const [editingRole, setEditingRole] = useState(null);
    const { data, setData, post, put, delete: destroy, processing, reset, errors } = useForm({
        role_name: '',
        role_description: '',
    });

    const submit = (e) => {
        e.preventDefault();
        if (editingRole) {
            put(route('roles.update', editingRole.id), {
                onSuccess: () => {
                    setOpen(false);
                    setEditingRole(null);
                    reset();
                }
            });
        } else {
            post(route('roles.store'), {
                onSuccess: () => {
                    setOpen(false);
                    reset();
                }
            });
        }
    };

    const handleEdit = (role) => {
        setEditingRole(role);
        setData({
            role_name: role.role_name,
            role_description: role.role_description || '',
        });
        setOpen(true);
    };

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this role?')) {
            destroy(route('roles.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Role Management</h2>}
        >
            <Head title="Roles" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>All Roles</CardTitle>
                            <Dialog open={open} onOpenChange={(val) => {
                                setOpen(val);
                                if (!val) {
                                    setEditingRole(null);
                                    reset();
                                }
                            }}>
                                <DialogTrigger asChild>
                                    <Button size="sm">
                                        <Plus className="h-4 w-4 mr-2" /> Add Role
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>{editingRole ? 'Edit Role' : 'Create New Role'}</DialogTitle>
                                    </DialogHeader>
                                    <form onSubmit={submit} className="space-y-4">
                                        <div>
                                            <Label htmlFor="role_name">Role Name</Label>
                                            <Input
                                                id="role_name"
                                                value={data.role_name}
                                                onChange={e => setData('role_name', e.target.value)}
                                                required
                                            />
                                            {errors.role_name && <p className="text-red-500 text-xs mt-1">{errors.role_name}</p>}
                                        </div>
                                        <div>
                                            <Label htmlFor="role_description">Description</Label>
                                            <textarea
                                                id="role_description"
                                                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                                value={data.role_description}
                                                onChange={e => setData('role_description', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex justify-end pt-4">
                                            <Button type="submit" disabled={processing}>
                                                {editingRole ? 'Update Role' : 'Create Role'}
                                            </Button>
                                        </div>
                                    </form>
                                </DialogContent>
                            </Dialog>
                        </CardHeader>
                        <CardContent>
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3">Role Name</th>
                                        <th className="px-6 py-3">Description</th>
                                        <th className="px-6 py-3 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {roles.map(role => (
                                        <tr key={role.id} className="bg-white border-b hover:bg-gray-50">
                                            <td className="px-6 py-4 font-medium">{role.role_name}</td>
                                            <td className="px-6 py-4">{role.role_description}</td>
                                            <td className="px-6 py-4 text-right space-x-2">
                                                <Button variant="ghost" size="icon" onClick={() => handleEdit(role)}>
                                                    <Edit className="h-4 w-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete(role.id)}>
                                                    <Trash className="h-4 w-4" />
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
