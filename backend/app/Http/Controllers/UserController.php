<?php

namespace App\Http\Controllers;

use App\Models\User;
<<<<<<< HEAD
use Illuminate\Http\Request;
=======
use App\Models\UserProfile;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
>>>>>>> 1fcca3f192b70d035ba19880770222135d787334

class UserController extends Controller{

    public function index(Request $request)
    {
        if (auth()->user()->role_id !== 1) {
            abort(403);
        }

<<<<<<< HEAD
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
=======
        $query = User::with('role')->with('status')->limit(100);

        // 🔍 filtros
        if ($request->filled('name')) {
            $query->where('name', 'like', '%' . $request->name . '%');
        }

        if ($request->filled('email')) {
            $query->where('email', 'like', '%' . $request->email . '%');
        }

        $users = $query->paginate(
            $request->get('per_page', 10)
        );

        return $users;
    }

    public function show($id)
    {
        if (auth()->user()->role_id !== 1) {
            abort(403);
        }

        $user = User::with('role', 'status', 'profile')->findOrFail($id);
        return $user;
    }

    public function store(Request $request)
    {
        if (auth()->user()->role_id !== 1) {
            abort(403);
        }

        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8',
            'role_id' => 'required|exists:roles,id',

            'cpf_cnpj' => 'nullable|string',
            'telefone' => 'nullable|string',
            'cep' => 'nullable|string',
            'logradouro' => 'nullable|string',
            'numero' => 'nullable|string',
            'bairro' => 'nullable|string',

            'nascimento' => 'nullable|date',

            'cidade_id' => 'nullable|integer',
            'estado_id' => 'nullable|integer|exists:estados,id',
            'pais_id'   => 'nullable|integer|exists:paises,id',

        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role_id' => $request->role_id,
            'status_id' => 2, // ativo
        ]);

        $paisId   = $request->pais_id ? (int) $request->pais_id : null;
        $estadoId = $request->estado_id ? (int) $request->estado_id : null;
        $cidadeId = $request->cidade_id ? (int) $request->cidade_id : null;

        UserProfile::create([
            'user_id' => $user->id,
            'cpf_cnpj' => $request->cpf_cnpj,
            'telefone' => $request->telefone,
            'cep' => $request->cep,
            'logradouro' => $request->logradouro,
            'numero' => $request->numero,
            'bairro' => $request->bairro,
            'nascimento' => $request->nascimento,
            'cidade_id' => $cidadeId,
            'estado_id' => $estadoId,
            'pais_id' => $paisId,
        ]);

        return $user->load('profile');
    }

    public function update(Request $request, $id)
    {
        if (auth()->user()->role_id !== 1) {
            abort(403);
        }

        $user = User::findOrFail($id);

        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,' . $id,
            'password' => 'nullable|string|min:8',
            'role_id' => 'required|exists:roles,id',
            'cpf_cnpj' => 'nullable|string',
            'telefone' => 'nullable|string',
            'cep' => 'nullable|string',
            'logradouro' => 'nullable|string',
            'numero' => 'nullable|string',
            'bairro' => 'nullable|string',
            'nascimento' => 'nullable|date',
            'cidade_id' => 'nullable|integer',
            'estado_id' => 'nullable|integer|exists:estados,id',
            'pais_id' => 'nullable|integer|exists:paises,id'
        ]);

        $user->update([
            'name' => $request->name,
            'email' => $request->email,
            'role_id' => $request->role_id,
        ]);

        if ($request->filled('password')) {
            $user->update(['password' => Hash::make($request->password)]);
        }

        $profile = $user->profile ?? new UserProfile(['user_id' => $user->id]);
        $profile->fill([
            'cpf_cnpj' => $request->cpf_cnpj,
            'telefone' => $request->telefone,
            'cep' => $request->cep,
            'logradouro' => $request->logradouro,
            'numero' => $request->numero,
            'bairro' => $request->bairro,
            'nascimento' => $request->nascimento,
            'cidade_id' => $request->cidade_id,
            'estado_id' => $request->estado_id,
            'pais_id' => $request->pais_id,
        ]);
        $profile->save();

        return $user->load('profile');
>>>>>>> 1fcca3f192b70d035ba19880770222135d787334
    }

}     