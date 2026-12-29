const THEME_KEY = 'earthquake_dashboard_theme';
const DRAWER_BTN_TOP_KEY = 'earthquake_drawer_btn_top';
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
  charts: {},
  flowRafId: null
};

function isMobileViewport() {
  return window.innerWidth <= 680;
}

function isDrawerBreakpoint() {
  return window.innerWidth <= 768;
}

function hexToRgba(hex, alpha) {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = Number.parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function getThemePalette(theme) {
  if (theme === 'dark') {
    return {
      text: '#cbd5e1',
      grid: 'rgba(203, 213, 225, 0.12)',
      tooltipBg: '#0b1018',
      tooltipText: '#f8fafc',
      lineMain: '#5edfff',
      lineStrong: '#f59e0b',
      barColor: '#4ade80',
      depthColors: ['#34d399', '#d97706', '#94a3b8'],
      scatterColors: ['#34d399', '#f59e0b', '#cbd5e1'],
      pointBorder: '#172030',
      softShadow: 'rgba(0, 0, 0, 0.45)',
      highlight: 'rgba(255, 255, 255, 0.28)'
    };
  }
  return {
    text: '#334155',
    grid: 'rgba(15, 23, 42, 0.08)',
    tooltipBg: '#0f172a',
    tooltipText: '#f8fafc',
    lineMain: '#0f172a',
    lineStrong: '#d97706',
    barColor: '#007029',
    depthColors: ['#007029', '#9c5221', '#334155'],
    scatterColors: ['#007029', '#b45309', '#334155'],
    pointBorder: '#ffffff',
    softShadow: 'rgba(15, 23, 42, 0.18)',
    highlight: 'rgba(255, 255, 255, 0.42)'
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

function clampDrawerBtnTop(topPx) {
  const btn = document.getElementById('sidebarToggle');
  const btnH = btn ? btn.offsetHeight || 46 : 46;
  const minTop = 14;
  const maxTop = Math.max(minTop, window.innerHeight - btnH - 14);
  return Math.min(maxTop, Math.max(minTop, topPx));
}

function applyDrawerBtnTop(topPx) {
  const btn = document.getElementById('sidebarToggle');
  const clamped = clampDrawerBtnTop(topPx);
  if (btn) btn.style.top = `${clamped}px`;
  return clamped;
}

function setSidebarOpen(isOpen) {
  const drawer = document.getElementById('sidebarDrawer');
  const backdrop = document.getElementById('sidebarBackdrop');
  const toggleBtn = document.getElementById('sidebarToggle');

  const shouldOpen = Boolean(isOpen) && isDrawerBreakpoint();
  if (drawer) drawer.classList.toggle('is-open', shouldOpen);
  if (backdrop) backdrop.classList.toggle('is-open', shouldOpen);
  if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(shouldOpen));
  document.body.classList.toggle('drawer-open', shouldOpen);
  document.body.style.overflow = shouldOpen ? 'hidden' : '';
}

function initSidebarDrawer() {
  const toggleBtn = document.getElementById('sidebarToggle');
  const backdrop = document.getElementById('sidebarBackdrop');
  const drawer = document.getElementById('sidebarDrawer');

  const savedTop = Number.parseFloat(localStorage.getItem(DRAWER_BTN_TOP_KEY) || '');
  applyDrawerBtnTop(!Number.isNaN(savedTop) ? savedTop : 96);

  if (toggleBtn) {
    let isDown = false;
    let hasMoved = false;
    let startY = 0;
    let startTop = 96;
    let ignoreMouseUntil = 0;

    const getClientY = (e) => {
      if (e.touches && e.touches.length) return e.touches[0].clientY;
      if (e.changedTouches && e.changedTouches.length) return e.changedTouches[0].clientY;
      return e.clientY;
    };

    const onStart = (e) => {
      if (!isDrawerBreakpoint()) return;
      if (e.type === 'mousedown' && Date.now() < ignoreMouseUntil) return;

      isDown = true;
      hasMoved = false;
      startY = getClientY(e);
      startTop = toggleBtn.getBoundingClientRect().top;
      toggleBtn.classList.add('is-dragging');
    };

    const onMove = (e) => {
      if (!isDown || !isDrawerBreakpoint()) return;
      const deltaY = getClientY(e) - startY;
      if (Math.abs(deltaY) > 6) hasMoved = true;
      if (!hasMoved) return;
      if (e.cancelable) e.preventDefault();
      applyDrawerBtnTop(startTop + deltaY);
    };

    const onEnd = (e) => {
      if (!isDown) return;
      if (e.type === 'touchend' || e.type === 'touchcancel') {
        ignoreMouseUntil = Date.now() + 500;
        if (e.cancelable) e.preventDefault();
      }

      isDown = false;
      toggleBtn.classList.remove('is-dragging');

      if (hasMoved) {
        const currentTop = toggleBtn.getBoundingClientRect().top;
        localStorage.setItem(DRAWER_BTN_TOP_KEY, String(applyDrawerBtnTop(currentTop)));
        return;
      }

      const isOpen = drawer?.classList.contains('is-open');
      setSidebarOpen(!isOpen);
    };

    toggleBtn.addEventListener('mousedown', onStart);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onEnd);

    toggleBtn.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('touchend', onEnd, { passive: false });
    window.addEventListener('touchcancel', onEnd, { passive: false });
  }

  if (backdrop) {
    backdrop.addEventListener('click', () => setSidebarOpen(false));
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setSidebarOpen(false);
  });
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
  const duration = 800;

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

function updateFilterSummary(regionVal, magMin, depthVal, count) {
  const el = document.getElementById('filterActiveMeta');
  if (!el) return;

  const regionLabel = regionVal === 'ALL' ? 'Global' : regionVal;
  const depthLabel =
    depthVal === 'ALL' ? 'Semua kedalaman' : getDepthLabel(depthVal).split(' ')[0];

  el.textContent = `${count} data · ${regionLabel} · M ≥ ${magMin.toFixed(1)} · ${depthLabel}`;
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
  if (state.flowRafId) {
    cancelAnimationFrame(state.flowRafId);
    state.flowRafId = null;
  }
  Object.values(state.charts).forEach((ch) => {
    if (ch && typeof ch.destroy === 'function') ch.destroy();
  });
  state.charts = {};
}

// Plugin 3D soft tanpa sudut untuk Bar horizontal (capsule/cylinder shading)
const soft3DBarPlugin = {
  id: 'soft3DBarPlugin',
  beforeDatasetsDraw(chart, _args, opts) {
    const { ctx, chartArea } = chart;
    if (!chartArea) return;
    ctx.save();
    ctx.shadowColor = opts?.shadowColor || 'rgba(15, 23, 42, 0.18)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetX = 3;
    ctx.shadowOffsetY = 5;
  },
  afterDatasetsDraw(chart, _args, opts) {
    const { ctx } = chart;
    const meta = chart.getDatasetMeta(0);
    if (!meta || !meta.data) return;

    ctx.save();
    ctx.shadowColor = 'transparent';
    meta.data.forEach((bar) => {
      const { x, y, base, height } = bar;
      const left = Math.min(x, base);
      const width = Math.abs(x - base);
      if (width <= 1 || height <= 1) return;

      const grad = ctx.createLinearGradient(0, y - height / 2, 0, y + height / 2);
      grad.addColorStop(0, opts?.highlight || 'rgba(255,255,255,0.35)');
      grad.addColorStop(0.45, 'rgba(255,255,255,0.04)');
      grad.addColorStop(1, 'rgba(0,0,0,0.18)');

      ctx.beginPath();
      ctx.roundRect(left, y - height / 2, width, height, height / 2);
      ctx.fillStyle = grad;
      ctx.fill();
    });
    ctx.restore();
  }
};

// Plugin 3D soft tanpa sudut untuk Doughnut (soft bevel & shadow)
const soft3DDoughnutPlugin = {
  id: 'soft3DDoughnutPlugin',
  beforeDatasetsDraw(chart, _args, opts) {
    const { ctx } = chart;
    ctx.save();
    ctx.shadowColor = opts?.shadowColor || 'rgba(15, 23, 42, 0.22)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 9;
  },
  afterDatasetsDraw(chart, _args, opts) {
    const { ctx } = chart;
    const meta = chart.getDatasetMeta(0);
    if (!meta || !meta.data || !meta.data.length) return;

    const first = meta.data[0];
    const cx = first.x;
    const cy = first.y;
    const outerR = first.outerRadius;
    const innerR = first.innerRadius;

    ctx.save();
    ctx.shadowColor = 'transparent';

    const sheen = ctx.createRadialGradient(
      cx - outerR * 0.2,
      cy - outerR * 0.25,
      innerR * 0.85,
      cx,
      cy,
      outerR * 1.05
    );
    sheen.addColorStop(0, 'rgba(255, 255, 255, 0)');
    sheen.addColorStop(0.55, opts?.highlight || 'rgba(255, 255, 255, 0.14)');
    sheen.addColorStop(1, 'rgba(0, 0, 0, 0.18)');

    meta.data.forEach((arc) => {
      const props = arc.getProps(['startAngle', 'endAngle', 'innerRadius', 'outerRadius'], true);
      ctx.beginPath();
      ctx.arc(cx, cy, props.outerRadius, props.startAngle, props.endAngle, false);
      ctx.arc(cx, cy, props.innerRadius, props.endAngle, props.startAngle, true);
      ctx.closePath();
      ctx.fillStyle = sheen;
      ctx.fill();
    });

    ctx.restore();
  }
};

// Animasi garis mengalir dari kiri ke kanan (dari kosong -> penuh halus)
function startLineLeftToRightFlow(chart) {
  if (!chart) return;
  const duration = 1600;
  const startTime = performance.now();
  chart.$flowProgress = 0;

  function tick(now) {
    if (!state.charts.trend || state.charts.trend !== chart) return;
    const t = Math.min((now - startTime) / duration, 1);
    const eased = 1 - (1 - t) ** 1;
    chart.$flowProgress = eased;
    chart.draw();
    if (t < 1) {
      state.flowRafId = requestAnimationFrame(tick);
    } else {
      state.flowRafId = null;
    }
  }

  state.flowRafId = requestAnimationFrame(tick);
}

const lineFlowClipPlugin = {
  id: 'lineFlowClipPlugin',
  beforeDatasetsDraw(chart) {
    const area = chart.chartArea;
    if (!area) return;
    const progress = typeof chart.$flowProgress === 'number' ? chart.$flowProgress : 1;
    const clipWidth = Math.max(0, (area.right - area.left) * progress);

    chart.ctx.save();
    chart.ctx.beginPath();
    chart.ctx.rect(area.left - 2, area.top - 10, clipWidth + 4, area.bottom - area.top + 20);
    chart.ctx.clip();
  },
  afterDatasetsDraw(chart) {
    chart.ctx.restore();
  }
};

function renderCharts(records) {
  destroyCharts();
  const pal = getThemePalette(getCurrentTheme());
  const isMobile = isMobileViewport();

  // 1. Line Chart: Tren Harian (mengalir dari kiri ke kanan)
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
    const trendChart = new Chart(trendCtx, {
      type: 'line',
      data: {
        labels: dateLabels,
        datasets: [
          {
            label: 'Total Gempa (M ≥ 4.5)',
            data: dates.map((d) => byDate.get(d).total),
            borderColor: pal.lineMain,
            backgroundColor: hexToRgba(pal.lineMain, 0.14),
            borderWidth: 2.5,
            tension: 0.38,
            fill: true,
            pointRadius: isMobile ? 1.8 : 2.5,
            pointBorderColor: pal.pointBorder
          },
          {
            label: 'Gempa Kuat (M ≥ 5.0)',
            data: dates.map((d) => byDate.get(d).strong),
            borderColor: pal.lineStrong,
            backgroundColor: hexToRgba(pal.lineStrong, 0.1),
            borderWidth: 2.3,
            tension: 0.38,
            fill: true,
            pointRadius: isMobile ? 1.8 : 2.5,
            pointBorderColor: pal.pointBorder
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            labels: {
              color: pal.text,
              usePointStyle: true,
              boxWidth: isMobile ? 8 : 12,
              padding: isMobile ? 10 : 16,
              font: { size: isMobile ? 11 : 12 },
              generateLabels(chart) {
                const base = Chart.defaults.plugins.legend.labels.generateLabels(chart);
                const colors = [pal.lineMain, pal.lineStrong];
                return base.map((item, idx) => ({
                  ...item,
                  fillStyle: colors[idx] ?? item.fillStyle,
                  strokeStyle: colors[idx] ?? item.strokeStyle,
                  lineWidth: 2
                }));
              }
            }
          },
          tooltip: {
            backgroundColor: pal.tooltipBg,
            titleColor: pal.tooltipText,
            bodyColor: pal.tooltipText,
            callbacks: {
              labelColor(ctx) {
                const colors = [pal.lineMain, pal.lineStrong];
                const c = colors[ctx.datasetIndex] ?? ctx.dataset.borderColor;
                return {
                  borderColor: c,
                  backgroundColor: c
                };
              }
            }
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
      },
      plugins: [lineFlowClipPlugin]
    });
    state.charts.trend = trendChart;
    startLineLeftToRightFlow(trendChart);
  }

  // 2. Doughnut Chart: Kategori Kedalaman (3D soft tanpa sudut)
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
            borderColor: pal.pointBorder,
            borderWidth: 0,
            borderRadius: 10,
            spacing: 0,
            hoverOffset: 8
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '56%',
        plugins: {
          soft3DDoughnutPlugin: {
            shadowColor: pal.softShadow,
            highlight: pal.highlight
          },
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
      },
      plugins: [soft3DDoughnutPlugin]
    });
  }

  // 3. Bar Chart: Top 10 Wilayah (3D soft tanpa sudut)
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
            borderRadius: 4,
            borderSkipped: false,
            barPercentage: 0.72,
            categoryPercentage: 0.82
          }
        ]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          soft3DBarPlugin: {
            shadowColor: pal.softShadow,
            highlight: pal.highlight
          },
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
      },
      plugins: [soft3DBarPlugin]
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

  updateFilterSummary(regionVal, magMin, depthVal, state.filtered.length);
  updateKPIs(state.filtered, state.raw.length);
  renderCharts(state.filtered);
  renderTable(state.filtered, state.raw.length);
}

let resizeTimer = null;
let prevIsMobile = isMobileViewport();

function handleResize() {
  const toggleBtn = document.getElementById('sidebarToggle');

  if (!isDrawerBreakpoint()) {
    setSidebarOpen(false);
  } else if (toggleBtn) {
    applyDrawerBtnTop(toggleBtn.getBoundingClientRect().top);
  }

  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    const nowMobile = isMobileViewport();
    if (state.filtered.length && (nowMobile !== prevIsMobile || Object.keys(state.charts).length === 0)) {
      prevIsMobile = nowMobile;
      renderCharts(state.filtered);
    } else {
      Object.values(state.charts).forEach((ch) => {
        if (ch && typeof ch.resize === 'function') ch.resize();
      });
    }
  }, 180);
}

async function init() {
  initThemeToggle();
  initSidebarDrawer();

  state.raw = await loadDataset();
  populateRegionFilter(state.raw);

  ['regionFilter', 'magFilter', 'depthFilter'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('change', () => {
        applyFilters();
        if (isDrawerBreakpoint()) setSidebarOpen(false);
      });
    }
  });

  const resetBtn = document.getElementById('resetBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      document.getElementById('regionFilter').value = 'ALL';
      document.getElementById('magFilter').value = '4.5';
      document.getElementById('depthFilter').value = 'ALL';
      applyFilters();
      if (isDrawerBreakpoint()) setSidebarOpen(false);
    });
  }

  window.addEventListener('resize', handleResize);
  applyFilters();
}

document.addEventListener('DOMContentLoaded', init);