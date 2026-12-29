const THEME_KEY = 'earthquake_dashboard_theme';
const CSV_PATHS = ['../Dataset/4.5_month.csv', './Dataset/4.5_month.csv', 'DATASET/4.5_month.csv'];

const FALLBACK_DATA = [
  { time: '2026-11-30T03:07:41.000Z', place: '274 km ESE of Attu Station, Alaska', mag: 7.4, depth: 10.0 },
  { time: '2026-12-18T12:54:45.000Z', place: 'East of Hokkaido, Japan', mag: 7.1, depth: 79.7 },
  { time: '2026-11-30T13:35:59.000Z', place: '3 km S of Nueva Palestina, Mexico', mag: 6.8, depth: 127.0 },
  { time: '2026-11-28T13:15:07.000Z', place: '62 km NNW of Yelizovo, Russia', mag: 6.7, depth: 191.0 },
  { time: '2026-11-23T02:40:58.000Z', place: 'Vanuatu region', mag: 6.5, depth: 598.0 },
  { time: '2026-12-18T07:06:48.000Z', place: '76 km SSW of Ende, Indonesia', mag: 5.9, depth: 104.5 }
];

const state = {
  raw: [],
  filtered: [],
  charts: {}
};

function isMobileViewport() {
  return window.innerWidth <= 680;
}

function getThemePalette(theme) {
  if (theme === 'dark') {
    return {
      text: '#cbd5e1',
      grid: 'rgba(203, 213, 225, 0.12)',
      tooltipBg: '#0b1018',
      tooltipText: '#f8fafc',
      lineMain: '#e2c7a8',
      lineStrong: '#f59e0b',
      barColor: '#4ade80',
      depthColors: ['#34d399', '#d97706', '#94a3b8'],
      scatterColors: ['#34d399', '#f59e0b', '#cbd5e1'],
      pointBorder: '#172030'
    };
  }
  return {
    text: '#334155',
    grid: 'rgba(15, 23, 42, 0.08)',
    tooltipBg: '#0f172a',
    tooltipText: '#f8fafc',
    lineMain: '#4b3324',
    lineStrong: '#d97706',
    barColor: '#2d4a3e',
    depthColors: ['#2d4a3e', '#9c5221', '#334155'],
    scatterColors: ['#22c55e', '#b45309', '#334155'],
    pointBorder: '#ffffff'
  };
}

function getCurrentTheme() {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function setTheme(theme) {
  const normalized = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', normalized);
  localStorage.setItem(THEME_KEY, normalized);

  const toggle = document.getElementById('themeToggle');
  if (toggle) toggle.checked = normalized === 'dark';

  if (state.filtered.length) {
    renderCharts(state.filtered);
  }
}

function initThemeToggle() {
  const saved = localStorage.getItem(THEME_KEY);
  setTheme(saved === 'dark' ? 'dark' : 'light');

  const toggle = document.getElementById('themeToggle');
  if (toggle) {
    toggle.addEventListener('change', (e) => {
      setTheme(e.target.checked ? 'dark' : 'light');
    });
  }
}

function splitCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current);
  return result;
}

function extractRegion(place) {
  if (!place) return 'Unknown';
  const parts = place.split(',');
  return parts[parts.length - 1].trim() || place.trim();
}

function getDepthCategory(depth) {
  if (depth < 70) return 'shallow';
  if (depth <= 300) return 'intermediate';
  return 'deep';
}

function getDepthLabel(cat) {
  if (cat === 'shallow') return 'Dangkal (< 70 km)';
  if (cat === 'intermediate') return 'Menengah (70–300 km)';
  return 'Dalam (> 300 km)';
}

function parseCSVText(csvText) {
  const lines = csvText.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) return [];
  const headers = splitCSVLine(lines[0]).map((h) => h.trim());
  const idxTime = headers.indexOf('time');
  const idxDepth = headers.indexOf('depth');
  const idxMag = headers.indexOf('mag');
  const idxPlace = headers.indexOf('place');
  if (idxTime === -1 || idxMag === -1 || idxDepth === -1) return [];

  const records = [];
  for (let i = 1; i < lines.length; i += 1) {
    const cols = splitCSVLine(lines[i]);
    const mag = Number.parseFloat(cols[idxMag]);
    const depth = Number.parseFloat(cols[idxDepth]);
    const time = cols[idxTime];
    if (!time || Number.isNaN(mag) || Number.isNaN(depth)) continue;
    const place = idxPlace >= 0 ? cols[idxPlace].replace(/^"|"$/g, '') : 'Unknown';
    records.push({
      time,
      place,
      region: extractRegion(place),
      mag,
      depth,
      depthCat: getDepthCategory(depth)
    });
  }
  return records;
}

async function loadDataset() {
  for (const path of CSV_PATHS) {
    try {
      const res = await fetch(path, { cache: 'no-store' });
      if (!res.ok) continue;
      const text = await res.text();
      const parsed = parseCSVText(text);
      if (parsed.length > 0) return parsed;
    } catch (_) {
      // Coba path berikutnya
    }
  }
  return FALLBACK_DATA.map((d) => ({
    ...d,
    region: extractRegion(d.place),
    depthCat: getDepthCategory(d.depth)
  }));
}

function animateNumber(el, target, decimals = 0, suffix = '') {
  if (!el) return;
  const startVal = Number.parseFloat(el.dataset.val || '0') || 0;
  const startTime = performance.now();
  const duration = 450;

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - (1 - progress) ** 3;
    const current = startVal + (target - startVal) * eased;
    el.textContent = `${current.toFixed(decimals)}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.dataset.val = String(target);
    }
  }
  requestAnimationFrame(step);
}

function populateRegionFilter(records) {
  const select = document.getElementById('regionFilter');
  if (!select) return;
  const counts = new Map();
  records.forEach((r) => counts.set(r.region, (counts.get(r.region) || 0) + 1));
  const regions = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([k]) => k);

  select.innerHTML = '<option value="ALL">Semua Wilayah (Global)</option>';
  regions.forEach((region) => {
    const opt = document.createElement('option');
    opt.value = region;
    opt.textContent = region;
    select.appendChild(opt);
  });
}

function updateKPIs(records, totalAll) {
  const totalEl = document.getElementById('kpiTotal');
  const totalMetaEl = document.getElementById('kpiTotalMeta');
  const maxMagEl = document.getElementById('kpiMaxMag');
  const maxPlaceEl = document.getElementById('kpiMaxPlace');
  const avgMagEl = document.getElementById('kpiAvgMag');
  const avgDepthEl = document.getElementById('kpiAvgDepth');

  if (!records.length) {
    animateNumber(totalEl, 0, 0);
    if (totalMetaEl) totalMetaEl.textContent = 'Tidak ada data cocok dengan filter';
    if (maxMagEl) maxMagEl.textContent = '0.0 M';
    if (maxPlaceEl) maxPlaceEl.textContent = '-';
    if (avgMagEl) avgMagEl.textContent = '0.00 M';
    if (avgDepthEl) avgDepthEl.textContent = '0.0 km';
    return;
  }

  let maxRecord = records[0];
  let sumMag = 0;
  let sumDepth = 0;

  records.forEach((r) => {
    if (r.mag > maxRecord.mag) maxRecord = r;
    sumMag += r.mag;
    sumDepth += r.depth;
  });

  animateNumber(totalEl, records.length, 0);
  if (totalMetaEl) totalMetaEl.textContent = `Dari ${totalAll} data USGS`;
  if (maxMagEl) maxMagEl.textContent = `${maxRecord.mag.toFixed(1)} M`;
  if (maxPlaceEl) maxPlaceEl.textContent = maxRecord.place;
  if (avgMagEl) avgMagEl.textContent = `${(sumMag / records.length).toFixed(2)} M`;
  if (avgDepthEl) avgDepthEl.textContent = `${(sumDepth / records.length).toFixed(1)} km`;
}

function destroyCharts() {
  Object.values(state.charts).forEach((ch) => {
    if (ch && typeof ch.destroy === 'function') ch.destroy();
  });
  state.charts = {};
}

function renderCharts(records) {
  destroyCharts();
  const pal = getThemePalette(getCurrentTheme());
  const isMobile = isMobileViewport();

  // 1. Line Chart: Tren Harian
  const byDate = new Map();
  records.forEach((r) => {
    const key = r.time.slice(0, 10);
    const item = byDate.get(key) || { total: 0, strong: 0 };
    item.total += 1;
    if (r.mag >= 5.0) item.strong += 1;
    byDate.set(key, item);
  });
  const dates = [...byDate.keys()].sort();
  const dateLabels = dates.map((d) => `${d.slice(8, 10)}/${d.slice(5, 7)}`);

  const trendCtx = document.getElementById('trendChart');
  if (trendCtx) {
    state.charts.trend = new Chart(trendCtx, {
      type: 'line',
      data: {
        labels: dateLabels,
        datasets: [
          {
            label: 'Total Gempa (M ≥ 4.5)',
            data: dates.map((d) => byDate.get(d).total),
            borderColor: pal.lineMain,
            backgroundColor: pal.lineMain,
            borderWidth: 2.4,
            tension: 0.35,
            pointRadius: isMobile ? 1.8 : 2.5,
            pointBorderColor: pal.pointBorder
          },
          {
            label: 'Gempa Kuat (M ≥ 5.0)',
            data: dates.map((d) => byDate.get(d).strong),
            borderColor: pal.lineStrong,
            backgroundColor: pal.lineStrong,
            borderWidth: 2.2,
            tension: 0.35,
            pointRadius: isMobile ? 1.8 : 2.5,
            pointBorderColor: pal.pointBorder
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            labels: {
              color: pal.text,
              usePointStyle: true,
              boxWidth: isMobile ? 8 : 12,
              padding: isMobile ? 10 : 16,
              font: { size: isMobile ? 11 : 12 }
            }
          },
          tooltip: {
            backgroundColor: pal.tooltipBg,
            titleColor: pal.tooltipText,
            bodyColor: pal.tooltipText
          }
        },
        scales: {
          x: {
            ticks: {
              color: pal.text,
              maxRotation: isMobile ? 60 : 45,
              autoSkip: true,
              maxTicksLimit: isMobile ? 8 : 16,
              font: { size: isMobile ? 10 : 11 }
            },
            grid: { color: pal.grid }
          },
          y: {
            beginAtZero: true,
            ticks: { color: pal.text, font: { size: isMobile ? 10 : 11 } },
            grid: { color: pal.grid }
          }
        }
      }
    });
  }

  // 2. Doughnut Chart: Kategori Kedalaman
  const depthCounts = { shallow: 0, intermediate: 0, deep: 0 };
  records.forEach((r) => {
    depthCounts[r.depthCat] += 1;
  });

  const depthCtx = document.getElementById('depthChart');
  if (depthCtx) {
    state.charts.depth = new Chart(depthCtx, {
      type: 'doughnut',
      data: {
        labels: ['Dangkal (< 70 km)', 'Menengah (70–300 km)', 'Dalam (> 300 km)'],
        datasets: [
          {
            data: [depthCounts.shallow, depthCounts.intermediate, depthCounts.deep],
            backgroundColor: pal.depthColors,
            borderWidth: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '56%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: pal.text,
              padding: isMobile ? 10 : 14,
              font: { size: isMobile ? 11 : 12 }
            }
          },
          tooltip: {
            backgroundColor: pal.tooltipBg,
            titleColor: pal.tooltipText,
            bodyColor: pal.tooltipText
          }
        }
      }
    });
  }

  // 3. Bar Chart: Top 10 Wilayah
  const regionMap = new Map();
  records.forEach((r) => regionMap.set(r.region, (regionMap.get(r.region) || 0) + 1));
  const topRegions = [...regionMap.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);

  const regionCtx = document.getElementById('regionChart');
  if (regionCtx) {
    state.charts.region = new Chart(regionCtx, {
      type: 'bar',
      data: {
        labels: topRegions.map(([name]) => name),
        datasets: [
          {
            label: 'Jumlah Kejadian',
            data: topRegions.map(([, count]) => count),
            backgroundColor: pal.barColor,
            borderRadius: 6
          }
        ]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: pal.tooltipBg,
            titleColor: pal.tooltipText,
            bodyColor: pal.tooltipText
          }
        },
        scales: {
          x: {
            beginAtZero: true,
            ticks: { color: pal.text, font: { size: isMobile ? 10 : 11 } },
            grid: { color: pal.grid }
          },
          y: {
            ticks: { color: pal.text, font: { size: isMobile ? 10 : 11 } },
            grid: { display: false }
          }
        }
      }
    });
  }

  // 4. Scatter Plot: Kedalaman vs Magnitudo
  const byCat = {
    shallow: records.filter((r) => r.depthCat === 'shallow').map((r) => ({ x: r.depth, y: r.mag, place: r.place })),
    intermediate: records.filter((r) => r.depthCat === 'intermediate').map((r) => ({ x: r.depth, y: r.mag, place: r.place })),
    deep: records.filter((r) => r.depthCat === 'deep').map((r) => ({ x: r.depth, y: r.mag, place: r.place }))
  };

  const scatterCtx = document.getElementById('scatterChart');
  if (scatterCtx) {
    state.charts.scatter = new Chart(scatterCtx, {
      type: 'scatter',
      data: {
        datasets: [
          { label: 'Dangkal (< 70 km)', data: byCat.shallow, backgroundColor: pal.scatterColors[0] },
          { label: 'Menengah (70–300 km)', data: byCat.intermediate, backgroundColor: pal.scatterColors[1] },
          { label: 'Dalam (> 300 km)', data: byCat.deep, backgroundColor: pal.scatterColors[2] }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              color: pal.text,
              usePointStyle: true,
              boxWidth: isMobile ? 8 : 12,
              padding: isMobile ? 10 : 16,
              font: { size: isMobile ? 11 : 12 }
            }
          },
          tooltip: {
            backgroundColor: pal.tooltipBg,
            titleColor: pal.tooltipText,
            bodyColor: pal.tooltipText,
            callbacks: {
              label(ctx) {
                const raw = ctx.raw;
                return `${raw.place}: ${raw.y.toFixed(1)} M, ${raw.x.toFixed(1)} km`;
              }
            }
          }
        },
        scales: {
          x: {
            title: { display: !isMobile, text: 'Kedalaman Hiposenter (km)', color: pal.text },
            ticks: { color: pal.text, font: { size: isMobile ? 10 : 11 } },
            grid: { color: pal.grid }
          },
          y: {
            title: { display: !isMobile, text: 'Magnitudo (M)', color: pal.text },
            ticks: { color: pal.text, font: { size: isMobile ? 10 : 11 } },
            grid: { color: pal.grid }
          }
        }
      }
    });
  }
}

function renderTable(records, totalAll) {
  const tbody = document.getElementById('quakeTableBody');
  const badge = document.getElementById('tableCountBadge');
  if (!tbody) return;

  const sorted = [...records].sort((a, b) => b.mag - a.mag).slice(0, 10);
  if (badge) {
    badge.textContent = `Menampilkan ${sorted.length} dari ${totalAll}`;
  }

  if (!sorted.length) {
    tbody.innerHTML = '<tr><td colspan="5">Tidak ada data gempa yang sesuai filter.</td></tr>';
    return;
  }

  tbody.innerHTML = sorted
    .map((r) => {
      const badgeClass = r.mag >= 6.0 ? 'badge-high' : r.mag >= 5.0 ? 'badge-mid' : 'badge-low';
      const formattedTime = r.time.replace('T', ' ').replace('.000Z', '').slice(0, 19);
      return `
        <tr>
          <td>${formattedTime}</td>
          <td>${r.place}</td>
          <td><span class="badge-mag ${badgeClass}">${r.mag.toFixed(1)}</span></td>
          <td>${r.depth.toFixed(1)} km</td>
          <td>${getDepthLabel(r.depthCat)}</td>
        </tr>
      `;
    })
    .join('');
}

function applyFilters() {
  const regionVal = document.getElementById('regionFilter')?.value || 'ALL';
  const magMin = Number.parseFloat(document.getElementById('magFilter')?.value || '4.5') || 4.5;
  const depthVal = document.getElementById('depthFilter')?.value || 'ALL';

  state.filtered = state.raw.filter((r) => {
    if (regionVal !== 'ALL' && r.region !== regionVal) return false;
    if (r.mag < magMin) return false;
    if (depthVal !== 'ALL' && r.depthCat !== depthVal) return false;
    return true;
  });

  updateKPIs(state.filtered, state.raw.length);
  renderCharts(state.filtered);
  renderTable(state.filtered, state.raw.length);
}

let resizeTimer = null;
function handleResize() {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (state.filtered.length) {
      renderCharts(state.filtered);
    }
  }, 180);
}

async function init() {
  initThemeToggle();

  state.raw = await loadDataset();
  populateRegionFilter(state.raw);

  ['regionFilter', 'magFilter', 'depthFilter'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', applyFilters);
  });

  const resetBtn = document.getElementById('resetBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      document.getElementById('regionFilter').value = 'ALL';
      document.getElementById('magFilter').value = '4.5';
      document.getElementById('depthFilter').value = 'ALL';
      applyFilters();
    });
  }

  window.addEventListener('resize', handleResize);
  applyFilters();
}

document.addEventListener('DOMContentLoaded', init);