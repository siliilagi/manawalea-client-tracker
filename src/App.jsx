import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { Plus, X, Pencil, Trash2, ArrowLeft, Check, Camera } from "lucide-react";

/* ---------------------------------------------------------------
   Manawaleʻa Health and Fitness — client tracker
   Palette pulled from the islands, not from SaaS defaults:
   paʻa stone paper, taro purple, ʻilima gold, kalo-leaf green.
----------------------------------------------------------------*/

const COLORS = {
  bone: "#F1EFE6",
  surface: "#FFFFFF",
  border: "#E4DFD2",
  ink: "#242019",
  muted: "#8A7D6C",
  taro: "#4E2E56",
  taroDark: "#3A2140",
  ilima: "#D48A3B",
  ilimaSoft: "#F3DCB8",
  kalo: "#4B6B4E",
  kaloSoft: "#DCE7DD",
  rust: "#A8452B",
  rustSoft: "#F0DAD2",
};

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,500;1,6..72,600&family=Public+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');

  .mhf * { box-sizing: border-box; }
  .mhf {
    background: ${COLORS.bone};
    color: ${COLORS.ink};
    font-family: 'Public Sans', sans-serif;
    min-height: 100%;
    padding: 28px 20px 64px;
  }
  .mhf .mono { font-family: 'IBM Plex Mono', monospace; font-variant-numeric: tabular-nums; }
  .mhf .serif { font-family: 'Newsreader', serif; }

  .mhf-shell { max-width: 1040px; margin: 0 auto; }

  /* ---- topbar / brand ---- */
  .mhf-topbar { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 36px; flex-wrap: wrap; }
  .mhf-brand { display: flex; align-items: center; gap: 12px; }
  .mhf-mark {
    width: 42px; height: 42px; border-radius: 50%;
    background: ${COLORS.taro}; color: ${COLORS.ilimaSoft};
    display: flex; align-items: center; justify-content: center;
    font-family: 'Newsreader', serif; font-style: italic; font-size: 20px; flex-shrink: 0;
  }
  .mhf-brand-name { font-family: 'Newsreader', serif; font-style: italic; font-size: 22px; line-height: 1.1; }
  .mhf-brand-sub { font-size: 10.5px; letter-spacing: 0.14em; text-transform: uppercase; color: ${COLORS.muted}; margin-top: 2px; }

  /* ---- buttons ---- */
  .mhf-btn {
    display: inline-flex; align-items: center; gap: 6px;
    font-family: 'Public Sans', sans-serif; font-size: 13.5px; font-weight: 600;
    padding: 9px 16px; border-radius: 8px; border: 1px solid transparent;
    cursor: pointer; transition: background .15s ease, border-color .15s ease, transform .1s ease;
    white-space: nowrap;
  }
  .mhf-btn:active { transform: translateY(1px); }
  .mhf-btn-primary { background: ${COLORS.taro}; color: #fff; }
  .mhf-btn-primary:hover { background: ${COLORS.taroDark}; }
  .mhf-btn-gold { background: ${COLORS.ilima}; color: #fff; }
  .mhf-btn-gold:hover { background: #bd7a2f; }
  .mhf-btn-ghost { background: transparent; color: ${COLORS.ink}; border-color: ${COLORS.border}; }
  .mhf-btn-ghost:hover { background: ${COLORS.surface}; border-color: ${COLORS.taro}; }
  .mhf-btn-danger { background: transparent; color: ${COLORS.rust}; border-color: ${COLORS.rustSoft}; }
  .mhf-btn-danger:hover { background: ${COLORS.rustSoft}; }
  .mhf-btn-sm { padding: 6px 11px; font-size: 12.5px; }
  .mhf-icon-btn {
    display: inline-flex; align-items: center; justify-content: center;
    width: 30px; height: 30px; border-radius: 7px; border: 1px solid ${COLORS.border};
    background: ${COLORS.surface}; color: ${COLORS.muted}; cursor: pointer;
    transition: all .15s ease;
  }
  .mhf-icon-btn:hover { color: ${COLORS.ink}; border-color: ${COLORS.taro}; }
  .mhf-icon-btn.danger:hover { color: ${COLORS.rust}; border-color: ${COLORS.rust}; background: ${COLORS.rustSoft}; }

  .mhf-btn:focus-visible, .mhf-icon-btn:focus-visible, .mhf-input:focus-visible, .mhf-card:focus-visible, .mhf-textarea:focus-visible {
    outline: 2px solid ${COLORS.ilima}; outline-offset: 2px;
  }

  /* ---- roster ---- */
  .mhf-eyebrow { font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: ${COLORS.muted}; margin-bottom: 6px; }
  .mhf-h1 { font-family: 'Newsreader', serif; font-size: 30px; font-weight: 500; margin: 0 0 26px; }

  .mhf-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(258px, 1fr)); gap: 18px; }

  .mhf-card {
    background: ${COLORS.surface}; border: 1px solid ${COLORS.border}; border-radius: 14px;
    padding: 18px; cursor: pointer; text-align: left; width: 100%;
    transition: border-color .15s ease, transform .15s ease, box-shadow .15s ease;
    animation: mhfRise .35s ease both;
  }
  .mhf-card:hover { border-color: ${COLORS.taro}; transform: translateY(-2px); box-shadow: 0 8px 20px -12px rgba(36,32,25,0.35); }

  .mhf-card-top { display: flex; align-items: center; gap: 13px; margin-bottom: 14px; }
  .mhf-card-name { font-family: 'Newsreader', serif; font-size: 18px; font-weight: 500; }
  .mhf-card-weights { font-size: 12.5px; color: ${COLORS.muted}; margin-top: 2px; }
  .mhf-card-weights b { color: ${COLORS.ink}; font-weight: 600; }

  .mhf-chip-row { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 12px; }
  .mhf-chip {
    font-size: 11.5px; font-weight: 600; padding: 4px 9px; border-radius: 999px;
    background: ${COLORS.bone}; color: ${COLORS.ink}; border: 1px solid ${COLORS.border};
  }
  .mhf-chip.p { color: ${COLORS.taro}; border-color: #e2d3e5; background: #f6effa; }
  .mhf-chip.c { color: ${COLORS.ilima}; border-color: ${COLORS.ilimaSoft}; background: #fdf3e5; }
  .mhf-chip.f { color: ${COLORS.kalo}; border-color: ${COLORS.kaloSoft}; background: #f0f6f0; }
  .mhf-kcal { margin-top: 8px; font-size: 12.5px; color: ${COLORS.muted}; }
  .mhf-kcal b { color: ${COLORS.ink}; font-family: 'IBM Plex Mono', monospace; }

  /* ---- progress ring ---- */
  .mhf-ring-wrap { position: relative; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .mhf-ring-pct { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-family: 'IBM Plex Mono', monospace; font-weight: 600; }
  .mhf-ring-photo { position: absolute; border-radius: 50%; object-fit: cover; }
  .mhf-ring-badge {
    position: absolute; bottom: -3px; right: -3px;
    background: ${COLORS.ilima}; color: #fff; font-family: 'IBM Plex Mono', monospace;
    font-size: 9.5px; font-weight: 700; padding: 2px 5px; border-radius: 999px;
    border: 2px solid ${COLORS.bone};
  }
  .mhf-avatar-edit {
    position: absolute; bottom: -2px; right: -2px;
    width: 26px; height: 26px; border-radius: 50%; border: 2px solid ${COLORS.surface};
    background: ${COLORS.taro}; color: #fff; display: flex; align-items: center; justify-content: center;
    cursor: pointer; transition: background .15s ease;
  }
  .mhf-avatar-edit:hover { background: ${COLORS.taroDark}; }

  /* ---- detail view ---- */
  .mhf-detail { animation: mhfRise .3s ease both; }
  .mhf-back { display: inline-flex; align-items: center; gap: 6px; background: none; border: none; color: ${COLORS.muted}; font-size: 13px; font-weight: 600; cursor: pointer; padding: 6px 0; margin-bottom: 18px; }
  .mhf-back:hover { color: ${COLORS.taro}; }

  .mhf-detail-header { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 26px; flex-wrap: wrap; }
  .mhf-detail-id { display: flex; align-items: center; gap: 16px; }
  .mhf-detail-name { font-family: 'Newsreader', serif; font-size: 30px; font-weight: 500; }
  .mhf-detail-sub { font-size: 13px; color: ${COLORS.muted}; margin-top: 3px; }
  .mhf-detail-actions { display: flex; gap: 8px; }

  .mhf-panel { background: ${COLORS.surface}; border: 1px solid ${COLORS.border}; border-radius: 14px; padding: 20px 22px; margin-bottom: 18px; }
  .mhf-panel-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
  .mhf-panel-title { font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: ${COLORS.muted}; font-weight: 700; }

  .mhf-two-col { display: grid; grid-template-columns: 1.4fr 1fr; gap: 18px; align-items: start; }
  @media (max-width: 760px) { .mhf-two-col { grid-template-columns: 1fr; } }

  .mhf-input, .mhf-textarea, .mhf-select {
    width: 100%; font-family: 'Public Sans', sans-serif; font-size: 13.5px; color: ${COLORS.ink};
    background: ${COLORS.bone}; border: 1px solid ${COLORS.border}; border-radius: 8px; padding: 9px 11px;
  }
  .mhf-textarea { resize: vertical; min-height: 64px; font-family: 'Public Sans', sans-serif; }
  .mhf-field-label { display: block; font-size: 11.5px; font-weight: 600; color: ${COLORS.muted}; margin-bottom: 5px; }
  .mhf-field { margin-bottom: 12px; }
  .mhf-field-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(90px, 1fr)); gap: 10px; }

  .mhf-macro-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
  @media (max-width: 520px) { .mhf-macro-grid { grid-template-columns: repeat(2, 1fr); } }
  .mhf-macro-stat { background: ${COLORS.bone}; border: 1px solid ${COLORS.border}; border-radius: 10px; padding: 12px; text-align: center; }
  .mhf-macro-val { font-family: 'IBM Plex Mono', monospace; font-size: 19px; font-weight: 600; }
  .mhf-macro-label { font-size: 10.5px; letter-spacing: 0.08em; text-transform: uppercase; color: ${COLORS.muted}; margin-top: 3px; }

  .mhf-workout-row { display: grid; grid-template-columns: 78px 1fr 90px auto; gap: 12px; align-items: center; padding: 11px 0; border-bottom: 1px solid ${COLORS.border}; }
  .mhf-workout-row:last-child { border-bottom: none; }
  .mhf-workout-day { font-size: 11px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: ${COLORS.taro}; }
  .mhf-workout-ex { font-size: 14px; font-weight: 600; }
  .mhf-workout-notes { font-size: 12px; color: ${COLORS.muted}; margin-top: 2px; }
  .mhf-workout-sets { font-family: 'IBM Plex Mono', monospace; font-size: 13px; color: ${COLORS.ink}; text-align: right; }
  .mhf-workout-actions { display: flex; gap: 6px; }

  .mhf-empty { color: ${COLORS.muted}; font-size: 13px; padding: 10px 0; }

  .mhf-history-row { display: flex; justify-content: space-between; align-items: baseline; padding: 8px 0; border-bottom: 1px solid ${COLORS.border}; font-size: 13px; }
  .mhf-history-row:last-child { border-bottom: none; }
  .mhf-history-date { color: ${COLORS.muted}; font-size: 11.5px; }
  .mhf-history-weight { font-family: 'IBM Plex Mono', monospace; font-weight: 600; }
  .mhf-history-notes { color: ${COLORS.muted}; font-size: 12px; flex-basis: 100%; margin-top: 2px; }

  /* ---- progress photos ---- */
  .mhf-photo-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); gap: 10px; }
  .mhf-photo-thumb {
    position: relative; aspect-ratio: 1; border-radius: 10px; overflow: hidden;
    border: 1px solid ${COLORS.border}; cursor: pointer; background: ${COLORS.bone};
  }
  .mhf-photo-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .mhf-photo-date {
    position: absolute; left: 0; right: 0; bottom: 0; padding: 4px 6px;
    background: linear-gradient(transparent, rgba(36,32,25,0.75));
    color: #fff; font-size: 10px; font-weight: 600;
  }
  .mhf-photo-add {
    aspect-ratio: 1; border-radius: 10px; border: 1.5px dashed ${COLORS.border};
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px;
    color: ${COLORS.muted}; cursor: pointer; font-size: 11px; font-weight: 600; background: ${COLORS.bone};
    transition: border-color .15s ease, color .15s ease;
  }
  .mhf-photo-add:hover { border-color: ${COLORS.taro}; color: ${COLORS.taro}; }

  .mhf-lightbox-img { width: 100%; border-radius: 10px; display: block; max-height: 58vh; object-fit: contain; background: ${COLORS.bone}; }
  .mhf-lightbox-meta { display: flex; justify-content: space-between; align-items: center; margin-top: 14px; }

  .mhf-checkin-preview { position: relative; border-radius: 10px; overflow: hidden; border: 1px solid ${COLORS.border}; flex-shrink: 0; }
  .mhf-checkin-preview img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .mhf-checkin-preview button {
    position: absolute; top: 2px; right: 2px; width: 18px; height: 18px; border-radius: 50%;
    background: rgba(36,32,25,0.7); color: #fff; border: none; display: flex; align-items: center; justify-content: center; cursor: pointer;
  }

  /* ---- modal / confirm ---- */
  .mhf-overlay {
    position: fixed; inset: 0; background: rgba(36,32,25,0.45);
    display: flex; align-items: center; justify-content: center; padding: 20px; z-index: 50;
    animation: mhfFade .15s ease both;
  }
  .mhf-modal {
    background: ${COLORS.surface}; border-radius: 16px; padding: 26px; width: 100%; max-width: 420px;
    max-height: 88vh; overflow-y: auto; animation: mhfRise .2s ease both;
  }
  .mhf-modal-title { font-family: 'Newsreader', serif; font-size: 20px; margin-bottom: 16px; }
  .mhf-modal-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 18px; }

  @keyframes mhfRise { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes mhfFade { from { opacity: 0; } to { opacity: 1; } }

  @media (prefers-reduced-motion: reduce) {
    .mhf * { animation: none !important; transition: none !important; }
  }
`;

/* ---------------------------------------------------------------
   utils
----------------------------------------------------------------*/
let idCounter = 1000;
const uid = () => `id-${idCounter++}-${Math.random().toString(36).slice(2, 7)}`;

const fmtW = (n) => (Number.isInteger(n) ? `${n}` : n.toFixed(1));

const formatDateShort = (d) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });

const todayISO = () => new Date().toISOString().slice(0, 10);

function getProgress(client) {
  const start = client.weightHistory[0]?.weight ?? client.currentWeight;
  const goal = client.goalWeight;
  if (start === goal) return 1;
  const ratio = (client.currentWeight - start) / (goal - start);
  return Math.max(0, Math.min(1, ratio));
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/* ---------------------------------------------------------------
   mock data
----------------------------------------------------------------*/
const initialClients = [
  {
    id: "kaimana",
    name: "Kaimana Akana",
    goalWeight: 190,
    avatarUrl: "https://api.dicebear.com/7.x/notionists/svg?seed=Kaimana%20Akana&backgroundColor=f1efe6",
    progressPhotos: [],
    macros: { protein: 190, carbs: 220, fat: 70, calories: 2350 },
    weightHistory: [
      { date: "2026-06-22", weight: 224, notes: "Starting check-in" },
      { date: "2026-06-29", weight: 222.4, notes: "" },
      { date: "2026-07-06", weight: 221, notes: "" },
      { date: "2026-07-13", weight: 219.5, notes: "Felt strong this week" },
      { date: "2026-07-20", weight: 218.8, notes: "" },
      { date: "2026-07-27", weight: 217.2, notes: "" },
      { date: "2026-08-03", weight: 216.5, notes: "" },
      { date: "2026-08-10", weight: 215.1, notes: "" },
      { date: "2026-08-17", weight: 214, notes: "New squat PR" },
    ],
    workoutPlan: [
      { id: uid(), day: "Mon", exercise: "Back Squat", sets: 4, reps: "6-8", notes: "Add 5 lb next session" },
      { id: uid(), day: "Wed", exercise: "Bench Press", sets: 4, reps: "6-8", notes: "" },
      { id: uid(), day: "Fri", exercise: "Deadlift", sets: 3, reps: "5", notes: "Focus on bracing" },
      { id: uid(), day: "Sat", exercise: "Incline Walk", sets: 1, reps: "30 min", notes: "Zone 2" },
    ],
  },
  {
    id: "sarah",
    name: "Sarah Chen",
    goalWeight: 130,
    avatarUrl: "https://api.dicebear.com/7.x/notionists/svg?seed=Sarah%20Chen&backgroundColor=f1efe6",
    progressPhotos: [],
    macros: { protein: 120, carbs: 140, fat: 50, calories: 1650 },
    weightHistory: [
      { date: "2026-06-22", weight: 150.2, notes: "Starting check-in" },
      { date: "2026-06-29", weight: 148.6, notes: "" },
      { date: "2026-07-06", weight: 147.5, notes: "" },
      { date: "2026-07-13", weight: 146.8, notes: "" },
      { date: "2026-07-20", weight: 145.6, notes: "Busy week, still on track" },
      { date: "2026-07-27", weight: 144.9, notes: "" },
      { date: "2026-08-03", weight: 143.7, notes: "" },
      { date: "2026-08-10", weight: 143, notes: "" },
      { date: "2026-08-17", weight: 142, notes: "" },
    ],
    workoutPlan: [
      { id: uid(), day: "Mon", exercise: "Full Body Circuit", sets: 3, reps: "12-15", notes: "Keep rest short" },
      { id: uid(), day: "Wed", exercise: "Lower Body Strength", sets: 4, reps: "10", notes: "" },
      { id: uid(), day: "Fri", exercise: "Upper Body Strength", sets: 4, reps: "10", notes: "" },
      { id: uid(), day: "Sun", exercise: "Recovery Walk", sets: 1, reps: "45 min", notes: "" },
    ],
  },
  {
    id: "marcus",
    name: "Marcus Bell",
    goalWeight: 195,
    avatarUrl: "https://api.dicebear.com/7.x/notionists/svg?seed=Marcus%20Bell&backgroundColor=f1efe6",
    progressPhotos: [],
    macros: { protein: 180, carbs: 300, fat: 70, calories: 2700 },
    weightHistory: [
      { date: "2026-06-22", weight: 168.4, notes: "Starting check-in" },
      { date: "2026-06-29", weight: 169.8, notes: "" },
      { date: "2026-07-06", weight: 171, notes: "" },
      { date: "2026-07-13", weight: 172.6, notes: "" },
      { date: "2026-07-20", weight: 173.9, notes: "Appetite up, good sign" },
      { date: "2026-07-27", weight: 175.2, notes: "" },
      { date: "2026-08-03", weight: 176, notes: "" },
      { date: "2026-08-10", weight: 177.1, notes: "" },
      { date: "2026-08-17", weight: 178, notes: "" },
    ],
    workoutPlan: [
      { id: uid(), day: "Mon", exercise: "Bench Press", sets: 5, reps: "5", notes: "Working up to a new 1RM attempt" },
      { id: uid(), day: "Tue", exercise: "Deadlift", sets: 4, reps: "5", notes: "" },
      { id: uid(), day: "Thu", exercise: "Overhead Press", sets: 4, reps: "6-8", notes: "" },
      { id: uid(), day: "Fri", exercise: "Front Squat", sets: 4, reps: "6", notes: "" },
    ],
  },
  {
    id: "leilani",
    name: "Leilani Kahale",
    goalWeight: 150,
    avatarUrl: "https://api.dicebear.com/7.x/notionists/svg?seed=Leilani%20Kahale&backgroundColor=f1efe6",
    progressPhotos: [],
    macros: { protein: 140, carbs: 150, fat: 55, calories: 1800 },
    weightHistory: [
      { date: "2026-06-22", weight: 172, notes: "Starting check-in" },
      { date: "2026-06-29", weight: 170.5, notes: "" },
      { date: "2026-07-06", weight: 169.8, notes: "" },
      { date: "2026-07-13", weight: 169.6, notes: "Plateau week" },
      { date: "2026-07-20", weight: 168.9, notes: "" },
      { date: "2026-07-27", weight: 167.5, notes: "" },
      { date: "2026-08-03", weight: 167.2, notes: "" },
      { date: "2026-08-10", weight: 166, notes: "" },
      { date: "2026-08-17", weight: 165, notes: "Back on track" },
    ],
    workoutPlan: [
      { id: uid(), day: "Tue", exercise: "Kettlebell Circuit", sets: 4, reps: "12", notes: "" },
      { id: uid(), day: "Thu", exercise: "Lower Body + Core", sets: 3, reps: "12", notes: "" },
      { id: uid(), day: "Sat", exercise: "Hike", sets: 1, reps: "10k steps", notes: "Prioritize outdoor time" },
    ],
  },
  {
    id: "jordan",
    name: "Jordan Reyes",
    goalWeight: 180,
    avatarUrl: "https://api.dicebear.com/7.x/notionists/svg?seed=Jordan%20Reyes&backgroundColor=f1efe6",
    progressPhotos: [],
    macros: { protein: 170, carbs: 190, fat: 65, calories: 2150 },
    weightHistory: [
      { date: "2026-06-22", weight: 207, notes: "Starting check-in" },
      { date: "2026-06-29", weight: 205.2, notes: "" },
      { date: "2026-07-06", weight: 203.8, notes: "" },
      { date: "2026-07-13", weight: 202.1, notes: "" },
      { date: "2026-07-20", weight: 200.9, notes: "" },
      { date: "2026-07-27", weight: 200, notes: "Broke 200!" },
      { date: "2026-08-03", weight: 199.2, notes: "" },
      { date: "2026-08-10", weight: 198.6, notes: "" },
      { date: "2026-08-17", weight: 198, notes: "" },
    ],
    workoutPlan: [
      { id: uid(), day: "Mon", exercise: "Push Day", sets: 4, reps: "8-10", notes: "" },
      { id: uid(), day: "Wed", exercise: "Pull Day", sets: 4, reps: "8-10", notes: "" },
      { id: uid(), day: "Fri", exercise: "Leg Day", sets: 4, reps: "8-10", notes: "" },
    ],
  },
];

/* ---------------------------------------------------------------
   ProgressRing — the signature element
----------------------------------------------------------------*/
function ProgressRing({ progress, size = 56, stroke = 5, showLabel = true, photoUrl = null }) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const dash = circumference * progress;
  const pct = Math.round(progress * 100);
  const photoSize = size - stroke * 2 - 6;
  return (
    <span className="mhf-ring-wrap" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={COLORS.border} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={COLORS.ilima}
          strokeWidth={stroke}
          strokeDasharray={`${dash} ${circumference - dash}`}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      {photoUrl ? (
        <>
          <img
            src={photoUrl}
            alt=""
            className="mhf-ring-photo"
            style={{ width: photoSize, height: photoSize, top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
          />
          {showLabel && <span className="mhf-ring-badge">{pct}%</span>}
        </>
      ) : (
        showLabel && (
          <span className="mhf-ring-pct" style={{ fontSize: size < 70 ? 11 : 14 }}>
            {pct}%
          </span>
        )
      )}
    </span>
  );
}

/* ---------------------------------------------------------------
   PhotoUploadButton — a label wrapping a hidden file input.
   Wrap any trigger element (icon, button) as children.
----------------------------------------------------------------*/
function PhotoUploadButton({ onFile, children, className, label }) {
  const handleChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await fileToDataUrl(file);
    onFile(dataUrl);
    e.target.value = "";
  };
  return (
    <label className={className} aria-label={label} style={{ cursor: "pointer" }} onClick={(e) => e.stopPropagation()}>
      {children}
      <input type="file" accept="image/*" onChange={handleChange} style={{ display: "none" }} />
    </label>
  );
}

/* ---------------------------------------------------------------
   ConfirmDialog
----------------------------------------------------------------*/
function ConfirmDialog({ title, message, confirmLabel = "Delete", onConfirm, onCancel }) {
  return (
    <div className="mhf-overlay" onClick={onCancel}>
      <div className="mhf-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 360 }}>
        <div className="mhf-modal-title">{title}</div>
        <p style={{ fontSize: 13.5, color: COLORS.muted, margin: 0 }}>{message}</p>
        <div className="mhf-modal-actions">
          <button className="mhf-btn mhf-btn-ghost" onClick={onCancel}>
            Cancel
          </button>
          <button className="mhf-btn mhf-btn-danger" style={{ borderColor: COLORS.rust }} onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   AddClientModal
----------------------------------------------------------------*/
function AddClientModal({ onAdd, onClose }) {
  const [form, setForm] = useState({
    name: "",
    currentWeight: "",
    goalWeight: "",
    protein: "",
    carbs: "",
    fat: "",
    calories: "",
  });
  const [avatarUrl, setAvatarUrl] = useState(null);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const canSubmit = form.name.trim() && form.currentWeight && form.goalWeight;

  const submit = () => {
    if (!canSubmit) return;
    const cw = parseFloat(form.currentWeight);
    onAdd({
      id: uid(),
      name: form.name.trim(),
      goalWeight: parseFloat(form.goalWeight),
      avatarUrl,
      progressPhotos: [],
      macros: {
        protein: parseFloat(form.protein) || 0,
        carbs: parseFloat(form.carbs) || 0,
        fat: parseFloat(form.fat) || 0,
        calories: parseFloat(form.calories) || 0,
      },
      weightHistory: [{ date: todayISO(), weight: cw, notes: "Starting check-in" }],
      workoutPlan: [],
    });
    onClose();
  };

  return (
    <div className="mhf-overlay" onClick={onClose}>
      <div className="mhf-modal" onClick={(e) => e.stopPropagation()}>
        <div className="mhf-modal-title">Add a client</div>

        <div className="mhf-field" style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ position: "relative", display: "inline-flex" }}>
            <ProgressRing progress={0} size={52} stroke={5} showLabel={false} photoUrl={avatarUrl} />
            <PhotoUploadButton onFile={setAvatarUrl} className="mhf-avatar-edit" label="Add profile photo">
              <Camera size={12} />
            </PhotoUploadButton>
          </span>
          <div>
            <div className="mhf-field-label" style={{ marginBottom: 2 }}>
              Profile photo
            </div>
            <div style={{ fontSize: 11.5, color: COLORS.muted }}>Optional — tap the icon to upload</div>
          </div>
        </div>

        <div className="mhf-field">
          <label className="mhf-field-label">Name</label>
          <input className="mhf-input" value={form.name} onChange={set("name")} placeholder="Client name" autoFocus />
        </div>

        <div className="mhf-field-row" style={{ marginBottom: 12 }}>
          <div>
            <label className="mhf-field-label">Current weight (lb)</label>
            <input className="mhf-input" type="number" step="0.1" value={form.currentWeight} onChange={set("currentWeight")} />
          </div>
          <div>
            <label className="mhf-field-label">Goal weight (lb)</label>
            <input className="mhf-input" type="number" step="0.1" value={form.goalWeight} onChange={set("goalWeight")} />
          </div>
        </div>

        <label className="mhf-field-label">Macro targets (optional)</label>
        <div className="mhf-field-row" style={{ marginBottom: 12 }}>
          <input className="mhf-input" type="number" placeholder="P (g)" value={form.protein} onChange={set("protein")} />
          <input className="mhf-input" type="number" placeholder="C (g)" value={form.carbs} onChange={set("carbs")} />
          <input className="mhf-input" type="number" placeholder="F (g)" value={form.fat} onChange={set("fat")} />
        </div>
        <div className="mhf-field">
          <input className="mhf-input" type="number" placeholder="Calories / day" value={form.calories} onChange={set("calories")} />
        </div>

        <div className="mhf-modal-actions">
          <button className="mhf-btn mhf-btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button className="mhf-btn mhf-btn-primary" onClick={submit} disabled={!canSubmit} style={{ opacity: canSubmit ? 1 : 0.5 }}>
            Add client
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   ClientCard
----------------------------------------------------------------*/
function ClientCard({ client, onOpen }) {
  const progress = getProgress(client);
  const m = client.macros;
  return (
    <button className="mhf-card" onClick={onOpen}>
      <div className="mhf-card-top">
        <ProgressRing progress={progress} size={52} stroke={5} photoUrl={client.avatarUrl} />
        <div>
          <div className="mhf-card-name">{client.name}</div>
          <div className="mhf-card-weights">
            <b className="mono">{fmtW(client.currentWeight)}</b> → {fmtW(client.goalWeight)} lb
          </div>
        </div>
      </div>
      <div className="mhf-chip-row">
        <span className="mhf-chip p">P {m.protein}g</span>
        <span className="mhf-chip c">C {m.carbs}g</span>
        <span className="mhf-chip f">F {m.fat}g</span>
      </div>
      <div className="mhf-kcal">
        <b className="mono">{m.calories.toLocaleString()}</b> kcal / day
      </div>
    </button>
  );
}

/* ---------------------------------------------------------------
   WeightChart
----------------------------------------------------------------*/
function WeightChart({ client }) {
  const data = client.weightHistory.map((p) => ({ ...p, label: formatDateShort(p.date) }));
  const weights = data.map((d) => d.weight).concat(client.goalWeight);
  const min = Math.floor(Math.min(...weights) - 3);
  const max = Math.ceil(Math.max(...weights) + 3);

  return (
    <div style={{ width: "100%", height: 240 }}>
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 10, right: 18, bottom: 0, left: -18 }}>
          <CartesianGrid stroke={COLORS.border} vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize: 11, fill: COLORS.muted }} axisLine={{ stroke: COLORS.border }} tickLine={false} />
          <YAxis domain={[min, max]} tick={{ fontSize: 11, fill: COLORS.muted }} axisLine={false} tickLine={false} width={40} />
          <Tooltip
            contentStyle={{ borderRadius: 10, border: `1px solid ${COLORS.border}`, fontSize: 12.5, fontFamily: "Public Sans, sans-serif" }}
            formatter={(v) => [`${fmtW(v)} lb`, "Weight"]}
          />
          <ReferenceLine
            y={client.goalWeight}
            stroke={COLORS.taro}
            strokeDasharray="4 4"
            label={{ value: `Goal ${fmtW(client.goalWeight)}`, position: "insideTopRight", fill: COLORS.taro, fontSize: 11, fontWeight: 600 }}
          />
          <Line
            type="monotone"
            dataKey="weight"
            stroke={COLORS.kalo}
            strokeWidth={2.5}
            dot={{ r: 3.5, fill: COLORS.ilima, stroke: COLORS.ilima }}
            activeDot={{ r: 5, fill: COLORS.ilima }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ---------------------------------------------------------------
   CheckInForm
----------------------------------------------------------------*/
function CheckInForm({ onSubmit }) {
  const [weight, setWeight] = useState("");
  const [notes, setNotes] = useState("");
  const [photo, setPhoto] = useState(null);

  const submit = () => {
    if (!weight) return;
    onSubmit({ date: todayISO(), weight: parseFloat(weight), notes: notes.trim(), photo });
    setWeight("");
    setNotes("");
    setPhoto(null);
  };

  return (
    <div>
      <div className="mhf-field-row" style={{ marginBottom: 10 }}>
        <div>
          <label className="mhf-field-label">Weight today (lb)</label>
          <input className="mhf-input" type="number" step="0.1" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="e.g. 212.4" />
        </div>
        <div style={{ gridColumn: "span 2" }}>
          <label className="mhf-field-label">Notes</label>
          <input className="mhf-input" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="How's it going?" />
        </div>
      </div>

      <div className="mhf-field" style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {photo ? (
          <div className="mhf-checkin-preview" style={{ width: 56, height: 56 }}>
            <img src={photo} alt="Progress preview" />
            <button type="button" onClick={() => setPhoto(null)} aria-label="Remove photo">
              <X size={11} />
            </button>
          </div>
        ) : (
          <PhotoUploadButton onFile={setPhoto} className="mhf-btn mhf-btn-ghost mhf-btn-sm" label="Attach a progress photo">
            <Camera size={13} /> Attach photo
          </PhotoUploadButton>
        )}
      </div>

      <button className="mhf-btn mhf-btn-primary" onClick={submit} disabled={!weight} style={{ opacity: weight ? 1 : 0.5 }}>
        <Plus size={14} /> Log check-in
      </button>
    </div>
  );
}

/* ---------------------------------------------------------------
   MacroPanel
----------------------------------------------------------------*/
function MacroPanel({ macros, onSave }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(macros);

  const startEdit = () => {
    setDraft(macros);
    setEditing(true);
  };
  const save = () => {
    onSave({
      protein: parseFloat(draft.protein) || 0,
      carbs: parseFloat(draft.carbs) || 0,
      fat: parseFloat(draft.fat) || 0,
      calories: parseFloat(draft.calories) || 0,
    });
    setEditing(false);
  };

  return (
    <div className="mhf-panel">
      <div className="mhf-panel-head">
        <span className="mhf-panel-title">Macro &amp; calorie targets</span>
        {!editing ? (
          <button className="mhf-icon-btn" onClick={startEdit} aria-label="Edit macro targets">
            <Pencil size={14} />
          </button>
        ) : (
          <div style={{ display: "flex", gap: 6 }}>
            <button className="mhf-icon-btn" onClick={() => setEditing(false)} aria-label="Cancel">
              <X size={14} />
            </button>
            <button className="mhf-icon-btn" onClick={save} aria-label="Save macro targets">
              <Check size={14} />
            </button>
          </div>
        )}
      </div>

      {!editing ? (
        <div className="mhf-macro-grid">
          <div className="mhf-macro-stat">
            <div className="mhf-macro-val" style={{ color: COLORS.taro }}>
              {macros.protein}g
            </div>
            <div className="mhf-macro-label">Protein</div>
          </div>
          <div className="mhf-macro-stat">
            <div className="mhf-macro-val" style={{ color: COLORS.ilima }}>
              {macros.carbs}g
            </div>
            <div className="mhf-macro-label">Carbs</div>
          </div>
          <div className="mhf-macro-stat">
            <div className="mhf-macro-val" style={{ color: COLORS.kalo }}>
              {macros.fat}g
            </div>
            <div className="mhf-macro-label">Fat</div>
          </div>
          <div className="mhf-macro-stat">
            <div className="mhf-macro-val">{macros.calories.toLocaleString()}</div>
            <div className="mhf-macro-label">Calories</div>
          </div>
        </div>
      ) : (
        <div className="mhf-field-row">
          <div>
            <label className="mhf-field-label">Protein (g)</label>
            <input className="mhf-input" type="number" value={draft.protein} onChange={(e) => setDraft({ ...draft, protein: e.target.value })} />
          </div>
          <div>
            <label className="mhf-field-label">Carbs (g)</label>
            <input className="mhf-input" type="number" value={draft.carbs} onChange={(e) => setDraft({ ...draft, carbs: e.target.value })} />
          </div>
          <div>
            <label className="mhf-field-label">Fat (g)</label>
            <input className="mhf-input" type="number" value={draft.fat} onChange={(e) => setDraft({ ...draft, fat: e.target.value })} />
          </div>
          <div>
            <label className="mhf-field-label">Calories</label>
            <input className="mhf-input" type="number" value={draft.calories} onChange={(e) => setDraft({ ...draft, calories: e.target.value })} />
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------
   WorkoutPlanPanel
----------------------------------------------------------------*/
function WorkoutRow({ item, onSave, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(item);

  if (editing) {
    return (
      <div style={{ padding: "12px 0", borderBottom: `1px solid ${COLORS.border}` }}>
        <div className="mhf-field-row" style={{ marginBottom: 8 }}>
          <input className="mhf-input" value={draft.day} onChange={(e) => setDraft({ ...draft, day: e.target.value })} placeholder="Day" />
          <input
            className="mhf-input"
            style={{ gridColumn: "span 2" }}
            value={draft.exercise}
            onChange={(e) => setDraft({ ...draft, exercise: e.target.value })}
            placeholder="Exercise"
          />
        </div>
        <div className="mhf-field-row" style={{ marginBottom: 8 }}>
          <input className="mhf-input" value={draft.sets} onChange={(e) => setDraft({ ...draft, sets: e.target.value })} placeholder="Sets" />
          <input className="mhf-input" value={draft.reps} onChange={(e) => setDraft({ ...draft, reps: e.target.value })} placeholder="Reps" />
          <input
            className="mhf-input"
            style={{ gridColumn: "span 2" }}
            value={draft.notes}
            onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
            placeholder="Notes"
          />
        </div>
        <div style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
          <button className="mhf-btn mhf-btn-ghost mhf-btn-sm" onClick={() => setEditing(false)}>
            Cancel
          </button>
          <button
            className="mhf-btn mhf-btn-primary mhf-btn-sm"
            onClick={() => {
              onSave(draft);
              setEditing(false);
            }}
          >
            Save
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mhf-workout-row">
      <div className="mhf-workout-day">{item.day}</div>
      <div>
        <div className="mhf-workout-ex">{item.exercise}</div>
        {item.notes && <div className="mhf-workout-notes">{item.notes}</div>}
      </div>
      <div className="mhf-workout-sets">
        {item.sets} × {item.reps}
      </div>
      <div className="mhf-workout-actions">
        <button className="mhf-icon-btn" onClick={() => setEditing(true)} aria-label={`Edit ${item.exercise}`}>
          <Pencil size={13} />
        </button>
        <button className="mhf-icon-btn danger" onClick={onDelete} aria-label={`Delete ${item.exercise}`}>
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
}

function WorkoutPlanPanel({ plan, onAdd, onUpdate, onDelete }) {
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState({ day: "", exercise: "", sets: "", reps: "", notes: "" });

  const submitAdd = () => {
    if (!draft.exercise.trim()) return;
    onAdd({ id: uid(), ...draft, sets: draft.sets || "-", reps: draft.reps || "-" });
    setDraft({ day: "", exercise: "", sets: "", reps: "", notes: "" });
    setAdding(false);
  };

  return (
    <div className="mhf-panel">
      <div className="mhf-panel-head">
        <span className="mhf-panel-title">Current workout plan</span>
        {!adding && (
          <button className="mhf-icon-btn" onClick={() => setAdding(true)} aria-label="Add workout">
            <Plus size={14} />
          </button>
        )}
      </div>

      {plan.length === 0 && !adding && <div className="mhf-empty">No workouts logged yet. Add the first one.</div>}

      {plan.map((item) => (
        <WorkoutRow key={item.id} item={item} onSave={(updated) => onUpdate(item.id, updated)} onDelete={() => onDelete(item.id)} />
      ))}

      {adding && (
        <div style={{ paddingTop: plan.length ? 14 : 0 }}>
          <div className="mhf-field-row" style={{ marginBottom: 8 }}>
            <input className="mhf-input" value={draft.day} onChange={(e) => setDraft({ ...draft, day: e.target.value })} placeholder="Day (e.g. Mon)" autoFocus />
            <input
              className="mhf-input"
              style={{ gridColumn: "span 2" }}
              value={draft.exercise}
              onChange={(e) => setDraft({ ...draft, exercise: e.target.value })}
              placeholder="Exercise"
            />
          </div>
          <div className="mhf-field-row" style={{ marginBottom: 10 }}>
            <input className="mhf-input" value={draft.sets} onChange={(e) => setDraft({ ...draft, sets: e.target.value })} placeholder="Sets" />
            <input className="mhf-input" value={draft.reps} onChange={(e) => setDraft({ ...draft, reps: e.target.value })} placeholder="Reps" />
            <input
              className="mhf-input"
              style={{ gridColumn: "span 2" }}
              value={draft.notes}
              onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
              placeholder="Notes (optional)"
            />
          </div>
          <div style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
            <button className="mhf-btn mhf-btn-ghost mhf-btn-sm" onClick={() => setAdding(false)}>
              Cancel
            </button>
            <button className="mhf-btn mhf-btn-primary mhf-btn-sm" onClick={submitAdd}>
              Add to plan
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------
   ProgressPhotosPanel
----------------------------------------------------------------*/
function ProgressPhotosPanel({ photos, onAdd, onDelete }) {
  const [lightbox, setLightbox] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const handleAdd = (dataUrl) => onAdd({ id: uid(), date: todayISO(), url: dataUrl });

  return (
    <div className="mhf-panel">
      <div className="mhf-panel-head">
        <span className="mhf-panel-title">Progress photos</span>
      </div>

      {photos.length === 0 && <div className="mhf-empty">No progress photos yet.</div>}

      <div className="mhf-photo-grid">
        {photos.map((p) => (
          <div key={p.id} className="mhf-photo-thumb" onClick={() => setLightbox(p)}>
            <img src={p.url} alt={`Progress photo, ${formatDateShort(p.date)}`} />
            <span className="mhf-photo-date">{formatDateShort(p.date)}</span>
          </div>
        ))}
        <PhotoUploadButton onFile={handleAdd} className="mhf-photo-add" label="Add a progress photo">
          <Plus size={17} />
          Add
        </PhotoUploadButton>
      </div>

      {lightbox && (
        <div className="mhf-overlay" onClick={() => setLightbox(null)}>
          <div className="mhf-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 460 }}>
            <img src={lightbox.url} alt="" className="mhf-lightbox-img" />
            <div className="mhf-lightbox-meta">
              <span style={{ fontSize: 12.5, color: COLORS.muted }}>{formatDateShort(lightbox.date)}</span>
              <button
                className="mhf-btn mhf-btn-danger mhf-btn-sm"
                onClick={() => {
                  setConfirmDelete(lightbox.id);
                  setLightbox(null);
                }}
              >
                <Trash2 size={13} /> Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmDelete && (
        <ConfirmDialog
          title="Remove this photo?"
          message="This progress photo will be permanently removed."
          onCancel={() => setConfirmDelete(null)}
          onConfirm={() => {
            onDelete(confirmDelete);
            setConfirmDelete(null);
          }}
        />
      )}
    </div>
  );
}

/* ---------------------------------------------------------------
   ClientDetail
----------------------------------------------------------------*/
function ClientDetail({
  client,
  onBack,
  onDeleteClient,
  onAddCheckIn,
  onUpdateMacros,
  onAddWorkout,
  onUpdateWorkout,
  onDeleteWorkout,
  onUpdateAvatar,
  onAddProgressPhoto,
  onDeleteProgressPhoto,
}) {
  const [confirmDeleteClient, setConfirmDeleteClient] = useState(false);
  const [confirmDeleteWorkout, setConfirmDeleteWorkout] = useState(null);

  const progress = getProgress(client);
  const history = [...client.weightHistory].reverse();

  return (
    <div className="mhf-detail">
      <button className="mhf-back" onClick={onBack}>
        <ArrowLeft size={15} /> Back to roster
      </button>

      <div className="mhf-detail-header">
        <div className="mhf-detail-id">
          <span style={{ position: "relative", display: "inline-flex" }}>
            <ProgressRing progress={progress} size={64} stroke={6} photoUrl={client.avatarUrl} />
            <PhotoUploadButton onFile={onUpdateAvatar} className="mhf-avatar-edit" label="Change profile photo">
              <Camera size={13} />
            </PhotoUploadButton>
          </span>
          <div>
            <div className="mhf-detail-name">{client.name}</div>
            <div className="mhf-detail-sub">
              <span className="mono">{fmtW(client.currentWeight)} lb</span> now · goal <span className="mono">{fmtW(client.goalWeight)} lb</span>
            </div>
          </div>
        </div>
        <div className="mhf-detail-actions">
          <button className="mhf-btn mhf-btn-danger" onClick={() => setConfirmDeleteClient(true)}>
            <Trash2 size={14} /> Remove client
          </button>
        </div>
      </div>

      <div className="mhf-two-col">
        <div>
          <div className="mhf-panel">
            <div className="mhf-panel-head">
              <span className="mhf-panel-title">Weight trend</span>
            </div>
            <WeightChart client={client} />
          </div>

          <MacroPanel macros={client.macros} onSave={onUpdateMacros} />

          <WorkoutPlanPanel
            plan={client.workoutPlan}
            onAdd={onAddWorkout}
            onUpdate={onUpdateWorkout}
            onDelete={(itemId) => setConfirmDeleteWorkout(itemId)}
          />
        </div>

        <div>
          <div className="mhf-panel">
            <div className="mhf-panel-head">
              <span className="mhf-panel-title">Log a check-in</span>
            </div>
            <CheckInForm onSubmit={onAddCheckIn} />
          </div>

          <ProgressPhotosPanel photos={client.progressPhotos} onAdd={onAddProgressPhoto} onDelete={onDeleteProgressPhoto} />

          <div className="mhf-panel">
            <div className="mhf-panel-head">
              <span className="mhf-panel-title">Check-in history</span>
            </div>
            {history.map((h, i) => (
              <div className="mhf-history-row" key={i}>
                {h.photo && (
                  <span className="mhf-checkin-preview" style={{ width: 30, height: 30 }}>
                    <img src={h.photo} alt="" />
                  </span>
                )}
                <span className="mhf-history-date">{formatDateShort(h.date)}</span>
                <span className="mhf-history-weight mono">{fmtW(h.weight)} lb</span>
                {h.notes && <span className="mhf-history-notes">{h.notes}</span>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {confirmDeleteClient && (
        <ConfirmDialog
          title="Remove this client?"
          message={`This deletes ${client.name}'s profile, history, and workout plan. This can't be undone.`}
          onCancel={() => setConfirmDeleteClient(false)}
          onConfirm={() => {
            setConfirmDeleteClient(false);
            onDeleteClient();
          }}
        />
      )}

      {confirmDeleteWorkout && (
        <ConfirmDialog
          title="Remove this workout?"
          message="This entry will be removed from the current plan."
          onCancel={() => setConfirmDeleteWorkout(null)}
          onConfirm={() => {
            onDeleteWorkout(confirmDeleteWorkout);
            setConfirmDeleteWorkout(null);
          }}
        />
      )}
    </div>
  );
}

/* ---------------------------------------------------------------
   App
----------------------------------------------------------------*/
export default function App() {
  const [clients, setClients] = useState(initialClients);
  const [selectedId, setSelectedId] = useState(null);
  const [showAddClient, setShowAddClient] = useState(false);

  const selected = clients.find((c) => c.id === selectedId);

  const withClient = (id, fn) => setClients((prev) => prev.map((c) => (c.id === id ? fn(c) : c)));

  const addCheckIn = (id, entry) =>
    withClient(id, (c) => ({
      ...c,
      currentWeight: entry.weight,
      weightHistory: [...c.weightHistory, entry],
      progressPhotos: entry.photo
        ? [...c.progressPhotos, { id: uid(), date: entry.date, url: entry.photo }]
        : c.progressPhotos,
    }));

  const updateMacros = (id, macros) => withClient(id, (c) => ({ ...c, macros }));

  const updateAvatar = (id, url) => withClient(id, (c) => ({ ...c, avatarUrl: url }));

  const addProgressPhoto = (id, photo) => withClient(id, (c) => ({ ...c, progressPhotos: [...c.progressPhotos, photo] }));

  const deleteProgressPhoto = (id, photoId) =>
    withClient(id, (c) => ({ ...c, progressPhotos: c.progressPhotos.filter((p) => p.id !== photoId) }));

  const addWorkout = (id, item) => withClient(id, (c) => ({ ...c, workoutPlan: [...c.workoutPlan, item] }));

  const updateWorkout = (id, itemId, updated) =>
    withClient(id, (c) => ({
      ...c,
      workoutPlan: c.workoutPlan.map((w) => (w.id === itemId ? { ...updated, id: itemId } : w)),
    }));

  const deleteWorkout = (id, itemId) => withClient(id, (c) => ({ ...c, workoutPlan: c.workoutPlan.filter((w) => w.id !== itemId) }));

  const addClient = (client) => setClients((prev) => [...prev, { ...client, currentWeight: client.weightHistory[0].weight }]);

  const deleteClient = (id) => {
    setClients((prev) => prev.filter((c) => c.id !== id));
    setSelectedId(null);
  };

  // derive currentWeight for display purposes
  const clientsWithCurrent = clients.map((c) => ({
    ...c,
    currentWeight: c.weightHistory[c.weightHistory.length - 1].weight,
  }));
  const selectedWithCurrent = clientsWithCurrent.find((c) => c.id === selectedId);

  return (
    <div className="mhf">
      <style>{CSS}</style>
      <div className="mhf-shell">
        <div className="mhf-topbar">
          <div className="mhf-brand">
            <span className="mhf-mark">M</span>
            <div>
              <div className="mhf-brand-name">Manawaleʻa</div>
              <div className="mhf-brand-sub">Health &amp; Fitness</div>
            </div>
          </div>
          {!selected && (
            <button className="mhf-btn mhf-btn-primary" onClick={() => setShowAddClient(true)}>
              <Plus size={15} /> Add client
            </button>
          )}
        </div>

        {!selectedWithCurrent ? (
          <div>
            <div className="mhf-eyebrow">Client roster · {clientsWithCurrent.length} active</div>
            <h1 className="mhf-h1">Good to see you.</h1>
            <div className="mhf-grid">
              {clientsWithCurrent.map((c) => (
                <ClientCard key={c.id} client={c} onOpen={() => setSelectedId(c.id)} />
              ))}
            </div>
          </div>
        ) : (
          <ClientDetail
            client={selectedWithCurrent}
            onBack={() => setSelectedId(null)}
            onDeleteClient={() => deleteClient(selectedWithCurrent.id)}
            onAddCheckIn={(entry) => addCheckIn(selectedWithCurrent.id, entry)}
            onUpdateMacros={(macros) => updateMacros(selectedWithCurrent.id, macros)}
            onAddWorkout={(item) => addWorkout(selectedWithCurrent.id, item)}
            onUpdateWorkout={(itemId, updated) => updateWorkout(selectedWithCurrent.id, itemId, updated)}
            onDeleteWorkout={(itemId) => deleteWorkout(selectedWithCurrent.id, itemId)}
            onUpdateAvatar={(url) => updateAvatar(selectedWithCurrent.id, url)}
            onAddProgressPhoto={(photo) => addProgressPhoto(selectedWithCurrent.id, photo)}
            onDeleteProgressPhoto={(photoId) => deleteProgressPhoto(selectedWithCurrent.id, photoId)}
          />
        )}
      </div>

      {showAddClient && <AddClientModal onAdd={addClient} onClose={() => setShowAddClient(false)} />}
    </div>
  );
}
