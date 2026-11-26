// Indonesia's 38 provinces with their headline figures, bundled for offline use.
//   pop      mid-year population 2024, thousands (BPS projections from the 2020 census)
//   area     land area, km² (BPS, Statistik Indonesia 2024)
//   poverty  people below the provincial poverty line, %, March 2024 (BPS Susenas)
//   hdi      Human Development Index 2024 (BPS IPM, 0–100)
//   tile     [column, row] on the site's tile map, laid out roughly west → east and north → south
// Values are rounded and transcribed from BPS tables; the Papua provinces created in 2022 have short series.

export const METRICS = {
  pop: { label: 'Population', unit: 'thousand people', year: '2024', source: 'bps', digits: 0, higherIs: 'neutral' },
  density: { label: 'Density', unit: 'people per km²', year: '2024', source: 'bps', digits: 0, higherIs: 'neutral' },
  poverty: { label: 'Poverty rate', unit: '% of people', year: 'March 2024', source: 'bps', digits: 2, higherIs: 'worse' },
  hdi: { label: 'Human Development Index', unit: 'index, 0–100', year: '2024', source: 'bps', digits: 2, higherIs: 'better' },
  area: { label: 'Land area', unit: 'km²', year: '2024', source: 'bps', digits: 0, higherIs: 'neutral' },
};

/** ISO 3166-2:ID province codes, used as the tile labels. */
const CODES = {
  aceh: 'AC', sumut: 'SU', riau: 'RI', kepri: 'KR', sumbar: 'SB', jambi: 'JA', babel: 'BB', bengkulu: 'BE', sumsel: 'SS',
  lampung: 'LA', jakarta: 'JK', banten: 'BT', jabar: 'JB', jateng: 'JT', diy: 'YO', jatim: 'JI', bali: 'BA', ntb: 'NB',
  ntt: 'NT', kalbar: 'KB', kalteng: 'KT', kalsel: 'KS', kaltim: 'KI', kaltara: 'KU', sulut: 'SA', gorontalo: 'GO',
  sulteng: 'ST', sulbar: 'SR', sulsel: 'SN', sultra: 'SG', malut: 'MU', maluku: 'MA', pbd: 'PD', pb: 'PB', papua: 'PA',
  pt: 'PT', pp: 'PE', ps: 'PS',
};

const P = (id, name, group, capital, pop, area, poverty, hdi, tile) => ({ id, code: CODES[id], name, group, capital, pop, area, poverty, hdi, tile, density: pop * 1000 / area });

export const PROVINCES = [
  P('aceh', 'Aceh', 'Sumatra', 'Banda Aceh', 5555, 56835, 14.23, 75.36, [0, 0]),
  P('sumut', 'North Sumatra', 'Sumatra', 'Medan', 15589, 72461, 7.99, 74.02, [1, 1]),
  P('riau', 'Riau', 'Sumatra', 'Pekanbaru', 6728, 89936, 6.36, 74.95, [2, 1]),
  P('kepri', 'Riau Islands', 'Sumatra', 'Tanjung Pinang', 2183, 8269, 5.37, 77.68, [3, 0]),
  P('sumbar', 'West Sumatra', 'Sumatra', 'Padang', 5837, 42120, 5.97, 74.49, [1, 2]),
  P('jambi', 'Jambi', 'Sumatra', 'Jambi', 3724, 49027, 7.26, 73.47, [2, 2]),
  P('babel', 'Bangka Belitung Islands', 'Sumatra', 'Pangkal Pinang', 1531, 16690, 4.62, 73.69, [3, 2]),
  P('bengkulu', 'Bengkulu', 'Sumatra', 'Bengkulu', 2112, 20130, 14.03, 73.07, [1, 3]),
  P('sumsel', 'South Sumatra', 'Sumatra', 'Palembang', 8837, 86771, 10.97, 72.70, [2, 3]),
  P('lampung', 'Lampung', 'Sumatra', 'Bandar Lampung', 9419, 33575, 10.69, 71.81, [2, 4]),
  P('jakarta', 'Jakarta', 'Java', 'Jakarta', 10684, 660, 4.30, 83.08, [4, 4]),
  P('banten', 'Banten', 'Java', 'Serang', 12432, 9353, 6.17, 74.48, [3, 5]),
  P('jabar', 'West Java', 'Java', 'Bandung', 50345, 37045, 7.46, 74.25, [4, 5]),
  P('jateng', 'Central Java', 'Java', 'Semarang', 37892, 34337, 10.47, 73.88, [5, 5]),
  P('diy', 'Yogyakarta', 'Java', 'Yogyakarta', 3760, 3171, 10.83, 81.55, [5, 6]),
  P('jatim', 'East Java', 'Java', 'Surabaya', 41814, 47800, 9.79, 74.19, [6, 5]),
  P('bali', 'Bali', 'Bali & Nusa Tenggara', 'Denpasar', 4433, 5590, 4.00, 77.92, [7, 6]),
  P('ntb', 'West Nusa Tenggara', 'Bali & Nusa Tenggara', 'Mataram', 5646, 19676, 13.17, 71.37, [8, 6]),
  P('ntt', 'East Nusa Tenggara', 'Bali & Nusa Tenggara', 'Kupang', 5657, 46447, 19.48, 67.39, [9, 6]),
  P('kalbar', 'West Kalimantan', 'Kalimantan', 'Pontianak', 5623, 147037, 6.32, 70.73, [6, 2]),
  P('kalteng', 'Central Kalimantan', 'Kalimantan', 'Palangka Raya', 2810, 153444, 5.17, 72.32, [6, 3]),
  P('kalsel', 'South Kalimantan', 'Kalimantan', 'Banjarbaru', 4208, 37135, 4.02, 73.14, [7, 3]),
  P('kaltim', 'East Kalimantan', 'Kalimantan', 'Samarinda', 4045, 126981, 5.78, 78.85, [7, 2]),
  P('kaltara', 'North Kalimantan', 'Kalimantan', 'Tanjung Selor', 731, 69900, 6.32, 73.52, [7, 1]),
  P('sulut', 'North Sulawesi', 'Sulawesi', 'Manado', 2701, 14500, 7.25, 74.73, [10, 1]),
  P('gorontalo', 'Gorontalo', 'Sulawesi', 'Gorontalo', 1223, 12025, 14.57, 70.58, [9, 1]),
  P('sulteng', 'Central Sulawesi', 'Sulawesi', 'Palu', 3128, 61605, 11.77, 71.66, [9, 2]),
  P('sulbar', 'West Sulawesi', 'Sulawesi', 'Mamuju', 1476, 16595, 11.21, 68.54, [8, 2]),
  P('sulsel', 'South Sulawesi', 'Sulawesi', 'Makassar', 9463, 45330, 8.06, 73.34, [8, 3]),
  P('sultra', 'Southeast Sulawesi', 'Sulawesi', 'Kendari', 2793, 38068, 11.21, 73.27, [9, 3]),
  P('malut', 'North Maluku', 'Maluku & Papua', 'Sofifi', 1355, 32000, 6.32, 70.71, [11, 1]),
  P('maluku', 'Maluku', 'Maluku & Papua', 'Ambon', 1928, 46914, 15.78, 72.42, [11, 3]),
  P('pbd', 'Southwest Papua', 'Maluku & Papua', 'Sorong', 630, 39123, 18.13, 67.60, [12, 2]),
  P('pb', 'West Papua', 'Maluku & Papua', 'Manokwari', 568, 60275, 20.66, 68.00, [13, 2]),
  P('papua', 'Papua', 'Maluku & Papua', 'Jayapura', 1061, 82681, 18.09, 72.92, [14, 2]),
  P('pt', 'Central Papua', 'Maluku & Papua', 'Nabire', 1472, 61073, 29.76, 59.90, [13, 3]),
  P('pp', 'Highland Papua', 'Maluku & Papua', 'Wamena', 1457, 51213, 32.97, 52.60, [14, 3]),
  P('ps', 'South Papua', 'Maluku & Papua', 'Merauke', 527, 117849, 17.44, 67.60, [14, 4]),
];

export const GROUPS = ['Sumatra', 'Java', 'Bali & Nusa Tenggara', 'Kalimantan', 'Sulawesi', 'Maluku & Papua'];

export const byId = (id) => PROVINCES.find((p) => p.id === id);

/** Rank of a province for a metric, 1 = highest value. */
export function rankOf(id, metric) {
  const sorted = [...PROVINCES].sort((a, b) => b[metric] - a[metric]);
  return sorted.findIndex((p) => p.id === id) + 1;
}

/** Population-weighted national figure for a provincial metric (used for 'vs national' comparisons). */
export function nationalOf(metric) {
  if (metric === 'pop') return PROVINCES.reduce((a, p) => a + p.pop, 0);
  if (metric === 'area') return PROVINCES.reduce((a, p) => a + p.area, 0);
  if (metric === 'density') return (nationalOf('pop') * 1000) / nationalOf('area');
  const total = nationalOf('pop');
  return PROVINCES.reduce((a, p) => a + p[metric] * p.pop, 0) / total;
}
