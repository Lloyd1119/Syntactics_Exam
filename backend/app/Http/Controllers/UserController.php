<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UserController extends Controller
{
    /* Step 2 Created: User List (Paginated) */
    public function index()
    {
        $users = \App\Models\User::with('roles')->paginate(15);
        return inertia('Admin/Users/Index', [
            'users' => $users
        ]);
    }

    /* Step 2 Created: User Details */
    public function show(\App\Models\User $user)
    {
        return inertia('Admin/Users/Details', [
            'user' => $user->load('roles')
        ]);
    }

    /* Step 2 Created: Update User */
    public function update(\Illuminate\Http\Request $request, \App\Models\User $user)
    {
        $validated = $request->validate([
            'first_name' => 'required|string|max:50',
            'middle_name' => 'nullable|string|max:50',
            'last_name' => 'required|string|max:50',
            'email' => 'required|email|max:100|unique:users,email,' . $user->id,
            'username' => 'required|string|max:50|unique:users,username,' . $user->id,
        ]);

        $user->update($validated);

        return back()->with('message', 'User updated successfully.');
    }

    /* Step 2 Created: Delete User */
    public function destroy(\App\Models\User $user)
    {
        $user->delete();
        return back()->with('message', 'User deleted successfully.');
    }
}
