export type CityGroup = {
  title: string;
  items: string[];
};

export const CITY_GROUPS_FIXED: CityGroup[] = [
  {
    title: 'Jardinópolis e bairros',
    items: [
      'Jardinópolis - Centro - Central',
      'Jardinópolis - Cidade Nova',
      'Jardinópolis - Distrito Jurucê',
      'Jardinópolis - Ilha Grande - COHAB',
      'Jardinópolis - Jardim Morumbi II',
      'Jardinópolis - Jardim Santo Antônio',
      'Jardinópolis - Vila Reis'
    ]
  },
  {
    title: 'Cidades mais próximas',
    items: [
      'Ribeirão Preto',
      'Dumont',
      'Cravinhos',
      'Sertãozinho',
      'Serrana',
      'Brodowski',
      'Guatapará',
      'Pontal'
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
      'Buritizal',
      'Cajuru',
      'Campinas',
      'Cássia dos Coqueiros',
      'Colômbia',
      'Cristais Paulista',
      'Franca',
      'Guaíra',
      'Guará',
      'Guariba',
      'Guarulhos',
      'Igarapava',
      'Ipuã',
      'Itirapuã',
      'Jaboticabal',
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
      'Pradópolis',
      'Restinga',
      'Ribeirão Corrente',
      'Rifaina',
      'Sales Oliveira',
      'Santa Cruz da Esperança',
      'Santa Rosa de Viterbo',
      'Santo Antônio da Alegria',
      'São João da Boa Vista',
      'São Joaquim da Barra',
      'São José da Bela Vista',
      'São José do Rio Pardo',
      'São Paulo',
      'São Sebastião do Paraíso',
      'São Simão',
      'Serra Azul',
      'Sorocaba',
      'Taiaçu',
      'Taiúva',
      'Viradouro',
      'Portugal',
      'Minas Gerais',
      'Brasília',
      'Poços de Caldas',
      'Mococa',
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
