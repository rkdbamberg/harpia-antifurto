<?php

namespace App\Http\Controllers;

use App\Models\User;

class UserController extends Controller{

    public function index()
    {
        if (auth()->user()->role_id !== 1) {
            abort(403);
        }

        return User::with('role')->with('status')->paginate();
    }
    

}     