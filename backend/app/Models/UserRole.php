<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory; /* Step 2 Updated: Fix missing import */

class UserRole extends Model
{
    use HasFactory, \Illuminate\Database\Eloquent\SoftDeletes;

    const CREATED_AT = 'createdAt'; /* Step 2 Created: Custom timestamp naming */
    const UPDATED_AT = 'updatedAt';

    protected $table = 'user_roles';

    protected $fillable = [
        'user_id',
        'role_id',
    ];
}
