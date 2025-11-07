<?php

namespace App\Http\Controllers;

use App\Models\Person;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PersonController extends Controller
{
    public function index(Request $request)
    {
        $items = Person::all();
        // $items = DB::table('people')->get();
        return view('person.index', ['items' => $items]);
    }
}
