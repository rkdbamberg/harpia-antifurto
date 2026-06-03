<?php

namespace App\Http\Controllers;

use App\Models\Role;

class RoleController extends Controller
{
    public function index()
    {
        return Role::select('id', 'nome')->orderBy('nome')->get();
    }
}
