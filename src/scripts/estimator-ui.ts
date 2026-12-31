/**
 * Shared browser helpers for every estimator:
 * – render the itemized summary panel
 * – remember a visitor's selections (per browser, optional convenience)
 * – hand the completed configuration to the quote form
 */
import { money, type Estimate } from '../lib/estimators';
import { href } from '../lib/url';

export interface SummaryOptions {
  showPrices: boolean;
  /** 'start' = "Starting at" a single number; 'range' = low–high */
  mode: 'start' | 'range';
  title: string;
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export function renderSummary(root: HTMLElement, e: Estimate, opts: SummaryOptions) {
  const list = root.querySelector<HTMLElement>('[data-items]');
  const total = root.querySelector<HTMLElement>('[data-total]');
  const totalLabel = root.querySelector<HTMLElement>('[data-total-label]');
  const notes = root.querySelector<HTMLElement>('[data-notes]');
  const mini = document.querySelector<HTMLElement>('[data-mini-total]');

  if (list) {
    list.innerHTML = e.items
      .map(
        (i) =>
          `<li><span><strong>${esc(i.label)}</strong>${i.detail ? `<small>${esc(i.detail)}</small>` : ''}</span><b>${
            !opts.showPrices ? '' : i.amount === null ? 'At consult' : money(i.amount)
          }</b></li>`,
      )
      .join('');
  }
  const value = !opts.showPrices
    ? 'Request a quote'
    : opts.mode === 'range' && e.low !== undefined && e.high !== undefined
      ? `${money(e.low)} – ${money(e.high)}`
      : money(e.total);
  if (total) total.textContent = value;
  if (totalLabel) totalLabel.textContent = !opts.showPrices ? 'Pricing' : opts.mode === 'range' ? 'Preliminary range' : 'Starting at';
  if (mini) mini.textContent = value;
  if (notes) notes.innerHTML = e.notes.map((n) => `<li>${esc(n)}</li>`).join('');
}

/* ---------- persistence (per-visitor convenience only) ---------- */
export function save(key: string, data: unknown) {
  try {
    localStorage.setItem(`ew:${key}`, JSON.stringify(data));
  } catch {
    /* storage unavailable — ignore */
  }
}
export function load<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(`ew:${key}`);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
export function clear(key: string) {
  try {
    localStorage.removeItem(`ew:${key}`);
  } catch {
    /* ignore */
  }
}

/* ---------- form <-> object ---------- */
export function readForm(form: HTMLFormElement): Record<string, string | boolean> {
  const out: Record<string, string | boolean> = {};
  for (const el of Array.from(form.elements) as HTMLInputElement[]) {
    if (!el.name || el.disabled) continue;
    if (el.type === 'checkbox') out[el.name] = el.checked;
    else if (el.type === 'radio') {
      if (el.checked) out[el.name] = el.value;
    } else out[el.name] = el.value;
  }
  return out;
}
export function writeForm(form: HTMLFormElement, data: Record<string, string | boolean>) {
  for (const el of Array.from(form.elements) as HTMLInputElement[]) {
    if (!el.name || !(el.name in data)) continue;
    const v = data[el.name];
    if (el.type === 'checkbox') el.checked = Boolean(v);
    else if (el.type === 'radio') el.checked = el.value === v;
    else el.value = String(v);
  }
}

/* ---------- quote hand-off ---------- */
export interface Handoff {
  tool: string;
  service: string;
  estimate: Estimate;
  showPrices: boolean;
  mode: 'start' | 'range';
  status: string;
}

export function quoteUrl(h: Handoff) {
  const payload = {
    tool: h.tool,
    status: h.status,
    summary: h.estimate.summary,
    items: h.estimate.items.map((i) => [i.label, i.detail ?? '', h.showPrices ? i.amount : null]),
    total: h.showPrices ? h.estimate.total : null,
    low: h.showPrices && h.mode === 'range' ? h.estimate.low : null,
    high: h.showPrices && h.mode === 'range' ? h.estimate.high : null,
    mode: h.mode,
  };
  const params = new URLSearchParams({ service: h.service, estimate: JSON.stringify(payload) });
  return `${href('/contact')}?${params.toString()}`;
}
