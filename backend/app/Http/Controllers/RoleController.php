<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RoleController extends Controller
{
    /* Step 2 Created: Role List */
    public function index()
    {
        $roles = \App\Models\Role::all();
        return inertia('Admin/Roles/Index', [
            'roles' => $roles
        ]);
    }

    /* Step 2 Created: Store Role */
    public function store(\Illuminate\Http\Request $request)
    {
        $validated = $request->validate([
            'role_name' => 'required|string|max:50|unique:roles',
            'role_description' => 'nullable|string',
        ]);

        \App\Models\Role::create($validated);

        return back()->with('message', 'Role created successfully.');
    }

    /* Step 2 Created: Update Role */
    public function update(\Illuminate\Http\Request $request, \App\Models\Role $role)
    {
        $validated = $request->validate([
            'role_name' => 'required|string|max:50|unique:roles,role_name,' . $role->id,
            'role_description' => 'nullable|string',
        ]);

        $role->update($validated);

        return back()->with('message', 'Role updated successfully.');
    }

    /* Step 2 Created: Delete Role */
    public function destroy(\App\Models\Role $role)
    {
        $role->delete();
        return back()->with('message', 'Role deleted successfully.');
    }

    /* Step 2 Created: Assign Role to User */
    public function assignRole(\Illuminate\Http\Request $request)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
            'role_id' => 'required|exists:roles,id',
        ]);

        $user = \App\Models\User::findOrFail($validated['user_id']);
        $user->roles()->syncWithoutDetaching([$validated['role_id']]);

        return back()->with('message', 'Role assigned successfully.');
    }

    /* Step 2 Created: Remove Role from User */
    public function removeRole(\Illuminate\Http\Request $request, $roleId)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
        ]);

        $user = \App\Models\User::findOrFail($validated['user_id']);
        $user->roles()->detach($roleId);

        return back()->with('message', 'Role removed successfully.');
    }
}
