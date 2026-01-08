<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Profile;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;

class ProfileController extends Controller
{
    /**
     * Retorna o profile do usuário logado
     */
    public function show()
    {
        $user = Auth::user();

        return response()->json([
            'success' => true,
            'data' => $user->profile
        ]);
    }

    /**
     * Cria ou atualiza o profile
     */
    public function store(Request $request)
    {
        $user = Auth::user();

        $data = $request->validate([
            'nascimento'   => 'nullable|date',
            'cpf_cnpj'     => 'nullable|string|max:14',
            'telefone'     => 'nullable|string|max:11',
            'cep'          => 'nullable|string|max:7',
            'logradouro'   => 'nullable|string|max:100',
            'bairro'       => 'nullable|string|max:30',
            'numero'       => 'nullable|string|max:10',
            'complemento'  => 'nullable|string|max:30',
            'cidade_id'    => 'nullable|integer',
            'estado_id'    => 'nullable|integer',
            'pais_id'      => 'nullable|integer',
            'imagem'       => 'nullable|image|max:2048'
        ]);

        // upload da imagem
        if ($request->hasFile('imagem')) {
            $path = $request->file('imagem')->store('profiles', 'public');
            $data['imagem'] = $path;
        }

        $profile = Profile::updateOrCreate(
            ['user_id' => $user->id],
            $data
        );

        return response()->json([
            'success' => true,
            'message' => 'Perfil atualizado com sucesso',
            'data' => $profile
        ]);
    }

    public function update(Request $request)
    {
        $user = $request->user();

        $data = $request->validate([
            'name'         => 'sometimes|string|max:255',
            'imagem'       => 'nullable|image|max:2048',
            'nascimento'   => 'nullable|date',
            'cpf_cnpj'     => 'nullable|string|max:14',
            'telefone'     => 'nullable|string|max:11',
            'cep'          => 'nullable|string|max:7',
            'logradouro'   => 'nullable|string|max:100',
            'bairro'       => 'nullable|string|max:30',
            'numero'       => 'nullable|string|max:10',
            'complemento'  => 'nullable|string|max:30',
            'cidade_id'    => 'nullable|integer',
            'estado_id'    => 'nullable|integer',
            'pais_id'      => 'nullable|integer',
        ]);

        // atualiza nome do usuário
        if (isset($data['name'])) {
            $user->update(['name' => $data['name']]);
        }

        // upload da imagem
        if ($request->hasFile('imagem')) {
            $data['imagem'] = $request->file('imagem')
                ->store('profiles', 'public');
        }

        $user->profile()->updateOrCreate(
            ['user_id' => $user->id],
            $data
        );

        // retorna o /me atualizado
        return app(AuthController::class)->me($request);
    }

}
