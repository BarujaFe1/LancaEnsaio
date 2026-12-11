export type CityGroup = {
  title: string;
  items: string[];
};

export const CITY_GROUPS_FIXED: CityGroup[] = [
  {
    title: 'Tapiratiba e bairros',
    items: [
      'Tapiratiba - Centro - Central',
      'Tapiratiba - Jardim Renascer II',
      'Tapiratiba - Vila Nova',
      'Tapiratiba - Fazenda Fortalezinha'
    ]
  },
  {
    title: '15 cidades mais próximas',
    items: [
      'Caconde',
      'Guaxupé',
      'Guaranésia',
      'Divinolândia',
      'Arceburgo',
      'São José do Rio Pardo',
      'Mococa',
      'Muzambinho',
      'São Sebastião da Grama',
      'Juruaia',
      'Cabo Verde',
      'Monte Santo de Minas',
      'Itobi',
      'Poços de Caldas',
      'Casa Branca'
    ]
  },
  {
    title: 'Demais cidades',
    items: [
      'Aguaí',
      'Altinópolis',
      'Aramina',
      'Araraquara',
      'Barretos',
      'Barrinha',
      'Batatais',
      'Bebedouro',
      'Belo Horizonte',
      'Brasília',
      'Brodowski',
      'Buritizal',
      'Cajuru',
      'Campinas',
      'Cândido Rodrigues',
      'Cássia dos Coqueiros',
      'Colômbia',
      'Cravinhos',
      'Cristais Paulista',
      'Descalvado',
      'Dobrada',
      'Dumont',
      'Espírito Santo do Pinhal',
      'Fernando Prestes',
      'Franca',
      'Guaíra',
      'Guará',
      'Guariba',
      'Guarulhos',
      'Guatapará',
      'Igarapava',
      'Ipuã',
      'Itapira',
      'Itirapuã',
      'Ituverava',
      'Jaborandi',
      'Jaboticabal',
      'Jardinópolis',
      'Jeriquara',
      'Luís Antônio',
      'Miguelópolis',
      'Minas Gerais',
      'Mogi Guaçu',
      'Mogi Mirim',
      'Monte Alto',
      'Monte Azul Paulista',
      'Morro Agudo',
      'Motuca',
      'Nuporanga',
      'Olímpia',
      'Orlândia',
      'Patrocínio Paulista',
      'Pedregulho',
      'Pirangi',
      'Pitangueiras',
      'Pontal',
      'Porto Ferreira',
      'Portugal',
      'Pradópolis',
      'Restinga',
      'Ribeirão Corrente',
      'Ribeirão Preto',
      'Rifaina',
      'Rincão',
      'Sales Oliveira',
      'Santa Cruz da Esperança',
      'Santa Ernestina',
      'Santa Lúcia',
      'Santa Rita do Passa Quatro',
      'Santa Rosa de Viterbo',
      'Santo Antônio da Alegria',
      'São Carlos',
      'São João da Boa Vista',
      'São Joaquim da Barra',
      'São José da Bela Vista',
      'São Paulo',
      'São Sebastião do Paraíso',
      'São Simão',
      'Serra Azul',
      'Serrana',
      'Sertãozinho',
      'Severínia',
      'Sorocaba',
      'Taiaçu',
      'Taiúva',
      'Tambaú',
      'Taquaral',
      'Taquaritinga',
      'Terra Roxa',
      'Vargem Grande do Sul',
      'Viradouro',
      'Vista Alegre do Alto'
    ]
  }
];

const normalize = (v: string) =>
  (v || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

export function filterCityGroups(search: string): CityGroup[] {
  const q = normalize(search);
  if (!q) return CITY_GROUPS_FIXED;

  return CITY_GROUPS_FIXED.map((group) => ({
    title: group.title,
    items: group.items.filter((c) => normalize(c).includes(q))
  })).filter((g) => g.items.length > 0);
}
