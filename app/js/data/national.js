// National series for Indonesia, bundled with the site so it works offline.
// Figures are compiled from the official releases named in `source` (BPS – Statistics Indonesia, Bank Indonesia,
// the World Bank) and rounded as shown. Each series says what it measures, its unit, and the period it covers.
// They were transcribed by hand: check the publisher's own table before citing a figure in your own work.

export const SOURCES = {
  bps: { name: 'BPS – Statistics Indonesia', short: 'BPS', note: 'Badan Pusat Statistik, the national statistics office: census, Susenas, Sakernas, national accounts and the consumer price index.' },
  bi: { name: 'Bank Indonesia', short: 'BI', note: 'The central bank: the BI-Rate policy rate and monetary statistics.' },
  wb: { name: 'World Bank, World Development Indicators', short: 'World Bank', note: 'Used for US-dollar conversions and international comparisons.' },
  census: { name: 'BPS, Population Census 2010 and 2020', short: 'Census', note: 'Full counts of the resident population; the years between are BPS mid-year estimates.' },
};

const years = (from, values) => values.map((v, i) => ({ x: String(from + i), y: v }));

/** Each indicator: id, label, unit, how to read it, the source key, and its points (x = year or period). */
export const INDICATORS = {
  population: {
    label: 'Population', unit: 'million people', digits: 1, topic: 'people', source: 'bps',
    detail: 'Mid-year resident population. 2010 and 2020 are census counts; other years are BPS mid-year estimates.',
    points: years(2015, [255.6, 258.7, 261.9, 264.2, 266.9, 270.2, 272.7, 275.8, 278.7, 281.6]),
  },
  popGrowth: {
    label: 'Population growth', unit: '% a year', digits: 2, topic: 'people', source: 'bps',
    detail: 'Average annual growth of the population between censuses: 1.49% (2000–2010) and 1.25% (2010–2020); recent years from mid-year estimates.',
    points: years(2021, [0.92, 1.13, 1.06, 1.04]),
  },
  urban: {
    label: 'Urban population', unit: '% of people', digits: 1, topic: 'people', source: 'bps',
    detail: 'Share of the population living in areas BPS classes as urban.',
    points: years(2015, [53.3, 54.5, 55.0, 55.5, 56.0, 56.7, 57.3, 57.9, 58.6, 59.3]),
  },
  gdpGrowth: {
    label: 'GDP growth', unit: '% a year, real', digits: 2, topic: 'economy', source: 'bps',
    detail: 'Real gross domestic product at constant 2010 prices, change on the year before. 2020 is the only contraction since 1998.',
    points: years(2015, [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03]),
  },
  gdpQuarterly: {
    label: 'GDP growth, quarterly', unit: '% year on year', digits: 2, topic: 'economy', source: 'bps',
    detail: 'Real GDP growth of each quarter against the same quarter a year earlier.',
    points: [['2024 Q1', 5.11], ['2024 Q2', 5.05], ['2024 Q3', 4.95], ['2024 Q4', 5.02], ['2025 Q1', 4.87], ['2025 Q2', 5.12], ['2025 Q3', 5.04]].map(([x, y]) => ({ x, y })),
  },
  gdpNominal: {
    label: 'GDP, current prices', unit: 'trillion rupiah', digits: 0, topic: 'economy', source: 'bps',
    detail: 'Gross domestic product at current market prices.',
    points: years(2019, [15833.9, 15438.0, 16976.7, 19588.4, 20892.4, 22139.0]),
  },
  gdpUsd: {
    label: 'GDP in US dollars', unit: 'billion US$', digits: 0, topic: 'economy', source: 'wb',
    detail: 'GDP at current prices converted at the average exchange rate of each year.',
    points: years(2019, [1119, 1059, 1187, 1319, 1371, 1396]),
  },
  gdpPerCapita: {
    label: 'GDP per person', unit: 'US$', digits: 0, topic: 'economy', source: 'bps',
    detail: 'GDP at current prices divided by the mid-year population; BPS publishes it in rupiah (Rp 78.6 million in 2024) and in US dollars.',
    points: years(2019, [4175, 3912, 4350, 4784, 4920, 4960]),
  },
  inflation: {
    label: 'Inflation', unit: '% year on year, December', digits: 2, topic: 'prices', source: 'bps',
    detail: 'Change in the consumer price index from December to December. Bank Indonesia targets 2.5% ± 1 from 2024.',
    points: years(2015, [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57]),
  },
  inflationMonthly: {
    label: 'Inflation, monthly', unit: '% year on year', digits: 2, topic: 'prices', source: 'bps',
    detail: 'Consumer prices against the same month a year earlier. Early 2025 dipped below zero after a temporary electricity discount.',
    points: [['Jan 2025', 0.76], ['Feb 2025', -0.09], ['Mar 2025', 1.03], ['Apr 2025', 1.95], ['May 2025', 1.60], ['Jun 2025', 1.87], ['Jul 2025', 2.37], ['Aug 2025', 2.31], ['Sep 2025', 2.65]].map(([x, y]) => ({ x, y })),
  },
  biRate: {
    label: 'BI-Rate', unit: '% policy rate, end of period', digits: 2, topic: 'prices', source: 'bi',
    detail: "Bank Indonesia's policy rate. It was cut five times in 2025, from 6.00% to 4.75% by September.",
    points: [['2020', 3.75], ['2021', 3.50], ['2022', 5.50], ['2023', 6.00], ['2024', 6.00], ['Sep 2025', 4.75]].map(([x, y]) => ({ x, y })),
  },
  unemployment: {
    label: 'Unemployment', unit: '% of labour force, August', digits: 2, topic: 'society', source: 'bps',
    detail: 'Open unemployment rate from the August National Labour Force Survey (Sakernas).',
    points: years(2015, [6.18, 5.61, 5.50, 5.30, 5.23, 7.07, 6.49, 5.86, 5.32, 4.91]),
  },
  poverty: {
    label: 'Poverty rate', unit: '% of people, March', digits: 2, topic: 'society', source: 'bps',
    detail: 'Share of people below the national poverty line, from the March National Socioeconomic Survey (Susenas). March 2025: 8.47%, the lowest on record.',
    points: years(2015, [11.22, 10.86, 10.64, 9.82, 9.41, 9.78, 10.14, 9.54, 9.36, 9.03, 8.47]),
  },
  hdi: {
    label: 'Human Development Index', unit: 'index, 0–100', digits: 2, topic: 'society', source: 'bps',
    detail: "BPS's HDI (IPM), combining life expectancy, schooling and spending per person; new method from 2010.",
    points: years(2020, [71.94, 72.29, 72.91, 73.55, 74.20]),
  },
  exports: {
    label: 'Exports', unit: 'billion US$', digits: 1, topic: 'economy', source: 'bps',
    detail: 'Merchandise exports, free on board. Coal, palm oil, iron and steel lead.',
    points: years(2020, [163.2, 231.6, 292.0, 258.8, 264.7]),
  },
  imports: {
    label: 'Imports', unit: 'billion US$', digits: 1, topic: 'economy', source: 'bps',
    detail: 'Merchandise imports, cost insurance freight.',
    points: years(2020, [141.6, 196.2, 237.4, 221.9, 233.7]),
  },
};

/** The economy by island group: share of GDP (%) in 2024, from BPS regional accounts. */
export const ISLAND_GDP_SHARE = [
  { group: 'Java', share: 57.0 },
  { group: 'Sumatra', share: 22.1 },
  { group: 'Kalimantan', share: 8.2 },
  { group: 'Sulawesi', share: 7.1 },
  { group: 'Bali & Nusa Tenggara', share: 2.8 },
  { group: 'Maluku & Papua', share: 2.8 },
];

/** Who works where: share of the employed by sector, August 2024 (BPS Sakernas), rounded. */
export const JOBS_BY_SECTOR = [
  { sector: 'Agriculture, forestry & fishing', share: 28.2 },
  { sector: 'Wholesale & retail trade', share: 19.0 },
  { sector: 'Manufacturing', share: 13.8 },
  { sector: 'Accommodation & food', share: 7.4 },
  { sector: 'Construction', share: 6.6 },
  { sector: 'Education', share: 4.7 },
  { sector: 'Other services', share: 20.3 },
];

/** Headline facts shown on the overview, each with its own year and source. */
export const FACTS = [
  { label: 'Provinces', value: '38', note: 'after four new provinces in Papua in 2022', source: 'bps', year: '2024' },
  { label: 'Islands', value: '17,380', note: 'named and verified in the national gazetteer', source: 'bps', year: '2023' },
  { label: 'Land area', value: '1.9 million km²', note: 'about a quarter of the size of Australia', source: 'bps', year: '2024' },
  { label: 'Working age', value: '70.7%', note: 'of people are aged 15 to 64', source: 'census', year: '2020' },
];

export const latest = (id) => INDICATORS[id].points[INDICATORS[id].points.length - 1];
export const previous = (id) => INDICATORS[id].points[INDICATORS[id].points.length - 2];
