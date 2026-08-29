'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

/**
 * Per-project interface vignettes.
 *
 * Every project gets a small, purpose-built mock of the thing it actually is —
 * a pipeline for the pipeline, a roster for the shift platform, a receipt for
 * the POS. A prospect scanning the grid can tell what each product does before
 * reading a word, which a screenshot thumbnail at this size never achieves.
 *
 * Looping motion only runs while `active` (card hovered), so a page of these
 * costs nothing at rest.
 */

export type VisualKind =
  | 'pipeline'
  | 'nlquery'
  | 'analytics'
  | 'roster'
  | 'signature'
  | 'kanban'
  | 'widgets'
  | 'receipt'
  | 'call'
  | 'finance'
  | 'survey'
  | 'attendance'
  | 'website'
  | 'deals'
  | 'storefront'
  | 'catalog'
  | 'measure'
  | 'stack'
  | 'infra';

type Palette = { from: string; to: string; ink: string; soft: string };

const PALETTES: Record<VisualKind, Palette> = {
  pipeline: { from: '#7c3aed', to: '#4c1d95', ink: '#ddd6fe', soft: 'rgba(255,255,255,0.14)' },
  nlquery: { from: '#8b5cf6', to: '#5b21b6', ink: '#e9d5ff', soft: 'rgba(255,255,255,0.14)' },
  analytics: { from: '#6366f1', to: '#3730a3', ink: '#c7d2fe', soft: 'rgba(255,255,255,0.14)' },
  roster: { from: '#10b981', to: '#065f46', ink: '#a7f3d0', soft: 'rgba(255,255,255,0.14)' },
  signature: { from: '#0ea5e9', to: '#075985', ink: '#bae6fd', soft: 'rgba(255,255,255,0.14)' },
  kanban: { from: '#0284c7', to: '#1e3a8a', ink: '#bfdbfe', soft: 'rgba(255,255,255,0.14)' },
  widgets: { from: '#0891b2', to: '#155e75', ink: '#a5f3fc', soft: 'rgba(255,255,255,0.14)' },
  receipt: { from: '#f59e0b', to: '#92400e', ink: '#fde68a', soft: 'rgba(255,255,255,0.16)' },
  call: { from: '#475569', to: '#1e293b', ink: '#cbd5e1', soft: 'rgba(255,255,255,0.14)' },
  finance: { from: '#059669', to: '#064e3b', ink: '#a7f3d0', soft: 'rgba(255,255,255,0.14)' },
  survey: { from: '#64748b', to: '#334155', ink: '#cbd5e1', soft: 'rgba(255,255,255,0.14)' },
  attendance: { from: '#4f46e5', to: '#312e81', ink: '#c7d2fe', soft: 'rgba(255,255,255,0.14)' },
  website: { from: '#06b6d4', to: '#0e7490', ink: '#a5f3fc', soft: 'rgba(255,255,255,0.16)' },
  deals: { from: '#f43f5e', to: '#9f1239', ink: '#fecdd3', soft: 'rgba(255,255,255,0.16)' },
  storefront: { from: '#ea580c', to: '#7c2d12', ink: '#fed7aa', soft: 'rgba(255,255,255,0.16)' },
  catalog: { from: '#d97706', to: '#78350f', ink: '#fde68a', soft: 'rgba(255,255,255,0.16)' },
  measure: { from: '#14b8a6', to: '#115e59', ink: '#99f6e4', soft: 'rgba(255,255,255,0.16)' },
  stack: { from: '#2563eb', to: '#1e3a8a', ink: '#bfdbfe', soft: 'rgba(255,255,255,0.14)' },
  infra: { from: '#475569', to: '#0f172a', ink: '#cbd5e1', soft: 'rgba(255,255,255,0.14)' },
};

/* ── Shared chrome ───────────────────────────────────────────────────────── */

function Frame({
  kind,
  children,
  label,
}: {
  kind: VisualKind;
  children: ReactNode;
  label: string;
}) {
  const p = PALETTES[kind];
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{ background: `linear-gradient(145deg, ${p.from}, ${p.to})` }}
    >
      {/* Blueprint grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 85% at 50% 40%, #000 25%, transparent 75%)',
          maskImage: 'radial-gradient(ellipse 85% 85% at 50% 40%, #000 25%, transparent 75%)',
        }}
      />
      <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-white/[.07]" />
      <div className="absolute -bottom-10 -left-8 h-36 w-36 rounded-full bg-white/[.05]" />

      <div className="relative flex h-full flex-col p-4">{children}</div>

      <span className="absolute bottom-2.5 right-3 text-[9px] font-bold uppercase tracking-[0.14em] text-white/45">
        {label}
      </span>
    </div>
  );
}

/** Small frosted panel used inside most vignettes. */
function Panel({
  children,
  className = '',
  style,
}: {
  children?: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`rounded-lg border border-white/20 bg-white/[.13] backdrop-blur-[2px] ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

/** Grey text placeholder line. */
function Line({ w = '100%', h = 5, o = 0.5 }: { w?: string | number; h?: number; o?: number }) {
  return (
    <span
      className="block rounded-full bg-white"
      style={{ width: w, height: h, opacity: o }}
    />
  );
}

const loop = (active: boolean, dur: number, delay = 0) =>
  active
    ? { duration: dur, repeat: Infinity, ease: 'easeInOut' as const, delay }
    : { duration: 0.4 };

/* ── 01 · AI document pipeline ───────────────────────────────────────────── */

function Pipeline({ active }: { active: boolean }) {
  const stages = ['Ingest', 'Extract', 'Validate', 'Deliver'];
  return (
    <Frame kind="pipeline" label="AI Pipeline">
      <div className="flex flex-1 items-center">
        <div className="w-full">
          <div className="flex items-center justify-between gap-1.5">
            {stages.map((s, i) => (
              <div key={s} className="flex flex-1 items-center gap-1.5">
                <motion.div
                  className="flex-1 rounded-md border border-white/25 bg-white/[.16] px-1.5 py-2 text-center"
                  animate={active ? { opacity: [0.55, 1, 0.55] } : { opacity: 0.9 }}
                  transition={loop(active, 2.4, i * 0.4)}
                >
                  <span className="block text-[8.5px] font-bold text-white">{s}</span>
                </motion.div>
                {i < stages.length - 1 && (
                  <svg width="12" height="8" viewBox="0 0 12 8" className="flex-none">
                    <path
                      d="M0 4h9M7 1.5 10 4 7 6.5"
                      stroke="rgba(255,255,255,0.6)"
                      strokeWidth="1.2"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
            ))}
          </div>

          {/* Reject loop — the hybrid architecture in one line */}
          <div className="mt-3 flex items-center gap-1.5">
            <span className="h-px flex-1" style={{ background: 'rgba(255,255,255,0.25)' }} />
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-[8px] font-bold text-white">
              fails check → reprocess
            </span>
            <span className="h-px flex-1" style={{ background: 'rgba(255,255,255,0.25)' }} />
          </div>

          <Panel className="mt-3 p-2">
            <div className="flex items-center gap-1.5">
              <motion.span
                className="h-1.5 w-1.5 rounded-full bg-emerald-300"
                animate={active ? { opacity: [1, 0.3, 1] } : {}}
                transition={loop(active, 1.4)}
              />
              <span className="text-[9px] font-semibold text-white/90">
                128 fields · 7 duplicates removed
              </span>
            </div>
          </Panel>
        </div>
      </div>
    </Frame>
  );
}

/* ── 02 · Natural language analytics ─────────────────────────────────────── */

function NLQuery({ active }: { active: boolean }) {
  return (
    <Frame kind="nlquery" label="NL Analytics">
      <div className="flex flex-1 flex-col justify-center gap-2.5">
        <Panel className="flex items-center gap-2 px-2.5 py-2">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" opacity="0.7">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
          <span className="text-[9.5px] font-medium text-white/95">
            Which regions grew last quarter?
          </span>
          <motion.span
            className="ml-auto h-3 w-[1.5px] bg-white"
            animate={active ? { opacity: [1, 0, 1] } : { opacity: 0.6 }}
            transition={loop(active, 1.1)}
          />
        </Panel>

        <div className="flex items-center gap-1.5 pl-1">
          <span className="rounded-full bg-white/25 px-2 py-0.5 text-[8px] font-bold text-white">
            intent
          </span>
          <span className="rounded-full bg-white/25 px-2 py-0.5 text-[8px] font-bold text-white">
            retrieve
          </span>
          <span className="rounded-full bg-white/25 px-2 py-0.5 text-[8px] font-bold text-white">
            format
          </span>
        </div>

        <Panel className="space-y-1.5 p-2.5">
          {[
            { label: 'North', v: 82 },
            { label: 'West', v: 61 },
            { label: 'South', v: 38 },
          ].map((r, i) => (
            <div key={r.label} className="flex items-center gap-2">
              <span className="w-8 text-[8.5px] font-semibold text-white/80">{r.label}</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/20">
                <motion.div
                  className="h-full rounded-full bg-white/85"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${r.v}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.2 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </div>
          ))}
        </Panel>
      </div>
    </Frame>
  );
}

/* ── 03 · Invoice analytics dashboard ────────────────────────────────────── */

function Analytics({ active }: { active: boolean }) {
  const bars = [42, 68, 55, 88, 72, 96];
  return (
    <Frame kind="analytics" label="AI Analytics">
      <div className="flex flex-1 flex-col justify-center gap-2.5">
        <div className="flex gap-2">
          {[
            { k: 'Invoices', v: '1,284' },
            { k: 'Flagged', v: '23' },
          ].map((t) => (
            <Panel key={t.k} className="flex-1 px-2.5 py-2">
              <span className="block text-[8px] font-bold uppercase tracking-wider text-white/60">
                {t.k}
              </span>
              <span className="block text-[14px] font-bold leading-tight text-white">{t.v}</span>
            </Panel>
          ))}
        </div>

        <Panel className="flex h-[62px] items-end gap-1.5 p-2.5">
          {bars.map((b, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-sm bg-white/80"
              initial={{ height: 0 }}
              whileInView={{ height: `${b}%` }}
              viewport={{ once: true }}
              animate={active ? { opacity: [0.7, 1, 0.7] } : {}}
              transition={
                active
                  ? loop(active, 2, i * 0.15)
                  : { duration: 0.8, delay: 0.15 + i * 0.08, ease: [0.16, 1, 0.3, 1] }
              }
            />
          ))}
        </Panel>
      </div>
    </Frame>
  );
}

/* ── 04 · MESH shift roster ──────────────────────────────────────────────── */

function Roster({ active }: { active: boolean }) {
  const grid = [
    [1, 1, 0, 1, 0],
    [0, 1, 1, 0, 1],
    [1, 0, 1, 1, 0],
  ];
  return (
    <Frame kind="roster" label="Shift Management">
      <div className="flex flex-1 flex-col justify-center gap-2">
        <div className="flex gap-1.5 pl-[38px]">
          {['M', 'T', 'W', 'T', 'F'].map((d, i) => (
            <span key={i} className="flex-1 text-center text-[8px] font-bold text-white/60">
              {d}
            </span>
          ))}
        </div>

        {grid.map((row, r) => (
          <div key={r} className="flex items-center gap-1.5">
            <span className="w-[34px] truncate text-[8.5px] font-semibold text-white/75">
              {['A. Ray', 'M. Kaur', 'J. Sen'][r]}
            </span>
            {row.map((on, c) => (
              <motion.div
                key={c}
                className="h-4 flex-1 rounded"
                style={{ background: on ? 'rgba(255,255,255,0.82)' : 'rgba(255,255,255,0.16)' }}
                initial={{ scaleY: 0.3, opacity: 0 }}
                whileInView={{ scaleY: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 + (r * 5 + c) * 0.025 }}
              />
            ))}
          </div>
        ))}

        <Panel className="mt-1 flex items-center gap-1.5 px-2 py-1.5">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-emerald-300"
            animate={active ? { opacity: [1, 0.25, 1] } : {}}
            transition={loop(active, 1.3)}
          />
          <span className="text-[8.5px] font-semibold text-white/90">
            Punched in · reconciled
          </span>
        </Panel>
      </div>
    </Frame>
  );
}

/* ── 05 · SwellSign eSignature ───────────────────────────────────────────── */

function Signature({ active }: { active: boolean }) {
  return (
    <Frame kind="signature" label="eSignature">
      <div className="flex flex-1 items-center gap-3">
        <Panel className="flex-1 space-y-1.5 p-2.5">
          <Line w="70%" o={0.75} />
          <Line w="100%" o={0.4} />
          <Line w="88%" o={0.4} />
          <Line w="94%" o={0.4} />
          <div className="!mt-3 border-t border-dashed border-white/30 pt-2">
            <svg width="100%" height="22" viewBox="0 0 120 22" fill="none">
              <motion.path
                d="M4 16c8-12 14 4 20-4s10 10 17 2 12 6 20-2 14 6 22-2"
                stroke="#fff"
                strokeWidth="1.8"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
              />
            </svg>
          </div>
        </Panel>

        <div className="flex w-[62px] flex-none flex-col gap-1.5">
          {['Draft', 'Sent', 'Signed', 'Archived'].map((s, i) => (
            <motion.div
              key={s}
              className="flex items-center gap-1.5"
              animate={active ? { opacity: [0.5, 1, 0.5] } : { opacity: i < 3 ? 1 : 0.5 }}
              transition={loop(active, 2.6, i * 0.35)}
            >
              <span
                className="h-1.5 w-1.5 flex-none rounded-full"
                style={{ background: i < 3 ? '#fff' : 'rgba(255,255,255,0.4)' }}
              />
              <span className="text-[8.5px] font-semibold text-white/85">{s}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ── 06 · CRM kanban ─────────────────────────────────────────────────────── */

function Kanban({ active }: { active: boolean }) {
  const cols = [
    { t: 'New', n: 3 },
    { t: 'Qualified', n: 2 },
    { t: 'Won', n: 2 },
  ];
  return (
    <Frame kind="kanban" label="Enterprise CRM">
      <div className="flex flex-1 gap-2">
        {cols.map((col, ci) => (
          <div key={col.t} className="flex flex-1 flex-col gap-1.5">
            <span className="text-[8px] font-bold uppercase tracking-wider text-white/60">
              {col.t}
            </span>
            {Array.from({ length: col.n }).map((_, i) => (
              <motion.div
                key={i}
                className="rounded-md border border-white/20 bg-white/[.16] p-1.5"
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                animate={active && ci === 1 && i === 0 ? { y: [0, -3, 0] } : {}}
                transition={
                  active && ci === 1 && i === 0
                    ? loop(active, 1.8)
                    : { duration: 0.45, delay: 0.1 + (ci * 3 + i) * 0.07 }
                }
              >
                <Line w="76%" h={3.5} o={0.75} />
                <span className="mt-1 block">
                  <Line w="52%" h={3} o={0.4} />
                </span>
              </motion.div>
            ))}
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ── 07 · B2B research widgets ───────────────────────────────────────────── */

function Widgets({ active }: { active: boolean }) {
  return (
    <Frame kind="widgets" label="Research Dashboards">
      <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-2">
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="rounded-lg border border-white/20 bg-white/[.13] p-2"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 * i }}
          >
            <Line w="58%" h={3.5} o={0.6} />
            {i % 2 === 0 ? (
              <svg width="100%" height="24" viewBox="0 0 60 24" fill="none" className="mt-1.5">
                <motion.path
                  d="M2 20 12 12 22 16 32 6 42 10 58 3"
                  stroke="#fff"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.9"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + i * 0.1 }}
                />
              </svg>
            ) : (
              <div className="mt-2 flex h-[24px] items-end gap-1">
                {[40, 70, 52, 88].map((h, j) => (
                  <motion.span
                    key={j}
                    className="flex-1 rounded-sm bg-white/80"
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    animate={active ? { opacity: [0.6, 1, 0.6] } : {}}
                    transition={
                      active ? loop(active, 2, j * 0.2) : { duration: 0.6, delay: 0.25 + j * 0.06 }
                    }
                  />
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </Frame>
  );
}

/* ── 08 · POS receipt ────────────────────────────────────────────────────── */

function Receipt({ active }: { active: boolean }) {
  const items = [
    ['Plywood 8mm', '₹1,240'],
    ['Adhesive 5L', '₹  620'],
    ['Hinges ×12', '₹  360'],
  ];
  return (
    <Frame kind="receipt" label="POS & Inventory">
      <div className="flex flex-1 items-center justify-center">
        <motion.div
          className="w-[62%] rounded-md bg-white/[.92] p-2.5 shadow-lg"
          initial={{ y: -14, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-center text-[8px] font-bold uppercase tracking-[0.12em] text-amber-900">
            Tax Invoice
          </p>
          <div className="my-1.5 border-t border-dashed border-amber-900/30" />
          {items.map(([n, v], i) => (
            <motion.div
              key={n}
              className="flex justify-between text-[8px] font-medium text-amber-950"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 + i * 0.1 }}
            >
              <span className="truncate">{n}</span>
              <span className="tabular-nums">{v}</span>
            </motion.div>
          ))}
          <div className="my-1.5 border-t border-dashed border-amber-900/30" />
          <div className="flex justify-between text-[9px] font-bold text-amber-950">
            <span>GST incl.</span>
            <motion.span
              className="tabular-nums"
              animate={active ? { opacity: [0.6, 1, 0.6] } : {}}
              transition={loop(active, 1.8)}
            >
              ₹2,220
            </motion.span>
          </div>
        </motion.div>
      </div>
    </Frame>
  );
}

/* ── 09 · Realtime collaboration ─────────────────────────────────────────── */

function Call({ active }: { active: boolean }) {
  return (
    <Frame kind="call" label="Realtime Collaboration">
      <div className="flex flex-1 flex-col gap-2">
        <div className="grid flex-1 grid-cols-3 gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="relative flex items-center justify-center rounded-md border border-white/20 bg-white/[.14]"
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.09 }}
            >
              <span className="h-5 w-5 rounded-full bg-white/70" />
              {i === 0 && (
                <motion.span
                  className="absolute inset-0 rounded-md border-2 border-emerald-300"
                  animate={active ? { opacity: [0.3, 1, 0.3] } : { opacity: 0.5 }}
                  transition={loop(active, 1.6)}
                />
              )}
            </motion.div>
          ))}
        </div>

        <Panel className="flex items-center gap-2 px-2 py-1.5">
          <span className="flex gap-0.5">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="h-1 w-1 rounded-full bg-white/80"
                animate={active ? { y: [0, -2.5, 0] } : {}}
                transition={loop(active, 1, i * 0.15)}
              />
            ))}
          </span>
          <span className="text-[8.5px] font-medium text-white/85">
            Screen sharing · SSO secured
          </span>
        </Panel>
      </div>
    </Frame>
  );
}

/* ── 10 · FinTrack ───────────────────────────────────────────────────────── */

function Finance({ active }: { active: boolean }) {
  return (
    <Frame kind="finance" label="Financial Tracking">
      <div className="flex flex-1 flex-col justify-center gap-2">
        <Panel className="p-2.5">
          <div className="flex items-baseline justify-between">
            <span className="text-[8px] font-bold uppercase tracking-wider text-white/60">
              Portfolio
            </span>
            <span className="text-[11px] font-bold tabular-nums text-white">₹48.2L</span>
          </div>
          <svg width="100%" height="34" viewBox="0 0 120 34" fill="none" className="mt-1">
            <motion.path
              d="M2 30 18 22 34 26 50 14 66 18 82 8 100 12 118 3"
              stroke="#fff"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.3, ease: 'easeInOut' }}
            />
            <motion.circle
              cx="118"
              cy="3"
              r="2.5"
              fill="#fff"
              animate={active ? { opacity: [1, 0.3, 1] } : {}}
              transition={loop(active, 1.4)}
            />
          </svg>
        </Panel>

        <div className="flex gap-1.5">
          {['PDF report', 'SMS alert'].map((c) => (
            <span
              key={c}
              className="flex-1 rounded-md border border-white/20 bg-white/[.14] px-2 py-1.5 text-center text-[8px] font-semibold text-white/90"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ── 11 · Survey portal ──────────────────────────────────────────────────── */

function Survey({ active }: { active: boolean }) {
  return (
    <Frame kind="survey" label="Survey Portal">
      <div className="flex flex-1 flex-col justify-center gap-2">
        {[0, 1, 2].map((q) => (
          <Panel key={q} className="p-2">
            <Line w={q === 0 ? '78%' : q === 1 ? '62%' : '70%'} h={3.5} o={0.7} />
            <div className="mt-1.5 flex gap-1">
              {[0, 1, 2, 3].map((o) => (
                <motion.span
                  key={o}
                  className="h-3 flex-1 rounded-sm"
                  style={{
                    background:
                      o === (q + 1) % 4 ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.18)',
                  }}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  animate={active && o === (q + 1) % 4 ? { opacity: [0.6, 1, 0.6] } : {}}
                  transition={
                    active && o === (q + 1) % 4
                      ? loop(active, 2, q * 0.3)
                      : { delay: 0.1 + (q * 4 + o) * 0.03 }
                  }
                />
              ))}
            </div>
          </Panel>
        ))}
        <span className="text-[8px] font-semibold text-white/60">Q3 · 4 business units</span>
      </div>
    </Frame>
  );
}

/* ── 12 · EduManage attendance ───────────────────────────────────────────── */

function Attendance({ active }: { active: boolean }) {
  const marks = [1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 0];
  return (
    <Frame kind="attendance" label="School Management">
      <div className="flex flex-1 flex-col justify-center gap-2.5">
        <div className="flex gap-1.5">
          {['Admin', 'Teacher', 'Parent', 'Student'].map((r, i) => (
            <span
              key={r}
              className="flex-1 rounded-full border border-white/20 bg-white/[.14] py-1 text-center text-[7.5px] font-bold text-white/85"
              style={{ opacity: i === 1 ? 1 : 0.65 }}
            >
              {r}
            </span>
          ))}
        </div>

        <Panel className="p-2.5">
          <span className="mb-1.5 block text-[8px] font-bold uppercase tracking-wider text-white/60">
            Attendance · Class VIII
          </span>
          <div className="grid grid-cols-6 gap-1">
            {marks.map((m, i) => (
              <motion.span
                key={i}
                className="flex h-4 items-center justify-center rounded-sm"
                style={{ background: m ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.18)' }}
                initial={{ scale: 0.4, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.08 + i * 0.03 }}
              >
                {m === 1 && (
                  <svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="#312e81" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                )}
              </motion.span>
            ))}
          </div>
        </Panel>
      </div>
    </Frame>
  );
}

/* ── 13 · Marketing website ──────────────────────────────────────────────── */

function Website({ active }: { active: boolean }) {
  return (
    <Frame kind="website" label="Website">
      <div className="flex flex-1 items-center">
        <div className="w-full overflow-hidden rounded-md border border-white/25 bg-white/[.14]">
          {/* Browser chrome */}
          <div className="flex items-center gap-1 border-b border-white/20 px-2 py-1.5">
            {['#f87171', '#fbbf24', '#4ade80'].map((c) => (
              <span key={c} className="h-1.5 w-1.5 rounded-full" style={{ background: c, opacity: 0.7 }} />
            ))}
            <span className="ml-1.5 h-2 flex-1 rounded-full bg-white/25" />
          </div>

          <div className="space-y-1.5 p-2.5">
            <Line w="62%" h={6} o={0.85} />
            <Line w="86%" h={3.5} o={0.45} />
            <div className="!mt-2.5 grid grid-cols-3 gap-1.5">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="h-7 rounded bg-white/25"
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  animate={active ? { y: [0, -2, 0] } : {}}
                  transition={active ? loop(active, 2.2, i * 0.2) : { delay: 0.15 + i * 0.08 }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ── 14 · Restaurant deals ───────────────────────────────────────────────── */

function Deals({ active }: { active: boolean }) {
  return (
    <Frame kind="deals" label="Deals Platform">
      <div className="flex flex-1 flex-col justify-center gap-1.5">
        {[
          ['Spice Route', '40% off'],
          ['Cafe Onda', 'BOGO'],
          ['Green Bowl', '25% off'],
        ].map(([n, d], i) => (
          <motion.div
            key={n}
            className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/[.14] p-2"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 + i * 0.1 }}
          >
            <span className="h-6 w-6 flex-none rounded-md bg-white/30" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[9px] font-bold text-white">{n}</span>
              <Line w="52%" h={3} o={0.45} />
            </span>
            <motion.span
              className="flex-none rounded-full bg-white px-2 py-0.5 text-[8px] font-extrabold text-rose-700"
              animate={active ? { scale: [1, 1.07, 1] } : {}}
              transition={loop(active, 1.8, i * 0.25)}
            >
              {d}
            </motion.span>
          </motion.div>
        ))}
      </div>
    </Frame>
  );
}

/* ── 15 · Storefront product ─────────────────────────────────────────────── */

function Storefront({ active }: { active: boolean }) {
  return (
    <Frame kind="storefront" label="E-Commerce">
      <div className="flex flex-1 items-center gap-2.5">
        <motion.div
          className="h-[74px] w-[52px] flex-none rounded-lg bg-white/[.28]"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          animate={active ? { y: [0, -3, 0] } : {}}
          transition={active ? loop(active, 2.6) : { duration: 0.5 }}
        />
        <div className="min-w-0 flex-1 space-y-1.5">
          <Line w="72%" h={5} o={0.85} />
          <Line w="94%" h={3} o={0.4} />
          <div className="flex items-center gap-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <svg key={i} width="8" height="8" viewBox="0 0 24 24" fill="#fff" opacity={i < 4 ? 0.9 : 0.35}>
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
          <motion.span
            className="!mt-2.5 block rounded-full bg-white px-2.5 py-1 text-center text-[8.5px] font-extrabold text-orange-700"
            animate={active ? { scale: [1, 1.04, 1] } : {}}
            transition={loop(active, 1.9)}
          >
            Add to cart
          </motion.span>
        </div>
      </div>
    </Frame>
  );
}

/* ── 16 · Product catalog ────────────────────────────────────────────────── */

function Catalog({ active }: { active: boolean }) {
  return (
    <Frame kind="catalog" label="Product Catalog">
      <div className="flex flex-1 flex-col gap-2">
        <div className="flex gap-1">
          {['All', 'Marine', 'Commercial'].map((c, i) => (
            <span
              key={c}
              className="rounded-full border border-white/25 px-2 py-0.5 text-[7.5px] font-bold text-white"
              style={{ background: i === 0 ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.12)' }}
            >
              {c}
            </span>
          ))}
        </div>
        <div className="grid flex-1 grid-cols-3 gap-1.5">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <motion.div
              key={i}
              className="rounded-md border border-white/20 bg-white/[.15] p-1"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              animate={active && i === 2 ? { y: [0, -3, 0] } : {}}
              transition={active && i === 2 ? loop(active, 2) : { duration: 0.35, delay: i * 0.05 }}
            >
              <span className="mb-1 block h-6 rounded bg-white/30" />
              <Line w="80%" h={2.5} o={0.55} />
            </motion.div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ── 17 · Tailor measurements ────────────────────────────────────────────── */

function Measure({ active }: { active: boolean }) {
  const fields = [
    ['Chest', '38"'],
    ['Waist', '32"'],
    ['Length', '29"'],
  ];
  return (
    <Frame kind="measure" label="Tailor Management">
      <div className="flex flex-1 flex-col justify-center gap-2">
        <Panel className="space-y-1 p-2.5">
          {fields.map(([k, v], i) => (
            <motion.div
              key={k}
              className="flex items-center justify-between"
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
            >
              <span className="text-[8.5px] font-medium text-white/70">{k}</span>
              <span className="text-[9px] font-bold tabular-nums text-white">{v}</span>
            </motion.div>
          ))}
        </Panel>

        <div className="flex items-center gap-1">
          {['Cut', 'Stitch', 'Ready'].map((s, i) => (
            <div key={s} className="flex flex-1 items-center gap-1">
              <motion.span
                className="flex-1 rounded-full py-1 text-center text-[7.5px] font-bold text-white"
                style={{
                  background: i <= 1 ? 'rgba(255,255,255,0.32)' : 'rgba(255,255,255,0.14)',
                }}
                animate={active && i === 1 ? { opacity: [0.6, 1, 0.6] } : {}}
                transition={loop(active, 1.7)}
              >
                {s}
              </motion.span>
            </div>
          ))}
        </div>

        <span className="text-[8px] font-semibold text-white/60">
          WhatsApp update sent
        </span>
      </div>
    </Frame>
  );
}

/* ── Full stack layers ───────────────────────────────────────────────────── */

function Stack({ active }: { active: boolean }) {
  const layers = [
    { t: 'Next.js · React', o: 0.9 },
    { t: 'Node.js · NestJS', o: 0.68 },
    { t: 'PostgreSQL · MongoDB', o: 0.46 },
  ];
  return (
    <Frame kind="stack" label="Full Stack">
      <div className="flex flex-1 flex-col justify-center gap-2">
        {layers.map((l, i) => (
          <motion.div
            key={l.t}
            className="rounded-lg border border-white/25 px-2.5 py-2.5"
            style={{ background: `rgba(255,255,255,${0.1 + (2 - i) * 0.05})` }}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            animate={active ? { x: [0, 4, 0] } : {}}
            transition={active ? loop(active, 2.4, i * 0.25) : { duration: 0.5, delay: 0.1 + i * 0.1 }}
          >
            <span className="text-[9px] font-bold text-white" style={{ opacity: l.o }}>
              {l.t}
            </span>
          </motion.div>
        ))}

        <div className="mt-1 flex items-center justify-center gap-1.5">
          <span className="text-[8px] font-semibold text-white/60">typed end to end</span>
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-white/80"
            animate={active ? { opacity: [1, 0.3, 1] } : {}}
            transition={loop(active, 1.5)}
          />
        </div>
      </div>
    </Frame>
  );
}

/* ── Backend infrastructure ──────────────────────────────────────────────── */

function Infra({ active }: { active: boolean }) {
  return (
    <Frame kind="infra" label="Infrastructure">
      <div className="flex flex-1 flex-col justify-center gap-2">
        {/* Job queue */}
        <Panel className="p-2">
          <span className="mb-1.5 block text-[8px] font-bold uppercase tracking-wider text-white/55">
            Job queue
          </span>
          <div className="flex gap-1">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <motion.span
                key={i}
                className="h-3 flex-1 rounded-sm"
                style={{ background: i < 3 ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.2)' }}
                animate={active ? { opacity: [0.45, 1, 0.45] } : {}}
                transition={loop(active, 1.8, i * 0.12)}
              />
            ))}
          </div>
        </Panel>

        {/* Containers */}
        <div className="flex gap-1.5">
          {['api', 'worker', 'redis'].map((c, i) => (
            <motion.div
              key={c}
              className="flex-1 rounded-md border border-white/20 bg-white/[.14] py-1.5 text-center"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
            >
              <motion.span
                className="mx-auto mb-1 block h-1.5 w-1.5 rounded-full bg-emerald-300"
                animate={active ? { opacity: [1, 0.25, 1] } : {}}
                transition={loop(active, 1.4, i * 0.3)}
              />
              <span className="text-[8px] font-bold text-white/85">{c}</span>
            </motion.div>
          ))}
        </div>

        <span className="text-[8px] font-semibold text-white/55">
          docker · autoscaled · monitored
        </span>
      </div>
    </Frame>
  );
}

/* ── Registry ────────────────────────────────────────────────────────────── */

const VISUALS: Record<VisualKind, (p: { active: boolean }) => JSX.Element> = {
  pipeline: Pipeline,
  nlquery: NLQuery,
  analytics: Analytics,
  roster: Roster,
  signature: Signature,
  kanban: Kanban,
  widgets: Widgets,
  receipt: Receipt,
  call: Call,
  finance: Finance,
  survey: Survey,
  attendance: Attendance,
  website: Website,
  deals: Deals,
  storefront: Storefront,
  catalog: Catalog,
  measure: Measure,
  stack: Stack,
  infra: Infra,
};

export default function ProjectVisual({
  kind,
  active = false,
}: {
  kind: VisualKind;
  active?: boolean;
}) {
  const Component = VISUALS[kind] ?? Widgets;
  return <Component active={active} />;
}
