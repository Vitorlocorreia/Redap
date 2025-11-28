import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card } from './ui/card';

interface FiltersProps {
  zonaFiltro: string;
  onZonaChange: (zona: string) => void;
  bairroFiltro: string;
  onBairroChange: (bairro: string) => void;
}

// Mapeamento de zonas e bairros de Recife
const zonasBairros = {
  'Zona Sul': ['Boa Viagem', 'Pina'],
  'Zona Oeste': ['Afogados', 'Cordeiro', 'Iputinga', 'Torre'],
  'Zona Norte': [
    'Casa Amarela',
    'Derby',
    'Santo Amaro',
    'Encruzilhada',
    'Piedade',
    'Madalena',
    'Cais do Porto',
    'Recife Antigo',
    'Boa Vista'
  ]
};

export const getZonaPorBairro = (bairro: string): string => {
  for (const [zona, bairros] of Object.entries(zonasBairros)) {
    if (bairros.includes(bairro)) {
      return zona;
    }
  }
  return 'Zona Sul'; // default
};

export function Filters({
  zonaFiltro,
  onZonaChange,
  bairroFiltro,
  onBairroChange
}: FiltersProps) {
  const bairrosDisponiveis =
    zonaFiltro && zonaFiltro !== 'Todas'
      ? zonasBairros[zonaFiltro as keyof typeof zonasBairros] || []
      : Object.values(zonasBairros).flat();

  React.useEffect(() => {
    if (zonaFiltro !== 'Todas' && bairroFiltro !== 'Todos') {
      const bairrosZona = zonasBairros[zonaFiltro as keyof typeof zonasBairros] || [];
      if (!bairrosZona.includes(bairroFiltro)) {
        onBairroChange('Todos');
      }
    }
  }, [zonaFiltro, bairroFiltro, onBairroChange]);

  return (
    <Card className="bg-gray-900 border-gray-800 p-4 mb-6">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Filtro de Zona */}
        <div className="flex-1">
          <label className="block text-white text-sm mb-2">Zona</label>
          <Select value={zonaFiltro} onValueChange={onZonaChange}>
            <SelectTrigger className="w-full bg-gray-800 border-gray-700 text-white">
              <SelectValue placeholder="Selecione a zona" />
            </SelectTrigger>
            {/* Renderizando em portal para aparecer sobre o mapa */}
            <SelectContent
              className="bg-gray-800 border-gray-700 z-[9999]"
              position="popper"
              portal
            >
              <SelectItem value="Todas" className="text-white focus:bg-gray-700">
                Todas as Zonas
              </SelectItem>
              <SelectItem value="Zona Sul" className="text-white focus:bg-gray-700">
                Zona Sul
              </SelectItem>
              <SelectItem value="Zona Oeste" className="text-white focus:bg-gray-700">
                Zona Oeste
              </SelectItem>
              <SelectItem value="Zona Norte" className="text-white focus:bg-gray-700">
                Zona Norte
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Filtro de Bairro */}
        <div className="flex-1">
          <label className="block text-white text-sm mb-2">Bairro</label>
          <Select value={bairroFiltro} onValueChange={onBairroChange}>
            <SelectTrigger className="w-full bg-gray-800 border-gray-700 text-white">
              <SelectValue placeholder="Selecione o bairro" />
            </SelectTrigger>
            {/* Renderizando em portal para aparecer sobre o mapa */}
            <SelectContent
              className="bg-gray-800 border-gray-700 z-[9999]"
              position="popper"
              portal
            >
              <SelectItem value="Todos" className="text-white focus:bg-gray-700">
                Todos os Bairros
              </SelectItem>
              {bairrosDisponiveis.sort().map((bairro) => (
                <SelectItem
                  key={bairro}
                  value={bairro}
                  className="text-white focus:bg-gray-700"
                >
                  {bairro}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
}
