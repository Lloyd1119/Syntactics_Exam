<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory; // Added this use statement for HasFactory

class Role extends Model
{
    use HasFactory, \Illuminate\Database\Eloquent\SoftDeletes;

    const CREATED_AT = 'createdAt'; /* Step 2 Created: Custom timestamp naming */
    const UPDATED_AT = 'updatedAt';

    protected $fillable = [
        'role_name',
        'role_description',
    ];

    public function users()
    {
        return $this->belongsToMany(User::class, 'user_roles', 'role_id', 'user_id')
                    ->withTimestamps('createdAt', 'updatedAt');
    }
}
