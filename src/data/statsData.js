export const globalHighlightMetrics = {
  en: [
    { value: '2.3M', label: 'New global cases (WHO 2024)', accent: true },
    { value: '670K', label: 'Annual deaths globally (2024)' },
    { value: '1 in 12', label: 'Lifetime risk for women (IARC)' },
    { value: '12%', label: 'Share of all global cancers' },
  ],
  fr: [
    { value: '2,3 M', label: 'Nouveaux cas mondiaux (OMS 2024)', accent: true },
    { value: '670 K', label: 'Décès annuels dans le monde' },
    { value: '1 sur 12', label: 'Risque au cours de la vie (CIRC)' },
    { value: '12 %', label: 'De tous les cancers enregistrés' },
  ],
};

export const casesTrendSeries = [
  { year: 2010, value: 1.6 },
  { year: 2015, value: 1.9 },
  { year: 2020, value: 2.1 },
  { year: 2022, value: 2.3 },
  { year: 2024, value: 2.4 },
  { year: 2025, value: 2.5 },
  { year: 2030, value: 2.7 },
  { year: 2040, value: 3.0 },
  { year: 2050, value: 3.2 },
];

export const deathsTrendSeries = [
  { year: 2010, value: 0.45 },
  { year: 2015, value: 0.52 },
  { year: 2020, value: 0.60 },
  { year: 2022, value: 0.67 },
  { year: 2024, value: 0.70 },
  { year: 2025, value: 0.73 },
  { year: 2030, value: 0.80 },
  { year: 2040, value: 0.95 },
  { year: 2050, value: 1.10 },
];

export const chartLabels = {
  en: {
    casesTitle: 'Global Breast Cancer Incidence (2010–2050)',
    casesUnit: 'M cases',
    casesYAxis: 'Cases (millions)',
    casesSource: 'Source: WHO & IARC Global Projections',
    deathsTitle: 'Global Breast Cancer Mortality (2010–2050)',
    deathsUnit: 'M deaths',
    deathsYAxis: 'Deaths (millions)',
    deathsSource: 'Source: WHO & IARC Global Projections',
  },
  fr: {
    casesTitle: 'Incidence mondiale du cancer du sein (2010–2050)',
    casesUnit: 'M cas',
    casesYAxis: 'Cas (millions)',
    casesSource: 'Source : Projections OMS & CIRC',
    deathsTitle: 'Mortalité mondiale par cancer du sein (2010–2050)',
    deathsUnit: 'M décès',
    deathsYAxis: 'Décès (millions)',
    deathsSource: 'Source : Projections OMS & CIRC',
  },
};

export const algeriaStatsCards = {
  en: [
    {
      metric: '~43%',
      title: 'Share of Female Cancer Diagnoses',
      description:
        'According to the 2024 data sheet by the Swedish Institute for Health Economics (IHE), breast cancer accounts for roughly 43% of all new cancer diagnoses among women in Algeria and ~30% of female cancer deaths.',
      source: 'Swedish Institute for Health Economics (2024)',
    },
    {
      metric: '65.1 / 100K',
      title: 'Eastern Algeria Incidence & Growth',
      description:
        'A regional study in eastern Algeria (2014–2018) reported an age-standardized incidence rate of 65.1 cases per 100,000 women, with a projected 45% rise in new cases by 2025 (~7,500 additional cases nationwide).',
      source: 'Eastern Algeria Regional Registry (2014–2018)',
    },
    {
      metric: '8,731',
      title: 'Algiers Province Cancer Registry',
      description:
        'A 2024 surveillance report documented 8,731 total new cancer cases in Algiers province in 2021, up from 7,615 in 2020 — highlighting the urgent need for expanded screening infrastructure.',
      source: 'Algiers Cancer Surveillance Report (2024)',
    },
  ],
  fr: [
    {
      metric: '~43 %',
      title: 'Part des cancers diagnostiqués chez la femme',
      description:
        'Selon la fiche 2024 de l’Institut suédois d’économie de la santé (IHE), le cancer du sein représente environ 43 % des nouveaux diagnostics de cancer chez les femmes en Algérie et ~30 % des décès féminins par cancer.',
      source: 'Swedish Institute for Health Economics (2024)',
    },
    {
      metric: '65,1 / 100 K',
      title: 'Incidence dans l’Est algérien',
      description:
        'Une étude menée dans l’Est algérien (2014–2018) a mesuré un taux standardisé de 65,1 cas pour 100 000 femmes, avec une hausse projetée de 45 % d’ici 2025 (~7 500 cas supplémentaires à l’échelle nationale).',
      source: 'Registre régional de l’Est algérien (2014–2018)',
    },
    {
      metric: '8 731',
      title: 'Registre d’Alger',
      description:
        'Un rapport de 2024 a recensé 8 731 nouveaux cas de cancer tous types confondus dans la wilaya d’Alger en 2021 contre 7 615 en 2020, soulignant l’importance du dépistage accessible.',
      source: 'Rapport de surveillance d’Alger (2024)',
    },
  ],
};
