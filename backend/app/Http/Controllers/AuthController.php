<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class AuthController extends Controller
{

    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required'
        ], [
            'email.required' => 'O campo e-mail é obrigatório.',
            'email.email' => 'Informe um e-mail válido.',
            'password.required' => 'O campo senha é obrigatório.'
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'statusCode' => 401,
                'message' => 'invalid'
            ], 401);
        }

        // status: 1 = novo
        if ($user->status_id == 1) {
            return response()->json([
                'statusCode' => 401,
                'message' => 'new'
            ], 401);
        }

        // status: 3 = bloqueado
        if ($user->status_id == 3) {
            return response()->json([
                'statusCode' => 401,
                'message' => 'blocked'
            ], 401);
        }

        // status: 4 = excluído
        if ($user->status_id == 4) {
            return response()->json([
                'statusCode' => 401,
                'message' => 'deleted'
            ], 401);
        }

        // ✅ usuário válido
        $token = $user->createToken('auth')->plainTextToken;

        return response()->json([
            'statusCode' => 200,
            'message' => 'success',
            'user' => $user,
            'token' => $token
        ]);
    }

    /**
     * Dados do usuário autenticado
     */
    public function me(Request $request)
    {
        return response()->json($request->user());
    }

    /**
     * Logout
     */
    public function logout(Request $request)
    {
        $request->user()->tokens()->delete();

        return response()->json([
            'statusCode' => 200,
            'message' => 'logout'
        ]);
    }

    public function register(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:6|confirmed',
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role_id' => 3,      // padrão: Usuário
            'status_id' => 1, // padrão: Novo
        ]);

        if($user)
            return response()->json(['message' => 'Usuário registrado com sucesso! Aguarde a liberação do seu cadastro.', 'erro'=>false], 201);
        // Opcional: login automático após registro
        //auth()->login($user);
        return response()->json(['message' => 'Não foi possível cadastra Usuário. Tente mais tarde!', 'erro'=>true], 201);
    }
}
