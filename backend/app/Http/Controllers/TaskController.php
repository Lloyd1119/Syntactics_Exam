<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TaskController extends Controller
{
    /* Step 2 Created: Dashboard Summary */
    public function dashboard()
    {
        $stats = [
            'total' => \App\Models\Task::count(),
            'todo' => \App\Models\Task::where('status', 'Todo')->count(),
            'in_progress' => \App\Models\Task::where('status', 'InProgress')->count(),
            'done' => \App\Models\Task::where('status', 'Done')->count(),
        ];

        $recentTasks = \App\Models\Task::with('user')->latest()->take(5)->get();

        return inertia('Dashboard', [
            'stats' => $stats,
            'recentTasks' => $recentTasks,
            'users' => \App\Models\User::all(),
        ]);
    }

    /* Step 2 Created: Task List with Filters and Sorting */
    public function index(\Illuminate\Http\Request $request)
    {
        $query = \App\Models\Task::with(['user', 'creator']);

        // Filtering
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }
        if ($request->has('priority')) {
            $query->where('priority', $request->priority);
        }
        if ($request->has('user_id')) {
            $query->where('user_id', $request->user_id);
        }

        // Search
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%")
                  ->orWhereHas('user', function ($qu) use ($search) {
                      $qu->where('first_name', 'like', "%{$search}%")
                         ->orWhere('last_name', 'like', "%{$search}%");
                  });
            });
        }

        // Sorting
        $sortField = $request->get('sort', 'created_at');
        $sortOrder = $request->get('order', 'desc');
        
        // Priority sorting logic (Low=1, Medium=2, High=3 or similar)
        if ($sortField === 'priority') {
             $query->orderByRaw("FIELD(priority, 'Low', 'Medium', 'High') " . $sortOrder);
        } else {
             $query->orderBy($sortField, $sortOrder);
        }

        $tasks = $query->paginate(15)->withQueryString();

        return inertia('Tasks/Index', [
            'tasks' => $tasks,
            'users' => \App\Models\User::all(), /* Step 2 Updated: Pass users for form/filter */
            'filters' => $request->only(['status', 'priority', 'user_id', 'search', 'sort', 'order'])
        ]);
    }

    /* Step 2 Created: Store Task */
    public function store(\Illuminate\Http\Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'user_id' => 'required|exists:users,id',
            'priority' => 'required|in:Low,Medium,High',
            'status' => 'required|in:Todo,InProgress,Done',
            'due_date' => 'nullable|date',
        ]);

        $validated['created_by'] = auth()->id();

        \App\Models\Task::create($validated);

        return back()->with('message', 'Task created successfully.');
    }

    /* Step 2 Created: Task Details */
    public function show(\App\Models\Task $task)
    {
        return inertia('Tasks/Details', [
            'task' => $task->load(['user', 'creator'])
        ]);
    }

    /* Step 2 Created: Update Task */
    public function update(\Illuminate\Http\Request $request, \App\Models\Task $task)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'user_id' => 'required|exists:users,id',
            'priority' => 'required|in:Low,Medium,High',
            'status' => 'required|in:Todo,InProgress,Done',
            'due_date' => 'nullable|date',
        ]);

        $task->update($validated);

        if ($task->status === 'Done' && !$task->completed_at) {
            $task->update(['completed_at' => now()]);
        }

        return back()->with('message', 'Task updated successfully.');
    }

    /* Step 2 Created: Update Status Only */
    public function updateStatus(\Illuminate\Http\Request $request, \App\Models\Task $task)
    {
        $validated = $request->validate([
            'status' => 'required|in:Todo,InProgress,Done',
        ]);

        $task->update(['status' => $validated['status']]);

        if ($validated['status'] === 'Done') {
            $task->update(['completed_at' => now()]);
        } else {
            $task->update(['completed_at' => null]);
        }

        return back()->with('message', 'Task status updated successfully.');
    }

    /* Step 2 Created: Delete Task (Soft Delete) */
    public function destroy(\App\Models\Task $task)
    {
        $task->delete();
        return back()->with('message', 'Task deleted successfully.');
    }
}
