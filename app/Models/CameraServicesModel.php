<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CameraServicesModel extends Model
{
    use HasFactory;
    protected $table = 'camera_services';
    protected $guarded = array();
}
