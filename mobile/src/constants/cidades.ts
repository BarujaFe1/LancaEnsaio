export type CityGroup = {
  title: string;
  items: string[];
};

export const CITY_GROUPS_FIXED: CityGroup[] = [
  {
    title: 'Passos e comuns',
    items: [
      'Passos - Carmelo - Central',
      'Passos - Casarão',
      'Passos - Comunidade das Águas - Fazenda Bocaina',
      'Passos - Jardim Aclimação',
      'Passos - Jardim Califórnia',
      'Passos - Jardim Embratel',
      'Passos - Mumbuca',
      'Passos - Mumbuca II',
      'Passos - Penha II',
      'Passos - Santa Luzia',
      'Passos - São Francisco',
      'Passos - Vila Rica'
    ]
  },
  {
    title: '60 cidades mais próximas',
    items: [
      'Alfenas',
      'Alpinópolis',
      'Alterosa',
      'Altinópolis',
      'Arceburgo',
      'Areado',
      'Bambuí',
      'Batatais',
      'Bom Jesus da Penha',
      'Botelhos',
      'Cabo Verde',
      'Caconde',
      'Cajuru',
      'Campo do Meio',
      'Capetinga',
      'Capitólio',
      'Carmo do Rio Claro',
      'Cássia',
      'Cássia dos Coqueiros',
      'Claraval',
      'Conceição da Aparecida',
      'Cristais Paulista',
      'Delfinópolis',
      'Divisa Nova',
      'Doresópolis',
      'Fortaleza de Minas',
      'Franca',
      'Guapé',
      'Guaranésia',
      'Guaxupé',
      'Ibiraci',
      'Ilicínea',
      'Itamogi',
      'Itaú de Minas',
      'Itirapuã',
      'Jacuí',
      'Juruaia',
      'Medeiros',
      'Mococa',
      'Monte Belo',
      'Monte Santo de Minas',
      'Muzambinho',
      'Nova Resende',
      'Patrocínio Paulista',
      'Pedregulho',
      'Pimenta',
      'Piumhi',
      'Pratápolis',
      'Restinga',
      'Santo Antônio da Alegria',
      'São João Batista do Glória',
      'São José da Barra',
      'São José do Rio Pardo',
      'São Pedro da União',
      'São Roque de Minas',
      'São Sebastião do Paraíso',
      'São Tomás de Aquino',
      'Tapira',
      'Tapiratiba',
      'Vargem Bonita'
    ]
  },
  {
    title: 'Maiores cidades de MG e SP',
    items: [
      'Belo Horizonte',
      'Betim',
      'Campinas',
      'Contagem',
      'Divinópolis',
      'Governador Valadares',
      'Guarulhos',
      'Juiz de Fora',
      'Montes Claros',
      'Osasco',
      'Ribeirão das Neves',
      'Ribeirão Preto',
      'Santo André',
      'São Bernardo do Campo',
      'São José do Rio Preto',
      'São José dos Campos',
      'São Paulo',
      'Sorocaba',
      'Uberaba',
      'Uberlândia'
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
