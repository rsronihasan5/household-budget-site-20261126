// Hand-drawn SVG charts — no libraries, no network. Every chart is built
// from the numbers it is given, so it always matches the figures on the page.

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Donut chart: segments [{label, value, color}]. Returns an SVG string with
// a centre total and a legend underneath.
export function donutChart(segments, total, centreLabel) {
  const size = 220;
  const cx = size / 2;
  const cy = size / 2;
  const r = 84;
  const inner = 58;
  const totalValue = segments.reduce((a, s) => a + s.value, 0);
  let angle = -Math.PI / 2;
  let paths = "";
  for (const seg of segments) {
    if (seg.value <= 0) continue;
    const frac = seg.value / totalValue;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    paths += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${seg.color}"><title>${esc(seg.label)} — ৳${seg.value.toLocaleString("en-US")} (${Math.round(frac * 100)}%)</title></path>`;
    angle = a1;
  }
  const legend = segments
    .map(
      (s) =>
        `<li><span class="swatch" style="background:${s.color}"></span>${esc(s.label)}<b>৳${s.value.toLocaleString("en-US")}</b></li>`,
    )
    .join("");
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Spending by category donut chart">${paths}<text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-total">৳${total.toLocaleString("en-US")}</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-label">${esc(centreLabel)}</text></svg><ul class="legend">${legend}</ul></div>`;
}

// Vertical bar chart: bars [{label, value}], with an optional second series
// drawn as a lighter bar beside each one (used for income vs spending).
export function barChart(bars, opts = {}) {
  const w = 560;
  const h = 240;
  const padL = 52;
  const padB = 28;
  const padT = 14;
  const maxV = Math.max(...bars.flatMap((b) => [b.value, b.value2 ?? 0]), 1);
  const niceMax = Math.ceil(maxV / 20000) * 20000;
  const plotH = h - padT - padB;
  const plotW = w - padL - 8;
  const slot = plotW / bars.length;
  const barW = opts.paired ? Math.min(26, slot / 3) : Math.min(44, slot * 0.55);
  const grid = [0, 0.5, 1].map((f) => {
    const y = padT + plotH * (1 - f);
    const val = Math.round(niceMax * f);
    return `<line x1="${padL}" y1="${y}" x2="${w - 8}" y2="${y}" class="grid"/><text x="${padL - 8}" y="${y + 4}" text-anchor="end" class="axis">৳${(val / 1000).toFixed(0)}k</text>`;
  }).join("");
  const cols = bars
    .map((b, i) => {
      const x = padL + i * slot + slot / 2;
      const h1 = (b.value / niceMax) * plotH;
      let s = `<rect x="${(x - barW / 2).toFixed(1)}" y="${(padT + plotH - h1).toFixed(1)}" width="${barW}" height="${h1.toFixed(1)}" rx="3" fill="${opts.color || "#0f766e"}"><title>${esc(b.label)} — ৳${b.value.toLocaleString("en-US")}</title></rect>`;
      if (b.value2 != null) {
        const h2 = (b.value2 / niceMax) * plotH;
        s += `<rect x="${(x + barW / 2 + 3).toFixed(1)}" y="${(padT + plotH - h2).toFixed(1)}" width="${barW}" height="${h2.toFixed(1)}" rx="3" fill="${opts.color2 || "#d97706"}"><title>${esc(b.label)} — ৳${b.value2.toLocaleString("en-US")}</title></rect>`;
      }
      s += `<text x="${x.toFixed(1)}" y="${h - 8}" text-anchor="middle" class="axis">${esc(b.short || b.label)}</text>`;
      return s;
    })
    .join("");
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="${esc(opts.aria || "Bar chart")}">${grid}${cols}</svg>`;
}

// Horizontal progress bar used for budgets and goals.
export function progressBar(pct, color, label) {
  const p = Math.max(0, Math.min(100, pct));
  return `<div class="pbar" role="img" aria-label="${esc(label)}"><span style="width:${p.toFixed(1)}%;background:${color}"></span></div>`;
}
