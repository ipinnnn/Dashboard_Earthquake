const FALLBACK_DATA = [];

const NEU_THEME = {
  surface: '#e6e8ec',
  text: '#232b26',
  muted: '#5c645e',
  grid: 'rgba(92, 100, 94, 0.18)',
  border: 'rgba(255, 255, 255, 0.88)',

  // Palet Bumi Gelap (anti-nabrak)
  lineMain: '#5c4033', // Cokelat kayu / kulit pohon
  lineMainFillTop: 'rgba(92, 64, 51, 0.28)',
  lineMainFillBot: 'rgba(92, 64, 51, 0.02)',

  lineStrong: '#c26d1f', // Ochre / tanah karat hangat
  lineStrongFillTop: 'rgba(194, 109, 31, 0.20)',
  lineStrongFillBot: 'rgba(194, 109, 31, 0.0)',

  barTop: '#5b725e', // Olive / daun tua terang (sisi atas balok)
  barMid: '#3f5243', // Hijau lumut gelap
  barBot: '#29362c', // Dasar batang gelap

  shallow: '#2d5a43', // Dangkal: Hijau hutan tua
  shallowHighlight: '#4f8a6b',
  shallowSide: '#1b3829',

  intermediate: '#9c5221', // Menengah: Terracotta / tanah liat
  intermediateHighlight: '#c97840',
  intermediateSide: '#633111',

  deep: '#2b3440', // Dalam: Batu basalt / arang
  deepHighlight: '#505e70',
  deepSide: '#181e26',
};

Chart.defaults.color = NEU_THEME.muted;
Chart.defaults.font.family = "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif";
Chart.defaults.plugins.legend.labels.usePointStyle = true;
Chart.defaults.plugins.legend.labels.padding = 16;

// Plugin 3D shadow ringan untuk Line dan Bar
const depth3DShadowPlugin = {
  id: 'depth3DShadow',
  beforeDatasetDraw(chart, args, pluginOptions) {
    const { ctx } = chart;
    ctx.save();
    ctx.shadowColor = pluginOptions.color || 'rgba(28, 32, 29, 0.34)';
    ctx.shadowBlur = pluginOptions.blur ?? 10;
    ctx.shadowOffsetX = pluginOptions.offsetX ?? 4;
    ctx.shadowOffsetY = pluginOptions.offsetY ?? 6;
  },
  afterDatasetDraw(chart) {
    chart.ctx.restore();
  },
};

// Plugin 3D Clay/Extruded untuk Doughnut (tanpa outline putih)
const doughnut3DExtrudePlugin = {
  id: 'doughnut3DExtrude',
  beforeDatasetsDraw(chart) {
    const meta = chart.getDatasetMeta(0);
    if (!meta || meta.hidden || !meta.data.length) return;

    const { ctx } = chart;
    const depth = 5;
    const sideColors = [
      NEU_THEME.shallowSide,
      NEU_THEME.intermediateSide,
      NEU_THEME.deepSide,
    ];

    ctx.save();
    for (let layer = depth; layer >= 1; layer--) {
      meta.data.forEach((arc, i) => {
        const props = arc.getProps(
          ['x', 'y', 'startAngle', 'endAngle', 'innerRadius', 'outerRadius'],
          true
        );
        if (props.startAngle === props.endAngle) return;

        ctx.save();
        if (layer === depth) {
          ctx.shadowColor = 'rgba(20, 24, 22, 0.42)';
          ctx.shadowBlur = 16;
          ctx.shadowOffsetX = 0;
          ctx.shadowOffsetY = 8;
        }

        ctx.beginPath();
        ctx.arc(props.x, props.y + layer, props.outerRadius, props.startAngle, props.endAngle, false);
        ctx.arc(props.x, props.y + layer, props.innerRadius, props.endAngle, props.startAngle, true);
        ctx.closePath();

        ctx.fillStyle = sideColors[i % sideColors.length];
        ctx.fill();

        if (layer < depth) {
          ctx.strokeStyle = 'rgba(0, 0, 0, 0.14)';
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
        ctx.restore();
      });
    }
    ctx.restore();
  },
  afterDatasetsDraw(chart) {
    const meta = chart.getDatasetMeta(0);
    if (!meta || meta.hidden || !meta.data.length) return;

    const { ctx } = chart;
    ctx.save();

    meta.data.forEach((arc) => {
      const props = arc.getProps(
        ['x', 'y', 'startAngle', 'endAngle', 'innerRadius', 'outerRadius'],
        true
      );
      if (props.startAngle === props.endAngle) return;

      // Highlight bevel halus di sisi atas agar terlihat empuk/bulat seperti clay
      ctx.save();
      ctx.beginPath();
      ctx.arc(props.x, props.y, props.outerRadius, props.startAngle, props.endAngle, false);
      ctx.arc(props.x, props.y, props.innerRadius, props.endAngle, props.startAngle, true);
      ctx.closePath();
      ctx.clip();

      const grad = ctx.createLinearGradient(
        props.x,
        props.y - props.outerRadius,
        props.x,
        props.y + props.outerRadius
      );
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.24)');
      grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.02)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0.18)');
      ctx.fillStyle = grad;
      ctx.fill();

      // Garis tepi luar & dalam super tipis gelap sebagai efek celah 3D
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.22)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
    });

    ctx.restore();
  },
};

function makeVerticalGradient(ctx, area, topColor, midColor, botColor) {
  if (!area) return midColor || topColor;
  const g = ctx.createLinearGradient(0, area.top, 0, area.bottom);
  g.addColorStop(0, topColor);
  if (midColor) g.addColorStop(0.55, midColor);
  g.addColorStop(1, botColor);
  return g;
}

function makeSliceGradient(ctx, chartArea, colorLight, colorDark) {
  if (!chartArea) return colorDark;
  const cx = (chartArea.left + chartArea.right) / 2;
  const cy = (chartArea.top + chartArea.bottom) / 2;
  const r = Math.min(chartArea.right - chartArea.left, chartArea.bottom - chartArea.top) / 2;
  const g = ctx.createRadialGradient(cx - r * 0.18, cy - r * 0.22, r * 0.18, cx, cy, r * 1.08);
  g.addColorStop(0, colorLight);
  g.addColorStop(1, colorDark);
  return g;
}

const charts = {
  trend: null,
  region: null,
  depth: null,
  scatter: null,
};

let allQuakes = [];

function extractRegion(place) {
  if (!place) return 'Tidak Diketahui';
  const idx = place.lastIndexOf(', ');
  if (idx !== -1) {
    return place.slice(idx + 2).trim();
  }
  return place.trim();
}

function getDepthCategory(depth) {
  if (depth < 70) return 'shallow';
  if (depth <= 300) return 'intermediate';
  return 'deep';
}

function getDepthLabel(category) {
  if (category === 'shallow') return 'Dangkal (< 70 km)';
  if (category === 'intermediate') return 'Menengah (70–300 km)';
  return 'Dalam (> 300 km)';
}

function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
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

function parseCSVText(csvText) {
  const lines = csvText.trim().split(/\r?\n/);
  if (lines.length < 2) return [];

  const headers = parseCSVLine(lines[0]);
  const idxTime = headers.indexOf('time');
  const idxLat = headers.indexOf('latitude');
  const idxLon = headers.indexOf('longitude');
  const idxDepth = headers.indexOf('depth');
  const idxMag = headers.indexOf('mag');
  const idxMagType = headers.indexOf('magType');
  const idxPlace = headers.indexOf('place');

  const records = [];
  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    const cols = parseCSVLine(lines[i]);
    const mag = parseFloat(cols[idxMag]);
    const depth = parseFloat(cols[idxDepth]);
    if (Number.isNaN(mag) || Number.isNaN(depth)) continue;

    records.push({
      t: (cols[idxTime] || '').slice(0, 19),
      lat: Math.round(parseFloat(cols[idxLat]) * 1000) / 1000,
      lon: Math.round(parseFloat(cols[idxLon]) * 1000) / 1000,
      d: Math.round(depth * 10) / 10,
      m: Math.round(mag * 10) / 10,
      mt: cols[idxMagType] || 'mb',
      p: cols[idxPlace] || 'Unknown',
    });
  }
  return records;
}

async function loadDataset() {
  try {
    const res = await fetch('../Dataset/4.5_month.csv');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const text = await res.text();
    const parsed = parseCSVText(text);
    if (parsed.length > 0) return parsed;
  } catch (_) {}
  return FALLBACK_DATA;
}

function animateNumber(element, target, decimals = 0, suffix = '') {
  const duration = 550;
  const startTime = performance.now();

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = target * eased;
    element.textContent = `${current.toFixed(decimals)}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      element.textContent = `${target.toFixed(decimals)}${suffix}`;
    }
  }

  requestAnimationFrame(step);
}

function populateRegionDropdown(quakes) {
  const select = document.getElementById('regionFilter');
  const counts = {};

  quakes.forEach((q) => {
    counts[q.region] = (counts[q.region] || 0) + 1;
  });

  const sortedRegions = Object.entries(counts).sort((a, b) => b[1] - a[1]);

  sortedRegions.forEach(([region, count]) => {
    const opt = document.createElement('option');
    opt.value = region;
    opt.textContent = `${region} (${count})`;
    select.appendChild(opt);
  });
}

function getFilteredQuakes() {
  const regionVal = document.getElementById('regionFilter').value;
  const magMin = parseFloat(document.getElementById('magFilter').value);
  const depthVal = document.getElementById('depthFilter').value;

  return allQuakes.filter((q) => {
    if (regionVal !== 'ALL' && q.region !== regionVal) return false;
    if (q.m < magMin) return false;
    if (depthVal !== 'ALL' && q.depthCat !== depthVal) return false;
    return true;
  });
}

function updateKPIs(filtered) {
  const elTotal = document.getElementById('kpiTotal');
  const elTotalMeta = document.getElementById('kpiTotalMeta');
  const elMaxMag = document.getElementById('kpiMaxMag');
  const elMaxPlace = document.getElementById('kpiMaxPlace');
  const elAvgMag = document.getElementById('kpiAvgMag');
  const elAvgDepth = document.getElementById('kpiAvgDepth');

  if (filtered.length === 0) {
    elTotal.textContent = '0';
    elTotalMeta.textContent = 'Tidak ada data cocok dengan filter';
    elMaxMag.textContent = '0.0 M';
    elMaxPlace.textContent = '-';
    elAvgMag.textContent = '0.00 M';
    elAvgDepth.textContent = '0.0 km';
    return;
  }

  let maxQuake = filtered[0];
  let sumMag = 0;
  let sumDepth = 0;

  filtered.forEach((q) => {
    if (q.m > maxQuake.m) maxQuake = q;
    sumMag += q.m;
    sumDepth += q.d;
  });

  const avgMag = sumMag / filtered.length;
  const avgDepth = sumDepth / filtered.length;

  animateNumber(elTotal, filtered.length, 0, '');
  elTotalMeta.textContent = `Dari total ${allQuakes.length} kejadian tercatat`;
  animateNumber(elMaxMag, maxQuake.m, 1, ' M');
  elMaxPlace.textContent = maxQuake.p;
  animateNumber(elAvgMag, avgMag, 2, ' M');
  animateNumber(elAvgDepth, avgDepth, 1, ' km');
}

function updateTable(filtered) {
  const tbody = document.getElementById('quakeTableBody');
  const badge = document.getElementById('tableCountBadge');
  tbody.innerHTML = '';

  const top10 = [...filtered]
    .sort((a, b) => b.m - a.m || b.t.localeCompare(a.t))
    .slice(0, 10);

  badge.textContent = `Menampilkan ${top10.length} dari ${filtered.length} kejadian`;

  if (top10.length === 0) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td colspan="5" style="text-align:center;color:${NEU_THEME.muted};">Tidak ada kejadian gempa untuk filter ini.</td>`;
    tbody.appendChild(tr);
    return;
  }

  top10.forEach((q) => {
    const tr = document.createElement('tr');
    const magClass = q.m >= 6.0 ? 'mag-high' : q.m >= 5.0 ? 'mag-mid' : 'mag-low';
    const timeFormatted = q.t.replace('T', ' ');

    tr.innerHTML = `
      <td class="mono">${timeFormatted}</td>
      <td>${q.p}</td>
      <td><span class="mag-pill ${magClass}">${q.m.toFixed(1)}</span></td>
      <td class="mono">${q.d.toFixed(1)} km</td>
      <td>${getDepthLabel(q.depthCat)}</td>
    `;
    tbody.appendChild(tr);
  });
}

function neuTooltip(callbacks = {}) {
  return {
    backgroundColor: '#f2f3f0',
    titleColor: NEU_THEME.text,
    bodyColor: NEU_THEME.text,
    borderColor: 'rgba(92, 64, 51, 0.25)',
    borderWidth: 1.5,
    padding: 12,
    cornerRadius: 14,
    callbacks,
  };
}

function renderTrendChart(filtered) {
  const dailyMap = {};

  filtered.forEach((q) => {
    const dateKey = q.t.slice(0, 10);
    if (!dailyMap[dateKey]) {
      dailyMap[dateKey] = { total: 0, strong: 0 };
    }
    dailyMap[dateKey].total += 1;
    if (q.m >= 5.0) dailyMap[dateKey].strong += 1;
  });

  const sortedDates = Object.keys(dailyMap).sort();
  const labels = sortedDates.map((d) => {
    const [, m, day] = d.split('-');
    return `${day}/${m}`;
  });
  const totalSeries = sortedDates.map((d) => dailyMap[d].total);
  const strongSeries = sortedDates.map((d) => dailyMap[d].strong);

  if (charts.trend) charts.trend.destroy();

  const ctx = document.getElementById('trendChart').getContext('2d');
  charts.trend = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Total Gempa (M ≥ 4.5)',
          data: totalSeries,
          borderColor: NEU_THEME.lineMain,
          backgroundColor: (c) =>
            makeVerticalGradient(
              c.chart.ctx,
              c.chart.chartArea,
              NEU_THEME.lineMainFillTop,
              null,
              NEU_THEME.lineMainFillBot
            ),
          borderWidth: 3,
          tension: 0.36,
          fill: true,
          pointRadius: 4,
          pointHoverRadius: 7,
          pointBackgroundColor: NEU_THEME.lineMain,
          pointBorderColor: '#f5f6f3',
          pointBorderWidth: 1.8,
        },
        {
          label: 'Gempa Kuat (M ≥ 5.0)',
          data: strongSeries,
          borderColor: NEU_THEME.lineStrong,
          backgroundColor: (c) =>
            makeVerticalGradient(
              c.chart.ctx,
              c.chart.chartArea,
              NEU_THEME.lineStrongFillTop,
              null,
              NEU_THEME.lineStrongFillBot
            ),
          borderWidth: 2.8,
          tension: 0.36,
          fill: true,
          pointRadius: 3.8,
          pointHoverRadius: 6.5,
          pointBackgroundColor: NEU_THEME.lineStrong,
          pointBorderColor: '#f5f6f3',
          pointBorderWidth: 1.6,
        },
      ],
    },
    plugins: [depth3DShadowPlugin],
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        depth3DShadow: {
          color: 'rgba(35, 30, 26, 0.32)',
          blur: 9,
          offsetX: 3,
          offsetY: 6,
        },
        tooltip: neuTooltip({
          title: (items) => `Tanggal: ${sortedDates[items[0].dataIndex]}`,
          label: (context) => ` ${context.dataset.label}: ${context.parsed.y} kejadian`,
        }),
      },
      scales: {
        x: { grid: { color: NEU_THEME.grid } },
        y: {
          beginAtZero: true,
          ticks: { precision: 0 },
          grid: { color: NEU_THEME.grid },
          title: { display: true, text: 'Jumlah Kejadian', color: NEU_THEME.muted },
        },
      },
    },
  });
}

function renderRegionChart(filtered) {
  const counts = {};
  filtered.forEach((q) => {
    counts[q.region] = (counts[q.region] || 0) + 1;
  });

  const top10 = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  const labels = top10.map(([region]) => region);
  const values = top10.map(([, count]) => count);

  if (charts.region) charts.region.destroy();

  const ctx = document.getElementById('regionChart').getContext('2d');
  charts.region = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: 'Jumlah Gempa',
          data: values,
          backgroundColor: (c) => {
            const { chartArea, ctx: c2 } = c.chart;
            if (!chartArea) return NEU_THEME.barMid;
            const g = c2.createLinearGradient(chartArea.left, 0, chartArea.right, 0);
            g.addColorStop(0, NEU_THEME.barBot);
            g.addColorStop(0.55, NEU_THEME.barMid);
            g.addColorStop(1, NEU_THEME.barTop);
            return g;
          },
          borderColor: 'rgba(255, 255, 255, 0.45)',
          borderWidth: { top: 1.5, left: 0, right: 1, bottom: 0 },
          borderRadius: 3,
          borderSkipped: false,
        },
      ],
    },
    plugins: [depth3DShadowPlugin],
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        depth3DShadow: {
          color: 'rgba(25, 34, 28, 0.36)',
          blur: 8,
          offsetX: 4,
          offsetY: 5,
        },
        legend: { display: false },
        tooltip: neuTooltip({
          label: (context) => ` ${context.parsed.x} kejadian gempa`,
        }),
      },
      scales: {
        x: {
          beginAtZero: true,
          ticks: { precision: 0 },
          grid: { color: NEU_THEME.grid },
        },
        y: {
          grid: { display: false },
        },
      },
    },
  });
}

function renderDepthChart(filtered) {
  const counts = { shallow: 0, intermediate: 0, deep: 0 };
  filtered.forEach((q) => {
    counts[q.depthCat] += 1;
  });

  if (charts.depth) charts.depth.destroy();

  const ctx = document.getElementById('depthChart').getContext('2d');
  charts.depth = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Dangkal (< 70 km)', 'Menengah (70–300 km)', 'Dalam (> 300 km)'],
      datasets: [
        {
          data: [counts.shallow, counts.intermediate, counts.deep],
          backgroundColor: (c) => {
            const { ctx: c2, chartArea } = c.chart;
            const palette = [
              [NEU_THEME.shallowHighlight, NEU_THEME.shallow],
              [NEU_THEME.intermediateHighlight, NEU_THEME.intermediate],
              [NEU_THEME.deepHighlight, NEU_THEME.deep],
            ];
            const pair = palette[c.dataIndex] || palette[0];
            return makeSliceGradient(c2, chartArea, pair[0], pair[1]);
          },
          borderWidth: 0,
          hoverOffset: 10,
        },
      ],
    },
    plugins: [doughnut3DExtrudePlugin],
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '46%',
      layout: {
        padding: { top: 6, right: 12, bottom: 26, left: 12 },
      },
      plugins: {
        legend: {
          position: 'bottom',
          labels: { padding: 18 },
        },
        tooltip: neuTooltip({
          label: (context) => {
            const total = filtered.length || 1;
            const pct = ((context.parsed / total) * 100).toFixed(1);
            return ` ${context.label}: ${context.parsed} (${pct}%)`;
          },
        }),
      },
    },
  });
}

function renderScatterChart(filtered) {
  const groups = {
    shallow: [],
    intermediate: [],
    deep: [],
  };

  filtered.forEach((q) => {
    groups[q.depthCat].push({
      x: q.d,
      y: q.m,
      place: q.p,
      time: q.t.replace('T', ' '),
    });
  });

  if (charts.scatter) charts.scatter.destroy();

  const ctx = document.getElementById('scatterChart').getContext('2d');
  charts.scatter = new Chart(ctx, {
    type: 'scatter',
    data: {
      datasets: [
        {
          label: 'Dangkal (< 70 km)',
          data: groups.shallow,
          backgroundColor: 'rgba(0, 168, 81, 0.65)',
          pointRadius: 4.5,
          pointHoverRadius: 7,
        },
        {
          label: 'Menengah (70–300 km)',
          data: groups.intermediate,
          backgroundColor: 'rgba(156, 82, 33, 0.80)',
          pointRadius: 4.5,
          pointHoverRadius: 7,
        },
        {
          label: 'Dalam (> 300 km)',
          data: groups.deep,
          backgroundColor: 'rgba(43, 52, 64, 0.84)',
          pointRadius: 5,
          pointHoverRadius: 7.5,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        tooltip: neuTooltip({
          label: (context) => {
            const raw = context.raw;
            return [
              ` ${raw.place}`,
              ` Magnitudo: ${raw.y} M | Kedalaman: ${raw.x} km`,
              ` Waktu: ${raw.time} UTC`,
            ];
          },
        }),
      },
      scales: {
        x: {
          beginAtZero: true,
          grid: { color: NEU_THEME.grid },
          title: { display: true, text: 'Kedalaman Hiposenter (km)', color: NEU_THEME.muted },
        },
        y: {
          suggestedMin: 4.4,
          grid: { color: NEU_THEME.grid },
          title: { display: true, text: 'Magnitudo (M)', color: NEU_THEME.muted },
        },
      },
    },
  });
}

function refreshDashboard() {
  const filtered = getFilteredQuakes();
  updateKPIs(filtered);
  updateTable(filtered);
  renderTrendChart(filtered);
  renderRegionChart(filtered);
  renderDepthChart(filtered);
  renderScatterChart(filtered);
}

async function init() {
  const raw = await loadDataset();
  allQuakes = raw.map((q) => ({
    ...q,
    region: extractRegion(q.p),
    depthCat: getDepthCategory(q.d),
  }));

  populateRegionDropdown(allQuakes);

  document.getElementById('regionFilter').addEventListener('change', refreshDashboard);
  document.getElementById('magFilter').addEventListener('change', refreshDashboard);
  document.getElementById('depthFilter').addEventListener('change', refreshDashboard);
  document.getElementById('resetBtn').addEventListener('click', () => {
    document.getElementById('regionFilter').value = 'ALL';
    document.getElementById('magFilter').value = '4.5';
    document.getElementById('depthFilter').value = 'ALL';
    refreshDashboard();
  });

  refreshDashboard();
}

init();