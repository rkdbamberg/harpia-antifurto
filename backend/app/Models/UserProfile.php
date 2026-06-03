<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UserProfile extends Model
{
    protected $fillable = [
        'user_id',
        'nascimento',
        'cpf_cnpj',
        'telefone',
        'cep',
        'logradouro',
        'bairro',
        'numero',
        'complemento',
        'nascimento',
        'cidade_id',
        'estado_id',
        'pais_id',
        'imagem'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Relacionamentos
    public function cidade()
    {
        return $this->belongsTo(Cidade::class);
    }

    public function estado()
    {
        return $this->belongsTo(Estado::class);
    }

    public function pais()
    {
        return $this->belongsTo(Pais::class);
    }
}
