<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class UserController extends Controller{

    public function index(Request $request)
    {
        if (auth()->user()->role_id !== 1) {
            abort(403);
        }

        $perPage = $request->get('per_page', 10);
        $sortBy  = $request->get('sort_by', 'id');      // coluna para ordenar
        $sortDir = $request->get('sort_dir', 'asc');    // direção: asc ou desc
        $search  = $request->get('search', null);       // termo de busca

        $query = User::query()->with('role')->with('status');

        // Filtro por nome ou email
        if ($search) {
            $query->where(function($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
            });
        }

        // Ordenação
        if (in_array($sortBy, ['id', 'name', 'email']) && in_array($sortDir, ['asc', 'desc'])) {
            $query->orderBy($sortBy, $sortDir);
        }

        return $query->paginate($perPage);
    }
    

}     