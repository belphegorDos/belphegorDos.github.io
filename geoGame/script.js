/* Find the Flag
   Offline world geography game. No network requests, no libraries.

   Needs two things next to this file:
     assets/flags/<iso2>.png        one flag per UN member state (included)
     assets/data/countries.js       country borders, as  window.WORLD_GEOJSON = {…GeoJSON…};
*/
(() => {
  'use strict';

  /* =====================================================================
     1. The 193 UN member states
        [ISO-2, ISO-3, name, continent, [lon, lat] marker for micro-states, other names]
     ===================================================================== */
  const RAW = [
    ['AF', 'AFG', 'Afghanistan', 'AS'],
    ['AL', 'ALB', 'Albania', 'EU'],
    ['DZ', 'DZA', 'Algeria', 'AF'],
    ['AD', 'AND', 'Andorra', 'EU', null],
    ['AO', 'AGO', 'Angola', 'AF'],
    ['AG', 'ATG', 'Antigua and Barbuda', 'NA', [-61.8, 17.08], ['Antigua and Barb.']],
    ['AR', 'ARG', 'Argentina', 'SA'],
    ['AM', 'ARM', 'Armenia', 'AS'],
    ['AU', 'AUS', 'Australia', 'OC'],
    ['AT', 'AUT', 'Austria', 'EU'],
    ['AZ', 'AZE', 'Azerbaijan', 'AS'],
    ['BS', 'BHS', 'Bahamas', 'NA', [-77.4, 24.25], ['The Bahamas', 'Bahamas, The']],
    ['BH', 'BHR', 'Bahrain', 'AS', [50.55, 26.05]],
    ['BD', 'BGD', 'Bangladesh', 'AS'],
    ['BB', 'BRB', 'Barbados', 'NA', [-59.55, 13.19]],
    ['BY', 'BLR', 'Belarus', 'EU'],
    ['BE', 'BEL', 'Belgium', 'EU'],
    ['BZ', 'BLZ', 'Belize', 'NA'],
    ['BJ', 'BEN', 'Benin', 'AF'],
    ['BT', 'BTN', 'Bhutan', 'AS'],
    ['BO', 'BOL', 'Bolivia', 'SA', null, ['Bolivia (Plurinational State of)']],
    ['BA', 'BIH', 'Bosnia and Herzegovina', 'EU', null, ['Bosnia and Herz.']],
    ['BW', 'BWA', 'Botswana', 'AF'],
    ['BR', 'BRA', 'Brazil', 'SA'],
    ['BN', 'BRN', 'Brunei', 'AS', null, ['Brunei Darussalam']],
    ['BG', 'BGR', 'Bulgaria', 'EU'],
    ['BF', 'BFA', 'Burkina Faso', 'AF'],
    ['BI', 'BDI', 'Burundi', 'AF'],
    ['CV', 'CPV', 'Cabo Verde', 'AF', [-23.6, 15.1], ['Cape Verde']],
    ['KH', 'KHM', 'Cambodia', 'AS'],
    ['CM', 'CMR', 'Cameroon', 'AF'],
    ['CA', 'CAN', 'Canada', 'NA'],
    ['CF', 'CAF', 'Central African Republic', 'AF', null, ['Central African Rep.']],
    ['TD', 'TCD', 'Chad', 'AF'],
    ['CL', 'CHL', 'Chile', 'SA'],
    ['CN', 'CHN', 'China', 'AS'],
    ['CO', 'COL', 'Colombia', 'SA'],
    ['KM', 'COM', 'Comoros', 'AF', [43.35, -11.7]],
    ['CG', 'COG', 'Republic of the Congo', 'AF', null, ['Congo', 'Congo (Brazzaville)', 'Congo, Rep.']],
    ['CD', 'COD', 'DR Congo', 'AF', null, ['Democratic Republic of the Congo', 'Dem. Rep. Congo', 'Congo (Kinshasa)', 'Congo, Dem. Rep.']],
    ['CR', 'CRI', 'Costa Rica', 'NA'],
    ['CI', 'CIV', 'Côte d’Ivoire', 'AF', null, ['Ivory Coast', 'Cote d\'Ivoire']],
    ['HR', 'HRV', 'Croatia', 'EU'],
    ['CU', 'CUB', 'Cuba', 'NA'],
    ['CY', 'CYP', 'Cyprus', 'EU'],
    ['CZ', 'CZE', 'Czechia', 'EU', null, ['Czech Republic']],
    ['DK', 'DNK', 'Denmark', 'EU'],
    ['DJ', 'DJI', 'Djibouti', 'AF'],
    ['DM', 'DMA', 'Dominica', 'NA', [-61.37, 15.42]],
    ['DO', 'DOM', 'Dominican Republic', 'NA', null, ['Dominican Rep.']],
    ['EC', 'ECU', 'Ecuador', 'SA'],
    ['EG', 'EGY', 'Egypt', 'AF'],
    ['SV', 'SLV', 'El Salvador', 'NA'],
    ['GQ', 'GNQ', 'Equatorial Guinea', 'AF', null, ['Eq. Guinea']],
    ['ER', 'ERI', 'Eritrea', 'AF'],
    ['EE', 'EST', 'Estonia', 'EU'],
    ['SZ', 'SWZ', 'Eswatini', 'AF', null, ['Swaziland', 'Kingdom of eSwatini']],
    ['ET', 'ETH', 'Ethiopia', 'AF'],
    ['FJ', 'FJI', 'Fiji', 'OC'],
    ['FI', 'FIN', 'Finland', 'EU'],
    ['FR', 'FRA', 'France', 'EU'],
    ['GA', 'GAB', 'Gabon', 'AF'],
    ['GM', 'GMB', 'Gambia', 'AF', null, ['The Gambia', 'Gambia, The']],
    ['GE', 'GEO', 'Georgia', 'AS'],
    ['DE', 'DEU', 'Germany', 'EU'],
    ['GH', 'GHA', 'Ghana', 'AF'],
    ['GR', 'GRC', 'Greece', 'EU'],
    ['GD', 'GRD', 'Grenada', 'NA', [-61.68, 12.12]],
    ['GT', 'GTM', 'Guatemala', 'NA'],
    ['GN', 'GIN', 'Guinea', 'AF'],
    ['GW', 'GNB', 'Guinea-Bissau', 'AF'],
    ['GY', 'GUY', 'Guyana', 'SA'],
    ['HT', 'HTI', 'Haiti', 'NA'],
    ['HN', 'HND', 'Honduras', 'NA'],
    ['HU', 'HUN', 'Hungary', 'EU'],
    ['IS', 'ISL', 'Iceland', 'EU'],
    ['IN', 'IND', 'India', 'AS'],
    ['ID', 'IDN', 'Indonesia', 'AS'],
    ['IR', 'IRN', 'Iran', 'AS', null, ['Iran (Islamic Republic of)', 'Iran, Islamic Rep.']],
    ['IQ', 'IRQ', 'Iraq', 'AS'],
    ['IE', 'IRL', 'Ireland', 'EU'],
    ['IL', 'ISR', 'Israel', 'AS'],
    ['IT', 'ITA', 'Italy', 'EU'],
    ['JM', 'JAM', 'Jamaica', 'NA'],
    ['JP', 'JPN', 'Japan', 'AS'],
    ['JO', 'JOR', 'Jordan', 'AS'],
    ['KZ', 'KAZ', 'Kazakhstan', 'AS'],
    ['KE', 'KEN', 'Kenya', 'AF'],
    ['KI', 'KIR', 'Kiribati', 'OC', [173.0, 1.4]],
    ['KP', 'PRK', 'North Korea', 'AS', null, ['Dem. Rep. Korea', 'Korea, North', 'Korea, Dem. Rep.', 'Democratic People\'s Republic of Korea']],
    ['KR', 'KOR', 'South Korea', 'AS', null, ['Republic of Korea', 'Korea, South', 'Korea, Rep.', 'Korea']],
    ['KW', 'KWT', 'Kuwait', 'AS'],
    ['KG', 'KGZ', 'Kyrgyzstan', 'AS'],
    ['LA', 'LAO', 'Laos', 'AS', null, ['Lao PDR', 'Lao People\'s Democratic Republic']],
    ['LV', 'LVA', 'Latvia', 'EU'],
    ['LB', 'LBN', 'Lebanon', 'AS'],
    ['LS', 'LSO', 'Lesotho', 'AF'],
    ['LR', 'LBR', 'Liberia', 'AF'],
    ['LY', 'LBY', 'Libya', 'AF'],
    ['LI', 'LIE', 'Liechtenstein', 'EU', [9.55, 47.16]],
    ['LT', 'LTU', 'Lithuania', 'EU'],
    ['LU', 'LUX', 'Luxembourg', 'EU'],
    ['MG', 'MDG', 'Madagascar', 'AF'],
    ['MW', 'MWI', 'Malawi', 'AF'],
    ['MY', 'MYS', 'Malaysia', 'AS'],
    ['MV', 'MDV', 'Maldives', 'AS', [73.5, 3.2]],
    ['ML', 'MLI', 'Mali', 'AF'],
    ['MT', 'MLT', 'Malta', 'EU', [14.4, 35.9]],
    ['MH', 'MHL', 'Marshall Islands', 'OC', [171.2, 7.1], ['Marshall Is.']],
    ['MR', 'MRT', 'Mauritania', 'AF'],
    ['MU', 'MUS', 'Mauritius', 'AF', [57.55, -20.25]],
    ['MX', 'MEX', 'Mexico', 'NA'],
    ['FM', 'FSM', 'Micronesia', 'OC', [158.2, 6.9], ['Federated States of Micronesia', 'Fed. Sts. Micronesia', 'Micronesia, Fed. Sts.']],
    ['MD', 'MDA', 'Moldova', 'EU', null, ['Republic of Moldova']],
    ['MC', 'MCO', 'Monaco', 'EU', [7.42, 43.74]],
    ['MN', 'MNG', 'Mongolia', 'AS'],
    ['ME', 'MNE', 'Montenegro', 'EU'],
    ['MA', 'MAR', 'Morocco', 'AF'],
    ['MZ', 'MOZ', 'Mozambique', 'AF'],
    ['MM', 'MMR', 'Myanmar', 'AS', null, ['Burma']],
    ['NA', 'NAM', 'Namibia', 'AF'],
    ['NR', 'NRU', 'Nauru', 'OC', [166.93, -0.53]],
    ['NP', 'NPL', 'Nepal', 'AS'],
    ['NL', 'NLD', 'Netherlands', 'EU'],
    ['NZ', 'NZL', 'New Zealand', 'OC'],
    ['NI', 'NIC', 'Nicaragua', 'NA'],
    ['NE', 'NER', 'Niger', 'AF'],
    ['NG', 'NGA', 'Nigeria', 'AF'],
    ['MK', 'MKD', 'North Macedonia', 'EU', null, ['Macedonia', 'Republic of North Macedonia']],
    ['NO', 'NOR', 'Norway', 'EU'],
    ['OM', 'OMN', 'Oman', 'AS'],
    ['PK', 'PAK', 'Pakistan', 'AS'],
    ['PW', 'PLW', 'Palau', 'OC', [134.5, 7.5]],
    ['PA', 'PAN', 'Panama', 'NA'],
    ['PG', 'PNG', 'Papua New Guinea', 'OC'],
    ['PY', 'PRY', 'Paraguay', 'SA'],
    ['PE', 'PER', 'Peru', 'SA'],
    ['PH', 'PHL', 'Philippines', 'AS'],
    ['PL', 'POL', 'Poland', 'EU'],
    ['PT', 'PRT', 'Portugal', 'EU'],
    ['QA', 'QAT', 'Qatar', 'AS'],
    ['RO', 'ROU', 'Romania', 'EU'],
    ['RU', 'RUS', 'Russia', 'EU', null, ['Russian Federation']],
    ['RW', 'RWA', 'Rwanda', 'AF'],
    ['KN', 'KNA', 'Saint Kitts and Nevis', 'NA', [-62.75, 17.34], ['St. Kitts and Nevis']],
    ['LC', 'LCA', 'Saint Lucia', 'NA', [-60.98, 13.91], ['St. Lucia']],
    ['VC', 'VCT', 'Saint Vincent and the Grenadines', 'NA', [-61.2, 13.25], ['St. Vin. and Gren.', 'St. Vincent and the Grenadines']],
    ['WS', 'WSM', 'Samoa', 'OC', [-172.1, -13.76]],
    ['SM', 'SMR', 'San Marino', 'EU', [12.46, 43.94]],
    ['ST', 'STP', 'São Tomé and Príncipe', 'AF', [6.6, 0.3], ['Sao Tome and Principe']],
    ['SA', 'SAU', 'Saudi Arabia', 'AS'],
    ['SN', 'SEN', 'Senegal', 'AF'],
    ['RS', 'SRB', 'Serbia', 'EU'],
    ['SC', 'SYC', 'Seychelles', 'AF', [55.45, -4.68]],
    ['SL', 'SLE', 'Sierra Leone', 'AF'],
    ['SG', 'SGP', 'Singapore', 'AS', [103.82, 1.35]],
    ['SK', 'SVK', 'Slovakia', 'EU'],
    ['SI', 'SVN', 'Slovenia', 'EU'],
    ['SB', 'SLB', 'Solomon Islands', 'OC', null, ['Solomon Is.']],
    ['SO', 'SOM', 'Somalia', 'AF'],
    ['ZA', 'ZAF', 'South Africa', 'AF'],
    ['SS', 'SSD', 'South Sudan', 'AF', null, ['S. Sudan']],
    ['ES', 'ESP', 'Spain', 'EU'],
    ['LK', 'LKA', 'Sri Lanka', 'AS'],
    ['SD', 'SDN', 'Sudan', 'AF'],
    ['SR', 'SUR', 'Suriname', 'SA'],
    ['SE', 'SWE', 'Sweden', 'EU'],
    ['CH', 'CHE', 'Switzerland', 'EU'],
    ['SY', 'SYR', 'Syria', 'AS', null, ['Syrian Arab Republic']],
    ['TJ', 'TJK', 'Tajikistan', 'AS'],
    ['TZ', 'TZA', 'Tanzania', 'AF', null, ['United Republic of Tanzania']],
    ['TH', 'THA', 'Thailand', 'AS'],
    ['TL', 'TLS', 'Timor-Leste', 'AS', null, ['East Timor']],
    ['TG', 'TGO', 'Togo', 'AF'],
    ['TO', 'TON', 'Tonga', 'OC', [-175.2, -21.18]],
    ['TT', 'TTO', 'Trinidad and Tobago', 'NA'],
    ['TN', 'TUN', 'Tunisia', 'AF'],
    ['TR', 'TUR', 'Türkiye', 'AS', null, ['Turkey']],
    ['TM', 'TKM', 'Turkmenistan', 'AS'],
    ['TV', 'TUV', 'Tuvalu', 'OC', [179.2, -8.52]],
    ['UG', 'UGA', 'Uganda', 'AF'],
    ['UA', 'UKR', 'Ukraine', 'EU'],
    ['AE', 'ARE', 'United Arab Emirates', 'AS'],
    ['GB', 'GBR', 'United Kingdom', 'EU', null, ['UK', 'Great Britain']],
    ['US', 'USA', 'United States', 'NA', null, ['United States of America', 'USA']],
    ['UY', 'URY', 'Uruguay', 'SA'],
    ['UZ', 'UZB', 'Uzbekistan', 'AS'],
    ['VU', 'VUT', 'Vanuatu', 'OC'],
    ['VE', 'VEN', 'Venezuela', 'SA', null, ['Venezuela, RB', 'Venezuela (Bolivarian Republic of)']],
    ['VN', 'VNM', 'Vietnam', 'AS', null, ['Viet Nam']],
    ['YE', 'YEM', 'Yemen', 'AS'],
    ['ZM', 'ZMB', 'Zambia', 'AF'],
    ['ZW', 'ZWE', 'Zimbabwe', 'AF'],
  ];

  // ISO-2 Countries with dots
  const DOT_COUNTRIES = new Set([
    "AD",
    "AG",
    "BS",
    "BH",
    "BB",
    "BZ",
    "BN",
    "BI",
    "DM",
    "KM",
    "CY",
    "FJ",
    "GM",
    "GD",
    "IL",
    "JM",
    "KI",
    "KW",
    "LI",
    "LU",
    "MV",
    "MT",
    "MH",
    "MU",
    "FM",
    "MD",
    "MC",
    "NR",
    "PW",
    "QA",
    "RW",
    "KN",
    "LC",
    "VS",
    "VC",
    "WS",
    "SM",
    "ST",
    "SC",
    "SG",
    "SB",
    "TL",
    "LK",
    "TO",
    "TT",
    "TV",
    "VU"
  ]);

  // A second name shown under the main one, for countries with two common names
  const ALT_NAME = {
    CI: 'Ivory Coast', CV: 'Cape Verde', TR: 'Turkey', CZ: 'Czech Republic', MM: 'Burma',
    TL: 'East Timor', SZ: 'Swaziland', MK: 'Macedonia',
    CD: 'Democratic Republic of the Congo', CG: 'Congo-Brazzaville',
  };

  const COUNTRIES = RAW.map(([iso2, iso3, name, continent, micro, aliases]) =>
    ({ iso2, iso3, name, continent, micro: micro || null, aliases: aliases || [], alt: ALT_NAME[iso2] || '' }));
  const BY_ISO2 = new Map(COUNTRIES.map(c => [c.iso2, c]));
  const BY_ISO3 = new Map(COUNTRIES.map(c => [c.iso3, c]));

  const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
  const BY_NAME = new Map();
  for (const c of COUNTRIES) {
    BY_NAME.set(norm(c.name), c);
    for (const a of c.aliases) BY_NAME.set(norm(a), c);
  }

  // Natural Earth uses a few codes of its own for pieces of UN member states
  const A3_OVERRIDE = { SOL: 'SO' /* Somaliland */, CYN: 'CY' /* Northern Cyprus */ };

  const KEYS_A2 = ['ISO_A2_EH', 'ISO_A2', 'iso_a2', 'ISO3166-1-Alpha-2', 'cca2', 'alpha2', 'iso2'];
  const KEYS_A3 = ['ISO_A3_EH', 'ADM0_A3', 'ISO_A3', 'iso_a3', 'ISO3166-1-Alpha-3', 'cca3', 'alpha3', 'iso3'];
  const KEYS_NAME = ['NAME', 'name', 'ADMIN', 'admin', 'NAME_LONG', 'name_long', 'NAME_EN', 'COUNTRY', 'country'];

  // Returns the ISO-2 code of the UN member state a GeoJSON feature belongs to, or null
  function resolveIso(feature) {
    const p = feature.properties || {};
    for (const k of KEYS_A2) {
      const v = p[k];
      if (typeof v === 'string' && BY_ISO2.has(v.toUpperCase())) return v.toUpperCase();
    }
    const a3s = KEYS_A3.map(k => p[k]).concat([feature.id]).filter(v => typeof v === 'string').map(v => v.toUpperCase());
    for (const v of a3s) if (A3_OVERRIDE[v]) return A3_OVERRIDE[v];
    for (const v of a3s) if (BY_ISO3.has(v)) return BY_ISO3.get(v).iso2;
    for (const k of KEYS_NAME) {
      if (typeof p[k] === 'string') {
        const c = BY_NAME.get(norm(p[k]));
        if (c) return c.iso2;
      }
    }
    return null;
  }

  /* =====================================================================
     2. Regions
     ===================================================================== */
  const REGIONS = [
    { key: 'world', label: 'World', test: () => true, box: null },
    { key: 'AF', label: 'Africa', test: c => c.continent === 'AF', box: [-20, -36, 52, 38] },
    { key: 'AS', label: 'Asia', test: c => c.continent === 'AS', box: [25, -11, 146, 56] },
    { key: 'EU', label: 'Europe', test: c => c.continent === 'EU', box: [-25, 34, 62, 72] },
    { key: 'NA', label: 'North America', test: c => c.continent === 'NA', box: [-170, 5, -50, 74] },
    { key: 'SA', label: 'South America', test: c => c.continent === 'SA', box: [-84, -56, -33, 14] },
    { key: 'OC', label: 'Oceania', test: c => c.continent === 'OC', box: [-180, -50, 180, 22] },
  ];

  /* =====================================================================
     3. Small helpers
     ===================================================================== */
  const $ = id => document.getElementById(id);
  const NS = 'http://www.w3.org/2000/svg';
  const svg = $('map');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function mk(tag, attrs, parent) {
    const n = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const fmtTime = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const flagUrl = iso => `assets/flags/${iso.toLowerCase()}.png`;

  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } },
  };

  /* =====================================================================
     4. Projection (Natural Earth) into a 1000-unit-wide plane
     ===================================================================== */
  const D2R = Math.PI / 180;
  const SCALE = 1000 / (2 * Math.PI * 0.8707);
  function project(lon, lat) {
    const l = lon * D2R, p = lat * D2R, p2 = p * p, p4 = p2 * p2;
    const x = l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4)));
    const y = p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)));
    return [x * SCALE, -y * SCALE];
  }
  const WORLD_HALF_H = Math.abs(project(0, 90)[1]);
  const WORLD = { minx: -500, maxx: 500, miny: -WORLD_HALF_H, maxy: WORLD_HALF_H };
  const r3 = n => Math.round(n * 1000) / 1000;

  /* =====================================================================
     5. Map layers
     ===================================================================== */
  const gBase = mk('g', null, svg);
  const gNeutral = mk('g', null, svg);
  const gCountries = mk('g', null, svg);
  const gDots = mk('g', null, svg);

  (function drawSphereAndGraticule() {
    const pts = [];
    for (let lat = -90; lat <= 90; lat += 2) pts.push(project(-180, lat));
    for (let lat = 90; lat >= -90; lat -= 2) pts.push(project(180, lat));
    mk('path', { class: 'sphere', d: 'M' + pts.map(p => `${r3(p[0])},${r3(p[1])}`).join('L') + 'Z' }, gBase);

    let d = '';
    for (let lon = -180; lon <= 180; lon += 30) {
      for (let lat = -90; lat <= 90; lat += 5) {
        const p = project(lon, lat);
        d += (lat === -90 ? 'M' : 'L') + r3(p[0]) + ',' + r3(p[1]);
      }
    }
    for (let lat = -60; lat <= 60; lat += 30) {
      for (let lon = -180; lon <= 180; lon += 5) {
        const p = project(lon, lat);
        d += (lon === -180 ? 'M' : 'L') + r3(p[0]) + ',' + r3(p[1]);
      }
    }
    mk('path', { class: 'graticule', d }, gBase);
  })();

  /* =====================================================================
     6. Build the countries from GeoJSON
     ===================================================================== */
  const reg = new Map();        // iso2 -> { c, paths[], polys[], box, anchor, dot }
  const dotList = [];
  let playable = [];            // countries that can actually be asked (have geometry or a marker)
  let missingGeometry = [];

  function ringToPath(ring, info) {
    let d = '';
    let minx = Infinity, miny = Infinity, maxx = -Infinity, maxy = -Infinity;
    for (let i = 0; i < ring.length; i++) {
      const pt = project(ring[i][0], ring[i][1]);
      const x = r3(pt[0]), y = r3(pt[1]);
      d += (i ? 'L' : 'M') + x + ' ' + y;
      if (info) {
        if (x < minx) minx = x; if (x > maxx) maxx = x;
        if (y < miny) miny = y; if (y > maxy) maxy = y;
      }
    }
    if (info) Object.assign(info, { minx, miny, maxx, maxy, area: (maxx - minx) * (maxy - miny) });
    return d + 'Z';
  }

  // Bounding box of a country's main landmass cluster (ignores far-away territories)
  function mainCluster(polys) {
    if (!polys.length) return null;
    const sorted = polys.slice().sort((a, b) => b.area - a.area);
    let box = { minx: sorted[0].minx, miny: sorted[0].miny, maxx: sorted[0].maxx, maxy: sorted[0].maxy };
    const minArea = sorted[0].area * 0.02;
    const used = new Set([0]);
    let changed = true;
    while (changed) {
      changed = false;
      const dim = Math.max(box.maxx - box.minx, box.maxy - box.miny, 1);
      for (let i = 1; i < sorted.length; i++) {
        if (used.has(i)) continue;
        const p = sorted[i];
        if (p.area < minArea) continue;
        const gx = Math.max(0, p.minx - box.maxx, box.minx - p.maxx);
        const gy = Math.max(0, p.miny - box.maxy, box.miny - p.maxy);
        if (Math.hypot(gx, gy) <= 0.6 * dim) {
          used.add(i);
          box = { minx: Math.min(box.minx, p.minx), miny: Math.min(box.miny, p.miny),
                  maxx: Math.max(box.maxx, p.maxx), maxy: Math.max(box.maxy, p.maxy) };
          changed = true;
        }
      }
    }
    return box;
  }

  function buildMap(geo) {
    const features = Array.isArray(geo) ? geo : (geo && geo.features) || [];
    if (!features.length) throw new Error('No features found in the map data.');

    for (const c of COUNTRIES) reg.set(c.iso2, { c, paths: [], polys: [], box: null, anchor: null, dot: null });

    for (const f of features) {
      const g = f.geometry;
      if (!g || (g.type !== 'Polygon' && g.type !== 'MultiPolygon')) continue;
      const iso = resolveIso(f);
      const polygons = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
      const entry = iso ? reg.get(iso) : null;
      let d = '';
      for (const poly of polygons) {
        poly.forEach((ring, i) => {
          if (ring.length < 3) return;
          const info = i === 0 && entry ? {} : null;
          d += ringToPath(ring, info);
          if (info) entry.polys.push(info);
        });
      }
      if (!d) continue;
      if (entry) {
        const p = mk('path', { class: 'country', d, 'data-iso': iso }, gCountries);
        entry.paths.push(p);
      } else {
        mk('path', { class: 'country neutral', d }, gNeutral);
      }
    }

    playable = [];
    missingGeometry = [];
    for (const e of reg.values()) {
      e.box = mainCluster(e.polys);
      if (e.c.micro) e.anchor = project(e.c.micro[0], e.c.micro[1]);
      else if (e.box) e.anchor = [(e.box.minx + e.box.maxx) / 2, (e.box.miny + e.box.maxy) / 2];
      if (e.box || e.anchor) playable.push(e.c);
      if (!e.box) missingGeometry.push(e.c);

      // Small or missing countries get a dot, which is also an easier click target
      const size = e.box ? Math.max(e.box.maxx - e.box.minx, e.box.maxy - e.box.miny) : 0;
      if (e.anchor && DOT_COUNTRIES.has(e.c.iso2)) {
        const g = mk('g', { class: 'dot-g', 'data-iso': e.c.iso2 }, gDots);
        const hit = mk('circle', { class: 'hit', cx: e.anchor[0], cy: e.anchor[1], r: 1 }, g);
        const ring = mk('circle', { class: 'ring', cx: e.anchor[0], cy: e.anchor[1], r: 1 }, g);
        const dot = mk('circle', { class: 'dot', cx: e.anchor[0], cy: e.anchor[1], r: 1 }, g);
        e.dot = { g, hit, ring, dot, size, always: !e.box };
        dotList.push(e.dot);
      }
    }
    updateDots();
  }

  function updateDots() {
    for (const d of dotList) {
      d.hit.setAttribute('r', 13 / view.k);
      d.ring.setAttribute('r', 11 / view.k);
      d.dot.setAttribute('r', 4.5 / view.k);
    }
  }

  /* =====================================================================
     7. View: zoom, pan, animation
     ===================================================================== */
  const view = { cx: 0, cy: 0, k: 1 };
  let W = 1, H = 1, minK = 1, maxK = 100;
  let animId = null;

  function measure() {
    const r = svg.getBoundingClientRect();
    W = Math.max(1, r.width);
    H = Math.max(1, r.height);
    minK = Math.min(W / (WORLD.maxx - WORLD.minx), H / (WORLD.maxy - WORLD.miny)) * 0.94;
    maxK = minK * 140;
  }

  function constrain() {
    view.k = clamp(view.k, minK, maxK);
    const hw = W / (2 * view.k), hh = H / (2 * view.k);
    view.cx = (WORLD.maxx - WORLD.minx <= 2 * hw) ? 0 : clamp(view.cx, WORLD.minx + hw, WORLD.maxx - hw);
    view.cy = (WORLD.maxy - WORLD.miny <= 2 * hh) ? 0 : clamp(view.cy, WORLD.miny + hh, WORLD.maxy - hh);
  }

  function applyView() {
    constrain();
    const w = W / view.k, h = H / view.k;
    svg.setAttribute('viewBox', `${view.cx - w / 2} ${view.cy - h / 2} ${w} ${h}`);
    updateDots();
  }

  function cancelAnim() { if (animId) { cancelAnimationFrame(animId); animId = null; } }

  function animateTo(t, ms = 700) {
    cancelAnim();
    const target = { cx: t.cx, cy: t.cy, k: clamp(t.k, minK, maxK) };
    if (reducedMotion || ms <= 0) { Object.assign(view, target); applyView(); return; }
    const s = { ...view };
    const t0 = performance.now();
    const step = now => {
      const p = clamp((now - t0) / ms, 0, 1), e = ease(p);
      view.k = Math.exp(lerp(Math.log(s.k), Math.log(target.k), e));
      view.cx = lerp(s.cx, target.cx, e);
      view.cy = lerp(s.cy, target.cy, e);
      applyView();
      animId = p < 1 ? requestAnimationFrame(step) : null;
    };
    animId = requestAnimationFrame(step);
  }

  function zoomAt(px, py, newK) {
    const k2 = clamp(newK, minK, maxK);
    const wx = view.cx + (px - W / 2) / view.k;
    const wy = view.cy + (py - H / 2) / view.k;
    view.k = k2;
    view.cx = wx - (px - W / 2) / k2;
    view.cy = wy - (py - H / 2) / k2;
    applyView();
  }

  function fitBox(minx, miny, maxx, maxy, minSpan = 0, pad = 1.15) {
    const spanX = Math.max((maxx - minx) * pad, minSpan);
    const spanY = Math.max((maxy - miny) * pad, minSpan * (H / W));
    return { cx: (minx + maxx) / 2, cy: (miny + maxy) / 2, k: Math.min(W / spanX, H / spanY) };
  }

  function worldView() { return { cx: 0, cy: 0, k: minK }; }

  function regionView(region) {
    if (!region || !region.box) return worldView();
    const [w, s, e, n] = region.box;
    const pts = [];
    for (const lon of [w, (w + e) / 2, e]) for (const lat of [s, (s + n) / 2, n]) pts.push(project(lon, lat));
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    return fitBox(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys));
  }

  function focusView(iso) {
    const e = reg.get(iso);
    if (!e) return worldView();
    if (e.box) return fitBox(e.box.minx, e.box.miny, e.box.maxx, e.box.maxy, 90, 1.7);
    return fitBox(e.anchor[0], e.anchor[1], e.anchor[0], e.anchor[1], 90);
  }

  /* ----- pointer, wheel, touch ----- */
  const pointers = new Map();
  let drag = null, pinch = null, gestureMoved = false;

  function localPoint(e) {
    const r = svg.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  }

  svg.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    cancelAnim();
    svg.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
      drag = { sx: e.clientX, sy: e.clientY, cx: view.cx, cy: view.cy };
      gestureMoved = false;
    } else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const r = svg.getBoundingClientRect();
      const mx = (a.x + b.x) / 2 - r.left, my = (a.y + b.y) / 2 - r.top;
      pinch = {
        d0: Math.hypot(a.x - b.x, a.y - b.y) || 1,
        k0: view.k,
        wx: view.cx + (mx - W / 2) / view.k,
        wy: view.cy + (my - H / 2) / view.k,
      };
      drag = null;
      gestureMoved = true;
    }
  });

  svg.addEventListener('pointermove', e => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && pointers.size >= 2) {
      const [a, b] = [...pointers.values()];
      const r = svg.getBoundingClientRect();
      const mx = (a.x + b.x) / 2 - r.left, my = (a.y + b.y) / 2 - r.top;
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      view.k = clamp(pinch.k0 * d / pinch.d0, minK, maxK);
      view.cx = pinch.wx - (mx - W / 2) / view.k;
      view.cy = pinch.wy - (my - H / 2) / view.k;
      applyView();
    } else if (drag) {
      const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
      if (!gestureMoved && Math.hypot(dx, dy) > 5) {
        gestureMoved = true;
        svg.classList.add('dragging');
      }
      if (gestureMoved) {
        view.cx = drag.cx - dx / view.k;
        view.cy = drag.cy - dy / view.k;
        applyView();
      }
    }
  });

  function endPointer(e, cancelled) {
    if (!pointers.has(e.pointerId)) return;
    const wasSingleTap = pointers.size === 1 && drag && !gestureMoved && !cancelled;
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
    if (pointers.size === 0) { drag = null; svg.classList.remove('dragging'); }
    if (wasSingleTap) handleMapClick(e.clientX, e.clientY);
  }
  svg.addEventListener('pointerup', e => endPointer(e, false));
  svg.addEventListener('pointercancel', e => endPointer(e, true));

  svg.addEventListener('wheel', e => {
    e.preventDefault();
    cancelAnim();
    const unit = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1;
    const [px, py] = localPoint(e);
    zoomAt(px, py, view.k * Math.exp(-e.deltaY * unit * 0.0016));
  }, { passive: false });

  function zoomBy(f) { animateTo({ cx: view.cx, cy: view.cy, k: view.k * f }, 260); }
  $('btn-zoom-in').addEventListener('click', () => zoomBy(1.8));
  $('btn-zoom-out').addEventListener('click', () => zoomBy(1 / 1.8));
  $('btn-zoom-reset').addEventListener('click', () => animateTo(game.active ? currentRegionView() : worldView(), 500));

  window.addEventListener('keydown', e => {
    if (e.target.closest && e.target.closest('input, textarea')) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const panStep = 0.18;
    switch (e.key) {
      case '+': case '=': zoomBy(1.6); break;
      case '-': case '_': zoomBy(1 / 1.6); break;
      case '0': animateTo(game.active ? currentRegionView() : worldView(), 500); break;
      case 'ArrowLeft':  animateTo({ ...view, cx: view.cx - (W * panStep) / view.k }, 200); break;
      case 'ArrowRight': animateTo({ ...view, cx: view.cx + (W * panStep) / view.k }, 200); break;
      case 'ArrowUp':    animateTo({ ...view, cy: view.cy - (H * panStep) / view.k }, 200); break;
      case 'ArrowDown':  animateTo({ ...view, cy: view.cy + (H * panStep) / view.k }, 200); break;
      case 's': case 'S': if (game.active && !game.locked) skip(); break;
      default: return;
    }
    e.preventDefault();
  });

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { measure(); applyView(); }, 60);
  });

  /* =====================================================================
     8. Game
     ===================================================================== */
  const game = {
    active: false, locked: false, region: null, queue: [], index: 0, current: null,
    tries: 3, score: 0, streak: 0, bestStreak: 0, results: new Map(),
    t0: 0, timer: null, token: 0, timeouts: [],
  };
  let selectedRegion = 'world';
  let flagOnly = !!store.get('findflag.flagonly');
  let lastMode = null;      // what "Play again" should repeat

  const ui = {
    prompt: $('prompt'), stats: $('stats'), legend: $('legend'), flag: $('flag'),
    name: $('country-name'), alt: $('country-alt'), label: $('prompt-label'), pips: [...document.querySelectorAll('.pip')],
    progress: $('st-progress'), score: $('st-score'), streak: $('st-streak'), time: $('st-time'),
    toast: $('toast'),
  };

  function later(fn, ms) {
    const id = setTimeout(() => { game.timeouts = game.timeouts.filter(x => x !== id); fn(); }, ms);
    game.timeouts.push(id);
  }

  let toastTimer = null;
  function toast(msg, kind = '', ms = 2200) {
    ui.toast.textContent = msg;
    ui.toast.className = 'show ' + kind;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { ui.toast.className = ''; }, ms);
  }

  function setState(iso, state) {
    const e = reg.get(iso);
    if (!e) return;
    const els = e.paths.concat(e.dot ? [e.dot.g] : []);
    for (const n of els) {
      n.classList.remove('ok', 'ok2', 'miss', 'revealed');
      if (state) n.classList.add(state);
    }
  }
  function pulse(iso, cls, ms = 750) {
    const e = reg.get(iso);
    if (!e) return;
    const els = e.paths.concat(e.dot ? [e.dot.g] : []);
    for (const n of els) {
      n.classList.remove(cls);
      void n.getBoundingClientRect(); // restart animation
      n.classList.add(cls);
    }
    setTimeout(() => els.forEach(n => n.classList.remove(cls)), ms);
  }

  function resetMapState(inRound) {
    for (const e of reg.values()) {
      const out = inRound && !inRound.has(e.c.iso2);
      for (const n of e.paths.concat(e.dot ? [e.dot.g] : [])) {
        n.classList.remove('ok', 'ok2', 'miss', 'revealed', 'wrong', 'right');
        n.classList.toggle('out', !!out);
      }
    }
  }

  function currentRegionView() {
    return game.region && game.region.box ? regionView(game.region) : worldView();
  }

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startGame(mode) {
    lastMode = mode;
    const pool = mode.list
      ? mode.list.map(iso => BY_ISO2.get(iso)).filter(c => playable.includes(c))
      : playable.filter(c => mode.region.test(c));
    if (!pool.length) return;

    game.token++;
    game.timeouts.forEach(clearTimeout);
    game.timeouts = [];
    clearInterval(game.timer);

    Object.assign(game, {
      active: true, locked: false, region: mode.region, mode,
      queue: shuffle(pool.map(c => c.iso2)), index: 0, current: null,
      tries: 3, score: 0, streak: 0, bestStreak: 0, results: new Map(), t0: performance.now(),
      flagOnly,
    });

    resetMapState(new Set(game.queue));
    showOverlay(null);
    ui.prompt.hidden = false;
    ui.stats.hidden = false;
    ui.legend.hidden = false;
    animateTo(mode.list ? worldView() : regionView(mode.region), 800);

    game.timer = setInterval(() => { ui.time.textContent = fmtTime((performance.now() - game.t0) / 1000); }, 500);
    nextQuestion();
  }

  function updateHud() {
    ui.progress.textContent = `${game.results.size} / ${game.queue.length}`;
    ui.score.textContent = game.score;
    ui.streak.textContent = game.streak;
    ui.time.textContent = fmtTime((performance.now() - game.t0) / 1000);
    ui.pips.forEach((p, i) => p.classList.toggle('spent', i >= game.tries));
  }

  function nextQuestion() {
    if (game.index >= game.queue.length) return finish();
    const iso = game.queue[game.index++];
    const c = BY_ISO2.get(iso);
    game.current = iso;
    game.tries = 3;
    game.locked = false;
    ui.flag.src = flagUrl(iso);
    if (game.flagOnly) {
      ui.flag.alt = 'Flag to identify';
      ui.label.textContent = 'Which country has this flag?';
      ui.name.textContent = 'Name this flag';
      ui.alt.textContent = '';
      ui.alt.style.visibility = 'hidden';
    } else {
      showName(iso);
    }
    updateHud();
    // preload the next flag so it appears instantly
    const upcoming = game.queue[game.index];
    if (upcoming) new Image().src = flagUrl(upcoming);
  }

  // Shows the country's name in the prompt (used straight away in normal mode, after answering in flag-only mode)
  function showName(iso) {
    const c = BY_ISO2.get(iso);
    ui.flag.alt = `Flag of ${c.name}`;
    ui.label.textContent = 'Where is this country?';
    ui.name.textContent = c.name;
    ui.alt.textContent = c.alt ? `also: ${c.alt}` : '';
    ui.alt.style.visibility = c.alt ? 'visible' : 'hidden';
  }

  function handleMapClick(x, y) {
    const hit = document.elementFromPoint(x, y);
    if (!hit) return;
    const node = hit.closest ? hit.closest('[data-iso], .country, .sphere') : null;
    if (!node || !game.active || game.locked) return;
    const iso = node.getAttribute('data-iso');
    if (!iso) {
      if (node.classList.contains('neutral')) toast('That place isn’t one of the 193 UN member states.', '', 1800);
      return;
    }
    answer(iso);
  }

  function answer(iso) {
    const token = game.token;
    if (iso === game.current) {
      const pts = game.tries;                 // 3, 2 or 1
      game.score += pts;
      game.streak = pts === 3 ? game.streak + 1 : 0;
      game.bestStreak = Math.max(game.bestStreak, game.streak);
      game.results.set(iso, pts === 3 ? 'ok' : 'ok2');
      setState(iso, pts === 3 ? 'ok' : 'ok2');
      pulse(iso, 'right', 650);
      if (game.flagOnly) { showName(iso); ui.label.textContent = 'Correct. This is'; }
      toast(`Correct, +${pts}`, 'good', 900);
      game.locked = true;
      updateHud();
      later(() => { if (token === game.token) nextQuestion(); }, 750);
    } else {
      game.tries--;
      game.streak = 0;
      pulse(iso, 'wrong', 750);
      const name = BY_ISO2.get(iso).name;
      if (game.tries > 0) {
        toast(`That’s ${name}. ${game.tries} ${game.tries === 1 ? 'try' : 'tries'} left.`, 'bad');
        updateHud();
      } else {
        reveal(`That’s ${name}. It’s ${BY_ISO2.get(game.current).name}.`);
      }
    }
  }

  function skip() { game.tries = 0; reveal(`It’s ${BY_ISO2.get(game.current).name}.`); }

  function reveal(message) {
    const token = game.token;
    const iso = game.current;
    game.locked = true;
    game.tries = 0;
    game.results.set(iso, 'miss');
    setState(iso, 'miss');
    const e = reg.get(iso);
    for (const n of e.paths.concat(e.dot ? [e.dot.g] : [])) n.classList.add('revealed');
    updateHud();
    if (game.flagOnly) { showName(iso); ui.label.textContent = 'This flag belongs to'; }
    toast(message, 'bad', 2600);
    animateTo(focusView(iso), 900);
    later(() => {
      if (token !== game.token) return;
      for (const n of e.paths.concat(e.dot ? [e.dot.g] : [])) n.classList.remove('revealed');
      animateTo(currentRegionView(), 800);
      nextQuestion();
    }, 2900);
  }

  function finish() {
    game.active = false;
    clearInterval(game.timer);
    const secs = (performance.now() - game.t0) / 1000;
    const total = game.queue.length;
    const max = total * 3;
    const missed = game.queue.filter(i => game.results.get(i) === 'miss');
    const first = game.queue.filter(i => game.results.get(i) === 'ok').length;

    ui.prompt.hidden = true;
    ui.stats.hidden = true;
    ui.legend.hidden = true;

    $('end-title').textContent = missed.length === 0 ? 'Perfect round' : 'Round complete';
    $('end-score').textContent = game.score;
    $('end-max').textContent = max;
    $('end-first').textContent = `${first} of ${total}`;
    $('end-missed').textContent = missed.length;
    $('end-streak').textContent = game.bestStreak;
    $('end-time').textContent = fmtTime(secs);

    let bestText = '';
    if (!game.mode.list) {
      const key = bestKey(game.region.key, game.flagOnly);
      const prev = store.get(key);
      if (!prev || game.score > prev.score) {
        store.set(key, { score: game.score, max });
        bestText = prev ? `New best for ${bestLabel(game.region, game.flagOnly)}. The old one was ${prev.score}.` : `First score saved for ${bestLabel(game.region, game.flagOnly)}.`;
      } else {
        bestText = `Your best for ${bestLabel(game.region, game.flagOnly)} is ${prev.score} of ${prev.max}.`;
      }
    }
    $('end-best').textContent = bestText;

    const list = $('missed-list');
    list.textContent = '';
    for (const iso of missed) {
      const c = BY_ISO2.get(iso);
      const li = document.createElement('li');
      const img = document.createElement('img');
      img.src = flagUrl(iso); img.alt = '';
      li.append(img, document.createTextNode(c.name));
      list.appendChild(li);
    }
    $('missed-block').hidden = missed.length === 0;
    const retry = $('btn-retry-missed');
    retry.hidden = missed.length === 0;
    retry.onclick = () => startGame({ region: { key: 'missed', label: 'Missed countries', box: null, test: () => true }, list: missed });

    animateTo(worldView(), 700);
    showOverlay('overlay-end');
  }

  /* =====================================================================
     9. Screens
     ===================================================================== */
  function showOverlay(id) {
    for (const o of document.querySelectorAll('.overlay')) o.hidden = o.id !== id;
    if (id) {
      const focusTarget = document.querySelector(`#${id} .btn.primary`);
      if (focusTarget) focusTarget.focus({ preventScroll: true });
    }
  }

  function renderRegionPicker() {
    const box = $('region-list');
    box.textContent = '';
    for (const r of REGIONS) {
      const n = playable.filter(r.test).length;
      const id = 'region-' + r.key;
      const input = document.createElement('input');
      input.type = 'radio'; input.name = 'region'; input.id = id; input.value = r.key;
      input.checked = r.key === selectedRegion;
      input.addEventListener('change', () => { selectedRegion = r.key; showBest(); });
      const label = document.createElement('label');
      label.htmlFor = id;
      label.append(document.createTextNode(r.label + ' '));
      const small = document.createElement('small');
      small.textContent = n;
      label.appendChild(small);
      box.append(input, label);
    }
    showBest();
  }

  const bestKey = (region, fo) => 'findflag.best.' + region + (fo ? '.flag' : '');
  const bestLabel = (r, fo) => r.label + (fo ? ' (flag only)' : '');

  function showBest() {
    const r = REGIONS.find(x => x.key === selectedRegion);
    const b = store.get(bestKey(r.key, flagOnly));
    $('best-line').textContent = b ? `Your best for ${bestLabel(r, flagOnly)}: ${b.score} of ${b.max} points.` : '';
  }

  function showStart() {
    renderRegionPicker();
    const note = $('data-note');
    if (missingGeometry.length) {
      const dots = missingGeometry.filter(c => c.micro);
      const dropped = missingGeometry.filter(c => !c.micro);
      const parts = [];
      if (dots.length) parts.push(`${dots.length} tiny island countries aren’t in the border data, so they appear as dots.`);
      if (dropped.length) parts.push(`${dropped.length} countries have no borders in the map data and are left out of the quiz: ${dropped.map(c => c.name).join(', ')}.`);
      note.hidden = false;
      note.textContent = parts.join(' ');
    } else {
      note.hidden = true;
    }
    showOverlay('overlay-start');
  }

  const flagOnlyBox = $('opt-flagonly');
  flagOnlyBox.checked = flagOnly;
  flagOnlyBox.addEventListener('change', () => {
    flagOnly = flagOnlyBox.checked;
    store.set('findflag.flagonly', flagOnly);
    showBest();
  });

  $('btn-start').addEventListener('click', () => {
    startGame({ region: REGIONS.find(r => r.key === selectedRegion) });
  });
  $('btn-skip').addEventListener('click', () => { if (game.active && !game.locked) skip(); });
  $('btn-again').addEventListener('click', () => startGame(lastMode));
  $('btn-menu').addEventListener('click', () => {
    resetMapState(null);
    animateTo(worldView(), 600);
    showStart();
  });

  /* ----- Map data loading ----- */
  function boot(geo) {
    buildMap(geo);
    measure();
    Object.assign(view, worldView());
    applyView();
    showStart();
  }

  function loadFromText(text) {
    const err = $('data-error');
    try {
      // accept either raw GeoJSON or a countries.js file
      const m = text.match(/^\s*(?:window\.WORLD_GEOJSON\s*=\s*)?([\s\S]*?);?\s*$/);
      const geo = JSON.parse(m ? m[1] : text);
      err.hidden = true;
      boot(geo);
    } catch (e) {
      err.hidden = false;
      err.textContent = 'That file couldn’t be read as a GeoJSON world map. ' + e.message;
    }
  }

  function setupFilePicker() {
    const input = $('file-input'), drop = $('file-drop');
    const read = file => { if (file) file.text().then(loadFromText); };
    input.addEventListener('change', () => read(input.files[0]));
    ['dragenter', 'dragover'].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.add('over'); }));
    ['dragleave', 'drop'].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.remove('over'); }));
    drop.addEventListener('drop', e => read(e.dataTransfer.files[0]));
  }

  measure();
  applyView();
  if (window.WORLD_GEOJSON) {
    try { boot(window.WORLD_GEOJSON); }
    catch (e) { console.error(e); showOverlay('overlay-data'); setupFilePicker(); }
  } else {
    showOverlay('overlay-data');
    setupFilePicker();
  }

  // Handy for testing in the browser console
  window.__findTheFlag = { game, reg, view, project };
})();
