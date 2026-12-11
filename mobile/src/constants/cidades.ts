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
    title: 'Cidades mais próximas',
    items: [
      'Caconde',
      'Guaxupé',
      'Guaranésia',
      'Divinolândia',
      'Arceburgo',
      'São José do Rio Pardo',
      'Muzambinho',
      'Mococa',
      'São Sebastião da Grama',
      'Itobi',
      'Casa Branca',
      'Monte Santo de Minas'
    ]
  },
  {
    title: 'Demais cidades',
    items: [
      'Altinópolis',
      'Aramina',
      'Araraquara',
      'Barrinha',
      'Batatais',
      'Bebedouro',
      'Belo Horizonte',
      'Brodowski',
      'Buritizal',
      'Cajuru',
      'Campinas',
      'Cássia dos Coqueiros',
      'Colômbia',
      'Cravinhos',
      'Cristais Paulista',
      'Dumont',
      'Franca',
      'Guaíra',
      'Guará',
      'Guariba',
      'Guarulhos',
      'Guatapará',
      'Igarapava',
      'Ipuã',
      'Itirapuã',
      'Jaboticabal',
      'Jardinópolis',
      'Jeriquara',
      'Luís Antônio',
      'Miguelópolis',
      'Monte Alto',
      'Morro Agudo',
      'Nuporanga',
      'Orlândia',
      'Patrocínio Paulista',
      'Pedregulho',
      'Pitangueiras',
      'Pontal',
      'Pradópolis',
      'Restinga',
      'Ribeirão Corrente',
      'Ribeirão Preto',
      'Rifaina',
      'Sales Oliveira',
      'Santa Cruz da Esperança',
      'Santa Rosa de Viterbo',
      'Santo Antônio da Alegria',
      'São João da Boa Vista',
      'São Joaquim da Barra',
      'São José da Bela Vista',
      'São Paulo',
      'São Sebastião do Paraíso',
      'São Simão',
      'Serra Azul',
      'Serrana',
      'Sertãozinho',
      'Sorocaba',
      'Taiaçu',
      'Taiúva',
      'Viradouro',
      'Portugal',
      'Minas Gerais',
      'Brasília',
      'Poços de Caldas',
      'Santa Rita do Passa Quatro',
      'Tambaú',
      'Taquaral',
      'Rincão',
      'Dobrada',
      'Motuca',
      'Santa Ernestina',
      'Fernando Prestes',
      'Cândido Rodrigues',
      'Terra Roxa',
      'Pirangi',
      'Taquaritinga',
      'Barretos',
      'São Carlos',
      'Santa Lúcia',
      'Descalvado',
      'Porto Ferreira',
      'Ituverava',
      'Monte Azul Paulista',
      'Vista Alegre do Alto',
      'Jaborandi',
      'Olímpia',
      'Severínia'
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
