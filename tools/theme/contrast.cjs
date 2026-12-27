/*
 * Text contrast audit for render.cjs --contrast. Runs inside the page after each screenshot.
 *
 * For every visible element with its own text (and every filled text input), it takes the
 * computed text colour and the effective background: the element's and its ancestors'
 * background colours, composited from the nearest opaque one down. It reports text under the
 * WCAG 2 AA minimum: 4.5:1, or 3:1 for large text (24px, or 18.66px bold).
 *
 * Skipped, and counted: text over a background image or gradient (no single colour to measure),
 * text that is dimmed on purpose (effective opacity under 0.9: disabled and leaving states), and
 * disabled controls (WCAG exempts inactive UI). It's a heuristic: an element drawn over
 * something that isn't its DOM ancestor (a tooltip, an absolutely placed badge) is measured
 * against its ancestors. render.cjs compares the light and dark results, so what matters most
 * is text that fails in dark and passes in light: that's what dark mode broke.
 *
 * `.cjs` so `clasp push` never uploads it.
 */
"use strict";

// A function, serialised by Playwright into the page. Returns { issues, checked, skipped }.
function audit() {
  function parse(s) {
    let m = /^rgba?\(([^)]+)\)/.exec(s);
    if (m) { const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; }
    m = /^color\(srgb ([^)]+)\)/.exec(s);
    if (m) { const p = m[1].split(/[\s/]+/).filter(Boolean).map(Number); return [p[0] * 255, p[1] * 255, p[2] * 255, p.length > 3 ? p[3] : 1]; }
    return null;
  }
  const over = (top, under) => [0, 1, 2].map(i => top[i] * top[3] + under[i] * (1 - top[3])).concat(1);
  function lum(c) {
    const v = c.slice(0, 3).map(x => { x = Math.max(0, Math.min(255, x)) / 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); });
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
  }
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const hex = c => "#" + c.slice(0, 3).map(x => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, "0")).join("");

  // Background behind el: its own and its ancestors' colours, composited; null over an image.
  function background(el) {
    const layers = [];
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.backgroundImage && cs.backgroundImage !== "none") return null;
      const c = parse(cs.backgroundColor);
      if (c && c[3] > 0) { layers.push(c); if (c[3] >= 1) break; }
    }
    let base = [255, 255, 255, 1];
    if (layers.length && layers[layers.length - 1][3] >= 1) base = layers.pop();
    for (let i = layers.length - 1; i >= 0; i--) base = over(layers[i], base);
    return base;
  }
  function opacity(el) { let o = 1; for (let e = el; e && e.nodeType === 1; e = e.parentElement) o *= Number(getComputedStyle(e).opacity); return o; }
  function sig(el) {
    const part = e => e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") + [...e.classList].slice(0, 3).map(c => "." + c).join("");
    const parts = [part(el)];
    for (let e = el.parentElement, n = 0; e && n < 2 && e !== document.body; e = e.parentElement) if (e.id || e.classList.length) { parts.unshift(part(e)); n++; }
    return parts.join(" > ");
  }

  const issues = [], skipped = { image: 0, dimmed: 0, disabled: 0 };
  let checked = 0;
  for (const el of document.body.querySelectorAll("*")) {
    if (/^(SCRIPT|STYLE|OPTION|TEMPLATE|NOSCRIPT|svg|SVG)$/.test(el.tagName) || el.closest("svg")) continue;
    const field = /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName);
    let text = "";
    if (field) {
      if (el.type === "hidden" || el.type === "checkbox" || el.type === "radio" || el.type === "file") continue;
      text = el.tagName === "SELECT" ? (el.selectedOptions[0] ? el.selectedOptions[0].text : "") : el.value;
    } else {
      for (const n of el.childNodes) if (n.nodeType === 3) text += n.nodeValue;
    }
    text = text.replace(/\s+/g, " ").trim();
    if (!text) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || !el.getClientRects().length) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;
    if (el.closest(":disabled, [aria-disabled='true']")) { skipped.disabled++; continue; }
    if (opacity(el) < 0.9) { skipped.dimmed++; continue; }
    const bg = background(el);
    if (!bg) { skipped.image++; continue; }
    const fgRaw = parse(cs.color);
    if (!fgRaw) continue;
    const fg = fgRaw[3] < 1 ? over(fgRaw, bg) : fgRaw;
    checked++;
    const size = parseFloat(cs.fontSize), bold = Number(cs.fontWeight) >= 700;
    const large = size >= 24 || (size >= 18.66 && bold);
    const need = large ? 3 : 4.5, got = ratio(fg, bg);
    if (got < need) issues.push({ sig: sig(el), text: text.slice(0, 48), ratio: Math.round(got * 100) / 100, need, fg: hex(fg), bg: hex(bg), size });
  }
  return { issues, checked, skipped };
}

module.exports = { audit };
