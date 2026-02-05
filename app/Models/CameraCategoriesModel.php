<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CameraCategoriesModel extends Model
{
    use HasFactory;
    protected $table = 'camera_categories';
    protected $guarded = array();
}
