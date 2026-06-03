<?php

namespace Database\Seeders;

use App\Models\Estado;
use App\Models\Pais;
use Illuminate\Database\Seeder;

class EstadoSeeder extends Seeder
{
    public function run(): void
    {
        $brasil = Pais::where('codigo', 'BR')->firstOrFail();
        $portugal = Pais::where('codigo', 'PT')->firstOrFail();

        /*
        |--------------------------------------------------------------------------
        | Estados do Brasil (ID = IBGE)
        |--------------------------------------------------------------------------
        */
        $estadosBrasil = [
            ['id' => 11, 'uf' => 'RO', 'nome' => 'Rondônia'],
            ['id' => 12, 'uf' => 'AC', 'nome' => 'Acre'],
            ['id' => 13, 'uf' => 'AM', 'nome' => 'Amazonas'],
            ['id' => 14, 'uf' => 'RR', 'nome' => 'Roraima'],
            ['id' => 15, 'uf' => 'PA', 'nome' => 'Pará'],
            ['id' => 16, 'uf' => 'AP', 'nome' => 'Amapá'],
            ['id' => 17, 'uf' => 'TO', 'nome' => 'Tocantins'],
            ['id' => 21, 'uf' => 'MA', 'nome' => 'Maranhão'],
            ['id' => 22, 'uf' => 'PI', 'nome' => 'Piauí'],
            ['id' => 23, 'uf' => 'CE', 'nome' => 'Ceará'],
            ['id' => 24, 'uf' => 'RN', 'nome' => 'Rio Grande do Norte'],
            ['id' => 25, 'uf' => 'PB', 'nome' => 'Paraíba'],
            ['id' => 26, 'uf' => 'PE', 'nome' => 'Pernambuco'],
            ['id' => 27, 'uf' => 'AL', 'nome' => 'Alagoas'],
            ['id' => 28, 'uf' => 'SE', 'nome' => 'Sergipe'],
            ['id' => 29, 'uf' => 'BA', 'nome' => 'Bahia'],
            ['id' => 31, 'uf' => 'MG', 'nome' => 'Minas Gerais'],
            ['id' => 32, 'uf' => 'ES', 'nome' => 'Espírito Santo'],
            ['id' => 33, 'uf' => 'RJ', 'nome' => 'Rio de Janeiro'],
            ['id' => 35, 'uf' => 'SP', 'nome' => 'São Paulo'],
            ['id' => 41, 'uf' => 'PR', 'nome' => 'Paraná'],
            ['id' => 42, 'uf' => 'SC', 'nome' => 'Santa Catarina'],
            ['id' => 43, 'uf' => 'RS', 'nome' => 'Rio Grande do Sul'],
            ['id' => 50, 'uf' => 'MS', 'nome' => 'Mato Grosso do Sul'],
            ['id' => 51, 'uf' => 'MT', 'nome' => 'Mato Grosso'],
            ['id' => 52, 'uf' => 'GO', 'nome' => 'Goiás'],
            ['id' => 53, 'uf' => 'DF', 'nome' => 'Distrito Federal'],
        ];

        foreach ($estadosBrasil as $estado) {
            Estado::updateOrCreate(
                ['id' => $estado['id']],
                [
                    'pais_id' => $brasil->id,
                    'uf' => $estado['uf'],
                    'nome' => $estado['nome'],
                ]
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Distritos de Portugal
        |--------------------------------------------------------------------------
        */
        $distritosPortugal = [
            ['nome' => 'Aveiro', 'uf' => 'AV'],
            ['nome' => 'Beja', 'uf' => 'BJ'],
            ['nome' => 'Braga', 'uf' => 'BR'],
            ['nome' => 'Bragança', 'uf' => 'BG'],
            ['nome' => 'Castelo Branco', 'uf' => 'CB'],
            ['nome' => 'Coimbra', 'uf' => 'CO'],
            ['nome' => 'Évora', 'uf' => 'EV'],
            ['nome' => 'Faro', 'uf' => 'FA'],
            ['nome' => 'Guarda', 'uf' => 'GU'],
            ['nome' => 'Leiria', 'uf' => 'LE'],
            ['nome' => 'Lisboa', 'uf' => 'LX'],
            ['nome' => 'Portalegre', 'uf' => 'PG'],
            ['nome' => 'Porto', 'uf' => 'PT'],
            ['nome' => 'Santarém', 'uf' => 'SA'],
            ['nome' => 'Setúbal', 'uf' => 'ST'],
            ['nome' => 'Viana do Castelo', 'uf' => 'VC'],
            ['nome' => 'Vila Real', 'uf' => 'VR'],
            ['nome' => 'Viseu', 'uf' => 'VI'],
        ];

        foreach ($distritosPortugal as $estado) {
            Estado::updateOrCreate(
                [
                    'nome' => $estado['nome'],
                    'pais_id' => $portugal->id,
                ],
                [
                    'uf' => $estado['uf'],
                ]
            );
        }
    }
}
