<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class IctServicesModel extends Model
{
    use HasFactory;
    protected $table = 'ict_services';
    protected $guarded = array();
}
