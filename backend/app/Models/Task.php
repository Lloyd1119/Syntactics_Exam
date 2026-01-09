<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory; /* Step 2 Updated: Fix missing import */

class Task extends Model
{
    use HasFactory, \Illuminate\Database\Eloquent\SoftDeletes;

    /* Step 2 Created: Task Fillable fields */
    protected $fillable = [
        'title',
        'description',
        'user_id',
        'created_by',
        'priority',
        'status',
        'due_date',
        'completed_at',
    ];

    /* Step 2 Created: Task Casting */
    protected function casts(): array
    {
        return [
            'due_date' => 'datetime',
            'completed_at' => 'datetime',
        ];
    }

    /* Step 2 Created: Task Relationships */
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}
