<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Person extends Model
{
    use HasFactory;

    // public function Board()
    // {
    //     return $this->hasOne('App\Models\Board');
    // }
    public function Boards()
    {
        return $this->hasMany('App\Models\Board');
    }
    
    public function getData()
    {
        return $this->id . ": " .  $this->name . "(" . $this->age . ")";
    }
}