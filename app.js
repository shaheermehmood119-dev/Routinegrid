/* ═══════════════════════════════════════════════════════════════════
   ROUTINEGRID — APPLICATION ENGINE
   Preserves routinegrid_v2 localStorage + Supabase schema
   ═══════════════════════════════════════════════════════════════════ */

// Google Analytics initialization (externalized for strict CSP)
window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', 'G-QMM44XW2L6');

/* ── LUCIDE MONOCHROME SVG ICONS (1.75px stroke) ──────────────────── */
const ICONS = {
    checkSquare: '<polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    barChart: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    timer: '<line x1="10" y1="2" x2="14" y2="2"/><line x1="12" y1="14" x2="15" y2="11"/><circle cx="12" cy="14" r="8"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    chevronLeft: '<polyline points="15 18 9 12 15 6"/>',
    chevronRight: '<polyline points="9 18 15 12 9 6"/>',
    panelLeftClose: '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/><path d="m16 15-3-3 3-3"/>',
    panelLeftOpen: '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/><path d="m14 9 3 3-3 3"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    pause: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
    rotateCcw: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    skipForward: '<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    refreshCw: '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
    logOut: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
    trash2: '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
    maximize: '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>',
    edit2: '<path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>',
    arrowUp: '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
    arrowDown: '<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>'
};

function svgIcon(name, size = 18) {
    const body = ICONS[name] || '';
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

function hydrateStaticIcons() {
    document.querySelectorAll('[data-icon]').forEach((el) => {
        const name = el.getAttribute('data-icon');
        if (name && ICONS[name]) {
            el.innerHTML = svgIcon(name, 18);
        }
    });
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
        if (!btn.innerHTML.trim()) btn.innerHTML = svgIcon('x', 18);
    });
    const railBtn = document.getElementById('rail-collapse-btn');
    if (railBtn) railBtn.innerHTML = svgIcon('panelLeftClose', 18);
}

/* ── SUPABASE CLIENT & AUTH ───────────────────────────────────────── */
const SUPABASE_URL = 'https://fsaghxaosbaumposjjzo.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZzYWdoeGFvc2JhdW1wb3NqanpvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM3MDEzNjAsImV4cCI6MjA5OTI3NzM2MH0.ljV1gqD68fSFkcqIsKn-BtmboAYUIaisiIZjO44rGbk';

let supabaseClient = null;
try {
    if (window.supabase && typeof window.supabase.createClient === 'function') {
        supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    }
} catch (e) {
    console.warn('Supabase initialization failed:', e);
}

let currentUser = null;
let currentProfile = null;
let _supabaseSaveTimer = null;
let _syncLock = null;
const SUPABASE_SAVE_DEBOUNCE = 800;
const OFFLINE_QUEUE_KEY = 'routinegrid_offline_queue';

/* ── STATE & CONFIG ───────────────────────────────────────────────── */
const STORAGE_KEY = 'routinegrid_v2';
const POMO_STORAGE_KEY = 'routinegrid_pomo_v1';
const THEME_STORAGE_KEY = 'routinegrid_theme';
const XP_PER_CHECK = 10;
const XP_PER_LEVEL = 100;
const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const HABIT_ICONS = ['⚡', '💧', '🏋️', '📖', '🧘', '🌅', '🧠', '✍️', '🏃', '💤', '🥗', '🎯'];

const DEFAULT_HABITS = [
    { id: 1, name: 'Wake Up Before 7 AM', emoji: '🌅', category: 'Lifestyle', frequency: 'daily', description: '', target: '', reminder: '', paused: false, history: {} },
    { id: 2, name: 'Drink 2L of Water', emoji: '💧', category: 'Health', frequency: 'daily', description: '', target: '2L', reminder: '', paused: false, history: {} },
    { id: 3, name: '30 Min Exercise', emoji: '🏋️', category: 'Health', frequency: 'daily', description: '', target: '30 min', reminder: '', paused: false, history: {} }
];

let state = {
    habits: [],
    xp: 0,
    level: 1,
    totalCheckins: 0,
    activeTab: 'dashboard'
};

let weekOffset = 0;
let calendarMonthOffset = 0;
let selectedCalendarDate = null;
let pendingConfirmIds = [];
let activeModalId = null;
let lastFocusedBeforeModal = null;
let deferredInstallPrompt = null;
let selectedEditorEmoji = '⚡';
let lastNotifiedKey = {};

/* ── UTILITIES ────────────────────────────────────────────────────── */
function escapeHTML(str) {
    if (str === null || str === undefined) return '';
    return String(str).replace(/[&<>'"]/g, (tag) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
    }[tag] || tag));
}

function formatDateStr(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

function parseDateStr(key) {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, m - 1, d);
}

function todayStr() {
    return formatDateStr(new Date());
}

function yesterdayStr() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return formatDateStr(d);
}

function getGreeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    if (h < 21) return 'Good Evening';
    return 'Good Night';
}

function normalizeHabit(h, idx = 0) {
    return {
        id: h.id || (Date.now() + idx),
        name: String(h.name || '').trim().slice(0, 60),
        emoji: typeof h.emoji === 'string' && h.emoji.trim() ? h.emoji.slice(0, 4) : '⚡',
        category: typeof h.category === 'string' && h.category ? h.category : 'Other',
        frequency: ['daily', 'weekdays', 'weekends'].includes(h.frequency) ? h.frequency : 'daily',
        description: typeof h.description === 'string' ? h.description.slice(0, 100) : '',
        target: typeof h.target === 'string' ? h.target.slice(0, 24) : '',
        reminder: typeof h.reminder === 'string' ? h.reminder : '',
        paused: Boolean(h.paused),
        history: (h.history && typeof h.history === 'object') ? h.history : {}
    };
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    const iconName = type === 'success' ? 'check'
        : type === 'error' ? 'x'
            : type === 'xp' ? 'flame'
                : type === 'level' ? 'award'
                    : 'cloud';
    toast.innerHTML = `${svgIcon(iconName, 14)}<span>${escapeHTML(message)}</span>`;
    toast.setAttribute('role', 'status');
    container.appendChild(toast);
    requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add('visible')));
    setTimeout(() => {
        toast.classList.remove('visible');
        setTimeout(() => toast.remove(), 260);
    }, 2800);
}

/* ── THEME MANAGEMENT ─────────────────────────────────────────────── */
function applyTheme(theme) {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    if (resolved === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
    }
    const metaTheme = document.getElementById('meta-theme-color');
    if (metaTheme) metaTheme.setAttribute('content', resolved === 'dark' ? '#131513' : '#F7F6F1');
    const themeBtn = document.getElementById('topbar-theme-btn');
    if (themeBtn) {
        themeBtn.innerHTML = svgIcon(resolved === 'dark' ? 'sun' : 'moon', 17);
        themeBtn.setAttribute('aria-label', resolved === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
        themeBtn.setAttribute('title', resolved === 'dark' ? 'Light mode' : 'Dark mode');
    }
    localStorage.setItem(THEME_STORAGE_KEY, resolved);
}

function getCurrentTheme() {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
}

/* ── OFFLINE QUEUE & SUPABASE SYNC ────────────────────────────────── */
function getOfflineQueue() {
    try {
        const raw = localStorage.getItem(OFFLINE_QUEUE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function enqueueOfflineOp(op) {
    const queue = getOfflineQueue();
    queue.push({ ...op, ts: Date.now() });
    localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(queue.slice(-200)));
}

async function flushOfflineQueue() {
    if (!currentUser || !supabaseClient || !navigator.onLine) return;
    const queue = getOfflineQueue();
    if (queue.length === 0) return;

    const remaining = [];
    for (const item of queue) {
        try {
            if (item.type === 'upsert_checkin') {
                await supabaseClient.from('habit_checkins').upsert({
                    habit_id: item.payload.habitId,
                    user_id: currentUser.id,
                    check_date: item.payload.dateKey,
                    status: item.payload.status
                }, { onConflict: 'habit_id,check_date' });
            } else if (item.type === 'delete_checkin') {
                await supabaseClient.from('habit_checkins').delete()
                    .eq('habit_id', item.payload.habitId)
                    .eq('check_date', item.payload.dateKey)
                    .eq('user_id', currentUser.id);
            } else if (item.type === 'delete_habit') {
                await supabaseClient.from('habit_checkins').delete()
                    .eq('habit_id', item.payload.habitId)
                    .eq('user_id', currentUser.id);
                await supabaseClient.from('habits').delete()
                    .eq('id', item.payload.habitId)
                    .eq('user_id', currentUser.id);
            }
        } catch {
            remaining.push(item);
        }
    }
    localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(remaining));
}

async function syncLocalAndLoadCloud() {
    if (!currentUser || !supabaseClient) return;
    if (_syncLock) return _syncLock;

    _syncLock = (async () => {
        try {
            await flushOfflineQueue();
            await syncLocalToSupabase();
            await loadFromSupabase();
            updateHeader();
            updateUserMenu();
            updateSyncStatusUI();
            renderView();
        } finally {
            _syncLock = null;
        }
    })();
    return _syncLock;
}

async function syncLocalToSupabase() {
    if (!currentUser || !supabaseClient || !navigator.onLine) return;
    try {
        const { data: existingHabits } = await supabaseClient
            .from('habits')
            .select('id, name')
            .eq('user_id', currentUser.id);

        const existingNames = new Set((existingHabits || []).map((h) => h.name.trim().toLowerCase()));
        const localToPush = state.habits.filter((h) => !existingNames.has((h.name || '').trim().toLowerCase()));

        const displayName = currentUser.user_metadata?.display_name || currentUser.email?.split('@')[0] || 'User';
        if (!existingHabits || existingHabits.length === 0) {
            await supabaseClient.from('profiles').upsert({
                id: currentUser.id,
                display_name: displayName,
                xp: state.xp,
                level: state.level,
                total_checkins: state.totalCheckins
            }, { onConflict: 'id' });
        }

        for (let i = 0; i < localToPush.length; i++) {
            const h = localToPush[i];
            const { data: inserted } = await supabaseClient
                .from('habits')
                .insert({
                    user_id: currentUser.id,
                    name: h.name,
                    emoji: h.emoji || '⚡',
                    sort_order: (existingHabits?.length || 0) + i
                })
                .select()
                .single();

            if (inserted) {
                const checkinRows = Object.entries(h.history || {})
                    .filter(([, val]) => val === true || val === 'pre-checked')
                    .map(([dateKey, val]) => ({
                        habit_id: inserted.id,
                        user_id: currentUser.id,
                        check_date: dateKey,
                        status: val === true ? 'completed' : 'pre-checked'
                    }));
                if (checkinRows.length > 0) {
                    await supabaseClient.from('habit_checkins').insert(checkinRows);
                }
                h.id = inserted.id;
            }
        }
    } catch (e) {
        console.warn('Sync to Supabase failed:', e);
    }
}

async function loadFromSupabase() {
    if (!currentUser || !supabaseClient || !navigator.onLine) return;
    try {
        const { data: profile } = await supabaseClient
            .from('profiles')
            .select('*')
            .eq('id', currentUser.id)
            .maybeSingle();

        if (profile) {
            currentProfile = profile;
            state.xp = Number(profile.xp) || 0;
            state.level = Math.max(1, Number(profile.level) || 1);
            state.totalCheckins = Math.max(0, Number(profile.total_checkins) || 0);
        }

        const { data: habits } = await supabaseClient
            .from('habits')
            .select('*')
            .eq('user_id', currentUser.id)
            .order('sort_order', { ascending: true });

        if (habits && habits.length > 0) {
            const habitIds = habits.map((h) => h.id);
            const { data: checkins } = await supabaseClient
                .from('habit_checkins')
                .select('*')
                .in('habit_id', habitIds);

            const localMetaById = new Map(state.habits.map((lh) => [String(lh.id), lh]));
            const localMetaByName = new Map(state.habits.map((lh) => [lh.name.trim().toLowerCase(), lh]));

            state.habits = habits.map((h) => {
                const history = {};
                if (checkins) {
                    checkins
                        .filter((c) => c.habit_id === h.id)
                        .forEach((c) => {
                            history[c.check_date] = c.status === 'completed' ? true : 'pre-checked';
                        });
                }
                const localMeta = localMetaById.get(String(h.id)) || localMetaByName.get(h.name.trim().toLowerCase()) || {};
                return normalizeHabit({
                    ...localMeta,
                    id: h.id,
                    name: h.name,
                    emoji: h.emoji || localMeta.emoji || '⚡',
                    history
                });
            });
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
        console.warn('Failed to load from Supabase, using local cache:', e);
    }
}

async function saveHabitToSupabase(habit) {
    if (!currentUser || !supabaseClient || !navigator.onLine) return;
    try {
        const sortOrder = Math.max(0, state.habits.findIndex((h) => h.id === habit.id));
        const { data, error } = await supabaseClient
            .from('habits')
            .insert({
                user_id: currentUser.id,
                name: habit.name,
                emoji: habit.emoji || '⚡',
                sort_order: sortOrder
            })
            .select()
            .single();
        if (error) throw error;
        if (data && data.id) {
            habit.id = data.id;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        }
    } catch (e) {
        console.warn('Failed to save habit to Supabase:', e);
    }
}

async function updateHabitInSupabase(habit) {
    if (!currentUser || !supabaseClient || !navigator.onLine) return;
    try {
        const sortOrder = Math.max(0, state.habits.findIndex((h) => String(h.id) === String(habit.id)));
        await supabaseClient
            .from('habits')
            .update({
                name: habit.name,
                emoji: habit.emoji || '⚡',
                sort_order: sortOrder
            })
            .eq('id', habit.id)
            .eq('user_id', currentUser.id);
    } catch (e) {
        console.warn('Failed to update habit in Supabase:', e);
    }
}

async function deleteHabitFromSupabase(habitId) {
    if (!currentUser || !supabaseClient) return;
    if (!navigator.onLine) {
        enqueueOfflineOp({ type: 'delete_habit', payload: { habitId } });
        return;
    }
    try {
        await supabaseClient.from('habit_checkins').delete().eq('habit_id', habitId).eq('user_id', currentUser.id);
        await supabaseClient.from('habits').delete().eq('id', habitId).eq('user_id', currentUser.id);
    } catch {
        enqueueOfflineOp({ type: 'delete_habit', payload: { habitId } });
    }
}

async function saveCheckinToSupabase(habitId, dateKey, status) {
    if (!currentUser || !supabaseClient) return;
    const sbStatus = status === true ? 'completed' : 'pre-checked';
    if (!navigator.onLine) {
        enqueueOfflineOp({ type: 'upsert_checkin', payload: { habitId, dateKey, status: sbStatus } });
        return;
    }
    try {
        const { error } = await supabaseClient.from('habit_checkins').upsert({
            habit_id: habitId,
            user_id: currentUser.id,
            check_date: dateKey,
            status: sbStatus
        }, { onConflict: 'habit_id,check_date' });
        if (error) throw error;
    } catch {
        enqueueOfflineOp({ type: 'upsert_checkin', payload: { habitId, dateKey, status: sbStatus } });
    }
}

async function deleteCheckinFromSupabase(habitId, dateKey) {
    if (!currentUser || !supabaseClient) return;
    if (!navigator.onLine) {
        enqueueOfflineOp({ type: 'delete_checkin', payload: { habitId, dateKey } });
        return;
    }
    try {
        const { error } = await supabaseClient.from('habit_checkins').delete()
            .eq('habit_id', habitId)
            .eq('check_date', dateKey)
            .eq('user_id', currentUser.id);
        if (error) throw error;
    } catch {
        enqueueOfflineOp({ type: 'delete_checkin', payload: { habitId, dateKey } });
    }
}

async function updateProfileXP() {
    if (!currentUser || !supabaseClient || !navigator.onLine) return;
    try {
        await supabaseClient.from('profiles').upsert({
            id: currentUser.id,
            xp: state.xp,
            level: state.level,
            total_checkins: state.totalCheckins,
            updated_at: new Date().toISOString()
        }, { onConflict: 'id' });
    } catch (e) {
        console.warn('Failed to update profile XP:', e);
    }
}

function debouncedSupabaseSave() {
    if (!currentUser || !navigator.onLine) return;
    clearTimeout(_supabaseSaveTimer);
    _supabaseSaveTimer = setTimeout(updateProfileXP, SUPABASE_SAVE_DEBOUNCE);
}

/* ── AUTH HANDLERS ────────────────────────────────────────────────── */
function showAuthMode(mode) {
    const loginForm = document.getElementById('auth-login-form');
    const signupForm = document.getElementById('auth-signup-form');
    const resetForm = document.getElementById('auth-reset-form');
    if (loginForm) loginForm.classList.toggle('hidden', mode !== 'login');
    if (signupForm) signupForm.classList.toggle('hidden', mode !== 'signup');
    if (resetForm) resetForm.classList.toggle('hidden', mode !== 'reset');
    const subtitle = document.getElementById('auth-subtitle');
    if (subtitle) {
        subtitle.textContent = mode === 'signup'
            ? 'Create an account to sync your habits'
            : mode === 'reset'
                ? 'Reset your password'
                : 'Sign in to sync across devices';
    }
    clearAuthMessages();
}

function clearAuthMessages() {
    const err = document.getElementById('auth-error');
    const suc = document.getElementById('auth-success');
    if (err) { err.classList.add('hidden'); err.textContent = ''; }
    if (suc) { suc.classList.add('hidden'); suc.textContent = ''; }
}

function showAuthError(msg) {
    const el = document.getElementById('auth-error');
    if (el) { el.textContent = msg; el.classList.remove('hidden'); }
}

function showAuthSuccess(msg) {
    const el = document.getElementById('auth-success');
    if (el) { el.textContent = msg; el.classList.remove('hidden'); }
}

async function handleSignIn() {
    clearAuthMessages();
    if (!supabaseClient) {
        showAuthError('Cloud service unavailable. Continue in local mode.');
        return;
    }
    const email = (document.getElementById('auth-email')?.value || '').trim().toLowerCase();
    const password = document.getElementById('auth-password')?.value || '';
    if (!email || !password) {
        showAuthError('Please enter both email and password.');
        return;
    }
    const btn = document.getElementById('auth-login-btn');
    if (btn) { btn.disabled = true; btn.textContent = 'Signing in...'; }
    try {
        const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
        if (error) throw error;
        if (data?.user) {
            currentUser = data.user;
            closeModal('auth-modal');
            await syncLocalAndLoadCloud();
            showToast('Signed in and synced.', 'success');
        }
    } catch (e) {
        const lower = (e.message || '').toLowerCase();
        if (lower.includes('invalid login credentials') || lower.includes('invalid_grant')) {
            showAuthError('Invalid email or password.');
        } else if (lower.includes('email not confirmed')) {
            showAuthError('Please confirm your email address before signing in.');
        } else {
            showAuthError(e.message || 'Sign in failed.');
        }
    } finally {
        if (btn) { btn.disabled = false; btn.textContent = 'Sign In'; }
    }
}

async function handleSignUp() {
    clearAuthMessages();
    if (!supabaseClient) {
        showAuthError('Cloud service unavailable.');
        return;
    }
    const name = (document.getElementById('auth-signup-name')?.value || '').trim();
    const email = (document.getElementById('auth-signup-email')?.value || '').trim().toLowerCase();
    const password = document.getElementById('auth-signup-password')?.value || '';

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showAuthError('Please enter a valid email address.');
        return;
    }
    if (password.length < 6) {
        showAuthError('Password must be at least 6 characters.');
        return;
    }
    const btn = document.getElementById('auth-signup-btn');
    if (btn) { btn.disabled = true; btn.textContent = 'Creating account...'; }
    try {
        const { data, error } = await supabaseClient.auth.signUp({
            email,
            password,
            options: { data: { display_name: name || email.split('@')[0] } }
        });
        if (error) throw error;
        if (data?.session && data?.user) {
            currentUser = data.user;
            closeModal('auth-modal');
            await syncLocalAndLoadCloud();
            showToast('Account created and synced.', 'success');
        } else {
            showAuthSuccess('Account created. Check your inbox to confirm, then sign in.');
        }
    } catch (e) {
        showAuthError(e.message || 'Sign up failed.');
    } finally {
        if (btn) { btn.disabled = false; btn.textContent = 'Create Account'; }
    }
}

async function handleResetPassword() {
    clearAuthMessages();
    if (!supabaseClient) return;
    const email = (document.getElementById('auth-reset-email')?.value || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showAuthError('Please enter a valid email address.');
        return;
    }
    try {
        const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
            redirectTo: window.location.origin + window.location.pathname
        });
        if (error) throw error;
        showAuthSuccess('Password reset link sent.');
    } catch (e) {
        showAuthError(e.message || 'Failed to send reset link.');
    }
}

async function signOut() {
    if (!supabaseClient) return;
    try {
        await supabaseClient.auth.signOut();
        currentUser = null;
        currentProfile = null;
        initAppLocal();
        updateHeader();
        updateUserMenu();
        updateSyncStatusUI();
        renderView();
        showToast('Signed out. Local data preserved.', 'info');
    } catch {
        showToast('Sign out failed.', 'error');
    }
}

/* ── STATE INIT & SAVE ────────────────────────────────────────────── */
function initAppLocal() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            state = {
                habits: Array.isArray(parsed.habits) ? parsed.habits.map((h, i) => normalizeHabit(h, i)).filter((h) => h.name) : [],
                xp: Math.max(0, Math.min(99, Number(parsed.xp) || 0)),
                level: Math.max(1, Number(parsed.level) || 1),
                totalCheckins: Math.max(0, Number(parsed.totalCheckins) || 0),
                activeTab: ['dashboard', 'calendar', 'insights', 'focus', 'settings'].includes(parsed.activeTab)
                    ? parsed.activeTab
                    : 'dashboard'
            };
        } else {
            state.habits = DEFAULT_HABITS.map((h) => normalizeHabit(h));
            saveState(false);
        }
    } catch {
        state.habits = DEFAULT_HABITS.map((h) => normalizeHabit(h));
        saveState(false);
    }
}

function saveState(updateHead = true) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (updateHead) updateHeader();
    if (currentUser) debouncedSupabaseSave();
}

/* ── HABIT LOGIC & XP ACCOUNTING ──────────────────────────────────── */
function addXP(amount) {
    state.xp += amount;
    let leveledUp = false;
    while (state.xp >= XP_PER_LEVEL) {
        state.level++;
        state.xp -= XP_PER_LEVEL;
        leveledUp = true;
    }
    if (leveledUp) {
        showToast(`Level ${state.level} reached`, 'level');
    }
}

function subtractXP(amount) {
    state.xp -= amount;
    while (state.xp < 0 && state.level > 1) {
        state.level--;
        state.xp += XP_PER_LEVEL;
    }
    if (state.xp < 0) state.xp = 0;
}

function isScheduledForDate(habit, dateKey) {
    if (habit.paused) return false;
    if (habit.frequency === 'weekdays') {
        const day = parseDateStr(dateKey).getDay();
        return day >= 1 && day <= 5;
    }
    if (habit.frequency === 'weekends') {
        const day = parseDateStr(dateKey).getDay();
        return day === 0 || day === 6;
    }
    return true;
}

function calculateStreak(history) {
    if (!history) return 0;
    let streak = 0;
    const checkDate = new Date();
    const today = formatDateStr(checkDate);
    checkDate.setDate(checkDate.getDate() - 1);
    const yesterday = formatDateStr(checkDate);

    if (history[today] !== true && history[yesterday] !== true) return 0;

    const cursor = new Date();
    if (history[today] !== true && history[yesterday] === true) {
        cursor.setDate(cursor.getDate() - 1);
    }
    while (history[formatDateStr(cursor)] === true) {
        streak++;
        cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
}

function calculateLongestStreak(history) {
    if (!history) return 0;
    const dates = Object.entries(history)
        .filter(([, v]) => v === true)
        .map(([k]) => k)
        .sort();
    if (dates.length === 0) return 0;

    let best = 1;
    let current = 1;
    for (let i = 1; i < dates.length; i++) {
        const prev = parseDateStr(dates[i - 1]);
        const curr = parseDateStr(dates[i]);
        const diffDays = Math.round((curr - prev) / 86400000);
        if (diffDays === 1) {
            current++;
            if (current > best) best = current;
        } else if (diffDays > 1) {
            current = 1;
        }
    }
    return best;
}

function getCompletionRate(habit) {
    const entries = Object.entries(habit.history || {});
    if (entries.length === 0) return 0;
    const done = entries.filter(([, v]) => v === true).length;
    return Math.round((done / entries.length) * 100);
}

function getTodayStats() {
    const today = todayStr();
    const active = state.habits.filter((h) => !h.paused);
    if (active.length === 0) return { done: 0, total: 0, pct: 0 };
    const done = active.filter((h) => h.history?.[today] === true).length;
    return {
        done,
        total: active.length,
        pct: Math.round((done / active.length) * 100)
    };
}

function toggleCheck(habitId, dateKey) {
    const habit = state.habits.find((h) => String(h.id) === String(habitId));
    if (!habit) return;
    if (!habit.history) habit.history = {};

    const isFuture = dateKey > todayStr();
    const current = habit.history[dateKey];

    if (!current) {
        if (isFuture) {
            habit.history[dateKey] = 'pre-checked';
        } else {
            habit.history[dateKey] = true;
            state.totalCheckins++;
            addXP(XP_PER_CHECK);
            if (dateKey === todayStr()) {
                if (navigator.vibrate) {
                    try { navigator.vibrate([10]); } catch {}
                }
                showToast(`+${XP_PER_CHECK} XP`, 'xp');
            }
        }
        if (currentUser) saveCheckinToSupabase(habit.id, dateKey, habit.history[dateKey]);
    } else {
        if (current === true) {
            state.totalCheckins = Math.max(0, state.totalCheckins - 1);
            subtractXP(XP_PER_CHECK);
        }
        delete habit.history[dateKey];
        if (currentUser) deleteCheckinFromSupabase(habit.id, dateKey);
    }

    saveState();
    renderView();
}

function addHabitFromForm(form) {
    const input = form.querySelector('#new-habit-input');
    const val = (input?.value || '').trim();
    if (!val) return;
    const newHabit = normalizeHabit({
        id: Date.now(),
        name: val.slice(0, 60),
        emoji: '⚡',
        history: {}
    });
    state.habits.push(newHabit);
    input.value = '';
    saveState();
    renderView();
    showToast('Habit added.', 'success');
    if (currentUser) saveHabitToSupabase(newHabit);
}

function moveHabit(habitId, direction) {
    const idx = state.habits.findIndex((h) => String(h.id) === String(habitId));
    if (idx === -1) return;
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= state.habits.length) return;
    const [moved] = state.habits.splice(idx, 1);
    state.habits.splice(targetIdx, 0, moved);
    saveState(false);
    renderView();
    if (currentUser) {
        updateHabitInSupabase(moved);
    }
}

async function deleteHabit(habitId) {
    const habit = state.habits.find((h) => String(h.id) === String(habitId));
    if (!habit) return;
    const ok = await showAppConfirm({
        title: 'Delete Habit',
        message: `Remove "${habit.name}" and its check-in history?`,
        confirmLabel: 'Delete'
    });
    if (!ok) return;

    state.habits = state.habits.filter((h) => String(h.id) !== String(habitId));
    saveState();
    renderView();
    showToast('Habit removed.', 'info');
    if (currentUser) deleteHabitFromSupabase(habit.id);
}

/* ── HABIT EDITOR MODAL ───────────────────────────────────────────── */
function renderIconPicker(selected) {
    const container = document.getElementById('habit-icon-picker');
    if (!container) return;
    selectedEditorEmoji = HABIT_ICONS.includes(selected) ? selected : '⚡';
    container.innerHTML = HABIT_ICONS.map((emoji) => `
        <button type="button" class="icon-choice-btn${emoji === selectedEditorEmoji ? ' selected' : ''}" data-pick-emoji="${emoji}" role="radio" aria-checked="${emoji === selectedEditorEmoji}" aria-label="Select icon ${emoji}">
            ${emoji}
        </button>
    `).join('');
}

function setAdvancedFieldsExpanded(expanded) {
    const btn = document.getElementById('habit-advanced-toggle');
    const panel = document.getElementById('habit-advanced-fields');
    if (btn) btn.setAttribute('aria-expanded', String(expanded));
    if (panel) panel.classList.toggle('hidden', !expanded);
}

function openHabitModal(habitId = null) {
    const habit = habitId ? state.habits.find((h) => String(h.id) === String(habitId)) : null;
    const isEdit = Boolean(habit);

    document.getElementById('habit-modal-kicker').textContent = isEdit ? 'Edit Habit' : 'New Habit';
    document.getElementById('habit-modal-title').textContent = isEdit ? 'Update Habit' : 'Create Habit';
    document.getElementById('habit-edit-id').value = isEdit ? String(habit.id) : '';
    document.getElementById('habit-name-input').value = isEdit ? habit.name : '';
    document.getElementById('habit-category-select').value = isEdit ? (habit.category || 'Other') : 'Health';
    document.getElementById('habit-frequency-select').value = isEdit ? (habit.frequency || 'daily') : 'daily';
    document.getElementById('habit-desc-input').value = isEdit ? (habit.description || '') : '';
    document.getElementById('habit-target-input').value = isEdit ? (habit.target || '') : '';
    document.getElementById('habit-reminder-input').value = isEdit ? (habit.reminder || '') : '';
    document.getElementById('habit-paused-input').checked = isEdit ? Boolean(habit.paused) : false;
    document.getElementById('habit-paused-row').classList.toggle('hidden', !isEdit);

    const errEl = document.getElementById('habit-name-error');
    if (errEl) {
        errEl.classList.add('hidden');
        errEl.textContent = '';
    }

    renderIconPicker(isEdit ? habit.emoji : '⚡');
    const hasAdvanced = isEdit && Boolean(habit.description || habit.target || habit.reminder || habit.paused);
    setAdvancedFieldsExpanded(hasAdvanced);

    openModal('habit-modal');
}

function saveHabitFromModal() {
    const editId = document.getElementById('habit-edit-id')?.value || '';
    const nameInput = document.getElementById('habit-name-input');
    const errEl = document.getElementById('habit-name-error');
    const name = (nameInput?.value || '').trim().slice(0, 60);

    if (!name) {
        if (errEl) {
            errEl.textContent = 'Please enter a habit name.';
            errEl.classList.remove('hidden');
        }
        nameInput?.focus();
        return;
    }

    const payload = {
        name,
        emoji: selectedEditorEmoji || '⚡',
        category: document.getElementById('habit-category-select')?.value || 'Other',
        frequency: document.getElementById('habit-frequency-select')?.value || 'daily',
        description: (document.getElementById('habit-desc-input')?.value || '').trim().slice(0, 100),
        target: (document.getElementById('habit-target-input')?.value || '').trim().slice(0, 24),
        reminder: document.getElementById('habit-reminder-input')?.value || '',
        paused: Boolean(document.getElementById('habit-paused-input')?.checked)
    };

    if (editId) {
        const idx = state.habits.findIndex((h) => String(h.id) === String(editId));
        if (idx !== -1) {
            state.habits[idx] = normalizeHabit({ ...state.habits[idx], ...payload });
            saveState();
            renderView();
            closeModal('habit-modal');
            showToast('Habit updated.', 'success');
            if (currentUser) updateHabitInSupabase(state.habits[idx]);
        }
    } else {
        const newHabit = normalizeHabit({ id: Date.now(), ...payload, paused: false, history: {} });
        state.habits.push(newHabit);
        saveState();
        renderView();
        closeModal('habit-modal');
        showToast('Habit created.', 'success');
        if (currentUser) saveHabitToSupabase(newHabit);
    }
}

/* ── POMODORO ENGINE (TIMESTAMP-BASED, ZERO DRIFT) ────────────────── */
const DEFAULT_POMO_DURATIONS = { work: 25 * 60, short: 5 * 60, long: 15 * 60 };

function loadPomoConfig() {
    try {
        const raw = localStorage.getItem(POMO_STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            return {
                durations: { ...DEFAULT_POMO_DURATIONS, ...(parsed.durations || {}) },
                customTimers: Array.isArray(parsed.customTimers) ? parsed.customTimers : [],
                sessions: Math.max(0, Number(parsed.sessions) || 0),
                history: Array.isArray(parsed.history) ? parsed.history : []
            };
        }
    } catch {}
    return { durations: { ...DEFAULT_POMO_DURATIONS }, customTimers: [], sessions: 0, history: [] };
}

const savedPomo = loadPomoConfig();
const POMO_DURATIONS = savedPomo.durations;
const pomo = {
    mode: 'work',
    timeLeft: POMO_DURATIONS.work,
    running: false,
    endTime: null,
    sessions: savedPomo.sessions,
    history: savedPomo.history,
    customTimers: savedPomo.customTimers,
    _interval: null
};

savedPomo.customTimers.forEach((t) => {
    POMO_DURATIONS[t.id] = t.seconds;
});

function savePomoConfig() {
    const baseDurations = {
        work: POMO_DURATIONS.work,
        short: POMO_DURATIONS.short,
        long: POMO_DURATIONS.long
    };
    localStorage.setItem(POMO_STORAGE_KEY, JSON.stringify({
        durations: baseDurations,
        customTimers: pomo.customTimers,
        sessions: pomo.sessions,
        history: pomo.history.slice(0, 50)
    }));
}

function getTotalFocusSeconds() {
    if (pomo.history.length > 0) {
        return pomo.history.reduce((sum, item) => sum + (Number(item.seconds) || 0), 0);
    }
    return pomo.sessions * (POMO_DURATIONS.work || 1500);
}

function formatFocusTotal(sec) {
    const mins = Math.round(sec / 60);
    if (mins < 60) return `${mins}m`;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

function formatPomoTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mins = String(Math.floor(s / 60)).padStart(2, '0');
    const rem = String(s % 60).padStart(2, '0');
    return `${mins}:${rem}`;
}

function playTimerEndSound() {
    try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        const ctx = new Ctx();
        [523.25, 659.25, 783.99].forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.type = 'sine';
            osc.frequency.value = freq;
            const t = ctx.currentTime + i * 0.2;
            gain.gain.setValueAtTime(0, t);
            gain.gain.linearRampToValueAtTime(0.16, t + 0.04);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
            osc.start(t);
            osc.stop(t + 0.5);
        });
    } catch {}
}

function syncPomoClockDOM() {
    const clockEl = document.getElementById('pomo-clock');
    const ringEl = document.getElementById('pomo-fill-ring');
    const dotEl = document.getElementById('pomo-live-dot');
    const total = POMO_DURATIONS[pomo.mode] || POMO_DURATIONS.work;
    const circumference = 515.22;
    const ratio = Math.max(0, Math.min(1, pomo.timeLeft / total));

    if (clockEl) clockEl.textContent = formatPomoTime(pomo.timeLeft);
    if (ringEl) ringEl.style.strokeDashoffset = String(circumference * (1 - ratio));
    if (dotEl) dotEl.classList.toggle('running', pomo.running);
}

function tickPomodoro() {
    if (!pomo.running || !pomo.endTime) return;
    const remaining = Math.max(0, Math.ceil((pomo.endTime - Date.now()) / 1000));
    pomo.timeLeft = remaining;
    syncPomoClockDOM();

    if (remaining <= 0) {
        clearInterval(pomo._interval);
        pomo.running = false;
        pomo.endTime = null;
        playTimerEndSound();

        const isBreak = pomo.mode === 'short' || pomo.mode === 'long';
        if (!isBreak) {
            const label = pomo.mode === 'work'
                ? 'Deep Focus'
                : (pomo.customTimers.find((t) => t.id === pomo.mode)?.name || 'Focus');
            const durationSec = POMO_DURATIONS[pomo.mode] || POMO_DURATIONS.work;
            pomo.sessions++;
            pomo.history.unshift({
                id: Date.now(),
                label,
                seconds: durationSec,
                completedAt: new Date().toISOString()
            });
            pomo.history = pomo.history.slice(0, 50);
            addXP(15);
            saveState();
            savePomoConfig();
            showToast('Focus session complete (+15 XP).', 'xp');
            gtag('event', 'complete_pomodoro', { event_category: 'engagement', value: pomo.sessions });
        } else {
            showToast('Break complete.', 'info');
        }

        const next = pomo.mode === 'work' ? 'short' : pomo.mode === 'short' ? 'long' : 'work';
        pomodoroSwitchMode(next);
    }
}

function startPomodoro() {
    if (pomo.running) return;
    pomo.running = true;
    pomo.endTime = Date.now() + pomo.timeLeft * 1000;
    clearInterval(pomo._interval);
    pomo._interval = setInterval(tickPomodoro, 250);
    gtag('event', 'start_pomodoro', { event_category: 'engagement' });
    renderView();
}

function pausePomodoro() {
    if (!pomo.running) return;
    tickPomodoro();
    pomo.running = false;
    pomo.endTime = null;
    clearInterval(pomo._interval);
    renderView();
}

function pomodoroToggle() {
    if (pomo.running) pausePomodoro();
    else startPomodoro();
}

function pomodoroReset() {
    pomo.running = false;
    pomo.endTime = null;
    clearInterval(pomo._interval);
    pomo.timeLeft = POMO_DURATIONS[pomo.mode] || POMO_DURATIONS.work;
    renderView();
}

function pomodoroSkip() {
    const next = pomo.mode === 'work' ? 'short' : pomo.mode === 'short' ? 'long' : 'work';
    pomodoroSwitchMode(next);
}

function pomodoroSwitchMode(mode) {
    pomo.running = false;
    pomo.endTime = null;
    clearInterval(pomo._interval);
    pomo.mode = mode;
    pomo.timeLeft = POMO_DURATIONS[mode] || POMO_DURATIONS.work;
    renderView();
}

function applyDefaultPomoDurations() {
    const w = parseInt(document.getElementById('custom-work')?.value, 10);
    const s = parseInt(document.getElementById('custom-short')?.value, 10);
    const l = parseInt(document.getElementById('custom-long')?.value, 10);
    if (isNaN(w) || w < 1 || w > 120) return showToast('Focus must be 1–120 min.', 'error');
    if (isNaN(s) || s < 1 || s > 60) return showToast('Short break must be 1–60 min.', 'error');
    if (isNaN(l) || l < 1 || l > 60) return showToast('Long break must be 1–60 min.', 'error');

    POMO_DURATIONS.work = w * 60;
    POMO_DURATIONS.short = s * 60;
    POMO_DURATIONS.long = l * 60;
    savePomoConfig();
    pomodoroSwitchMode(pomo.mode);
    showToast('Timer durations updated.', 'success');
}

function addCustomTimer() {
    const name = (document.getElementById('new-timer-name')?.value || '').trim().slice(0, 18);
    const mins = parseInt(document.getElementById('new-timer-mins')?.value, 10);
    if (!name) return showToast('Enter a preset name.', 'error');
    if (isNaN(mins) || mins < 1 || mins > 180) return showToast('Duration must be 1–180 min.', 'error');

    const id = `custom_${Date.now()}`;
    const seconds = mins * 60;
    POMO_DURATIONS[id] = seconds;
    pomo.customTimers.push({ id, name, seconds });
    savePomoConfig();
    renderView();
    showToast(`Added "${name}".`, 'success');
}

function removeCustomTimer(id) {
    pomo.customTimers = pomo.customTimers.filter((t) => t.id !== id);
    delete POMO_DURATIONS[id];
    savePomoConfig();
    if (pomo.mode === id) pomodoroSwitchMode('work');
    else renderView();
}

document.addEventListener('visibilitychange', () => {
    if (!document.hidden && pomo.running) tickPomodoro();
});

/* ── DATE & WEEK HELPERS ──────────────────────────────────────────── */
function getWeekDays(offset) {
    const days = [];
    const base = new Date();
    base.setDate(base.getDate() - base.getDay() + offset * 7);
    base.setHours(0, 0, 0, 0);
    for (let i = 0; i < 7; i++) {
        const d = new Date(base);
        d.setDate(d.getDate() + i);
        days.push({
            key: formatDateStr(d),
            label: DAY_NAMES[d.getDay()],
            dateNum: d.getDate(),
            monthIdx: d.getMonth(),
            year: d.getFullYear(),
            isToday: d.toDateString() === new Date().toDateString()
        });
    }
    return days;
}

function formatWeekRange(weekDays) {
    const first = weekDays[0];
    const last = weekDays[6];
    const m1 = MONTH_SHORT[first.monthIdx];
    const m2 = MONTH_SHORT[last.monthIdx];
    if (first.year !== last.year) {
        return `${m1} ${first.dateNum}, ${first.year} – ${m2} ${last.dateNum}, ${last.year}`;
    }
    if (first.monthIdx !== last.monthIdx) {
        return `${m1} ${first.dateNum} – ${m2} ${last.dateNum}, ${last.year}`;
    }
    return `${m1} ${first.dateNum} – ${last.dateNum}, ${last.year}`;
}

function getContextualMotivation(done, total) {
    if (total === 0) return 'Start with one small promise to yourself.';
    if (done === 0) return 'Small actions today create meaningful progress.';
    if (done < total) return 'Steady momentum — keep building on what you started.';
    return 'Every habit for today is complete. Well done.';
}

/* ── VIEW BUILDERS ────────────────────────────────────────────────── */
function buildPomodoroInstrument(isFullPage = false) {
    if (pomo.running && pomo.endTime) {
        pomo.timeLeft = Math.max(0, Math.ceil((pomo.endTime - Date.now()) / 1000));
    }
    const total = POMO_DURATIONS[pomo.mode] || POMO_DURATIONS.work;
    const ratio = Math.max(0, Math.min(1, pomo.timeLeft / total));
    const dashOffset = 515.22 * (1 - ratio);
    const modeTitle = pomo.mode === 'work' ? 'Deep Focus'
        : pomo.mode === 'short' ? 'Short Break'
            : pomo.mode === 'long' ? 'Long Break'
                : (pomo.customTimers.find((t) => t.id === pomo.mode)?.name || 'Custom');

    const customTabs = pomo.customTimers.map((t) => `
        <button type="button" class="seg-btn${pomo.mode === t.id ? ' active' : ''}" data-pomo-mode="${escapeHTML(t.id)}">
            ${escapeHTML(t.name)}
        </button>
    `).join('');

    const cyclePos = pomo.sessions % 4;
    const cycleDots = [0, 1, 2, 3].map((i) => `<span class="pomo-dot${i < cyclePos || (pomo.sessions > 0 && cyclePos === 0) ? ' filled' : ''}" aria-hidden="true"></span>`).join('');

    return `
        <section class="sheet pomo-instrument${pomo.running ? ' is-running' : ''}" aria-label="Focus timer">
            <div class="pomo-head">
                <div class="pomo-live-badge">
                    <span id="pomo-live-dot" class="live-dot${pomo.running ? ' running' : ''}" aria-hidden="true"></span>
                    <span class="micro-label">${escapeHTML(modeTitle)}</span>
                </div>
                ${!isFullPage ? `<button type="button" class="btn-icon-sm" data-tab="focus" aria-label="Open full focus view" title="Expand focus view">${svgIcon('maximize', 16)}</button>` : ''}
            </div>

            <div class="segmented-control" role="tablist" aria-label="Timer mode">
                <button type="button" role="tab" aria-selected="${pomo.mode === 'work'}" class="seg-btn${pomo.mode === 'work' ? ' active' : ''}" data-pomo-mode="work">Focus ${Math.round(POMO_DURATIONS.work / 60)}m</button>
                <button type="button" role="tab" aria-selected="${pomo.mode === 'short'}" class="seg-btn${pomo.mode === 'short' ? ' active' : ''}" data-pomo-mode="short">Short ${Math.round(POMO_DURATIONS.short / 60)}m</button>
                <button type="button" role="tab" aria-selected="${pomo.mode === 'long'}" class="seg-btn${pomo.mode === 'long' ? ' active' : ''}" data-pomo-mode="long">Long ${Math.round(POMO_DURATIONS.long / 60)}m</button>
                ${customTabs}
            </div>

            <div class="pomo-dial-wrap">
                <svg class="pomo-svg" viewBox="0 0 184 184" aria-hidden="true">
                    <circle class="pomo-track" cx="92" cy="92" r="82"/>
                    <circle id="pomo-fill-ring" class="pomo-fill" cx="92" cy="92" r="82" stroke-dasharray="515.22" stroke-dashoffset="${dashOffset.toFixed(2)}"/>
                </svg>
                <div class="pomo-readout">
                    <div id="pomo-clock" class="pomo-clock">${formatPomoTime(pomo.timeLeft)}</div>
                    <div class="micro-label">${pomo.running ? 'In Session' : 'Ready'}</div>
                </div>
            </div>

            <div class="pomo-controls">
                <button type="button" class="btn-icon-sm" data-pomo-action="reset" aria-label="Reset timer" title="Reset">${svgIcon('rotateCcw', 17)}</button>
                <button type="button" class="btn-accent-pill" data-pomo-action="toggle" aria-label="${pomo.running ? 'Pause timer' : 'Start timer'}">
                    ${svgIcon(pomo.running ? 'pause' : 'play', 16)}
                    <span>${pomo.running ? 'Pause' : 'Start Focus'}</span>
                </button>
                <button type="button" class="btn-icon-sm" data-pomo-action="skip" aria-label="Skip to next phase" title="Skip phase">${svgIcon('skipForward', 17)}</button>
            </div>

            <div class="pomo-sessions-row">
                <span class="micro-label">Sessions</span>
                <div style="display:flex;align-items:center;gap:10px;">
                    <div class="pomo-cycle-dots" title="4-session Pomodoro cycle">${cycleDots}</div>
                    <span class="mono-num" style="font-weight:600;color:var(--ink-primary);">${pomo.sessions}</span>
                </div>
            </div>
        </section>
    `;
}

function buildDashboard() {
    const weekDays = getWeekDays(weekOffset);
    const today = todayStr();
    const { done: doneToday, total: activeTotal, pct } = getTodayStats();
    const weekLabel = weekOffset === 0 ? 'This Week'
        : weekOffset === -1 ? 'Last Week'
            : weekOffset === 1 ? 'Next Week'
                : `Week ${weekOffset > 0 ? '+' : ''}${weekOffset}`;
    const weekRange = formatWeekRange(weekDays);

    const habitsHTML = state.habits.length === 0
        ? `<div class="sheet empty-state">
                <div class="empty-icon-wrap">${svgIcon('checkSquare', 20)}</div>
                <p class="empty-title">Start with one small promise to yourself.</p>
                <p class="empty-desc">Build a steady daily rhythm without clutter or pressure.</p>
                <button type="button" class="btn-accent-pill" data-action="open-habit-create">
                    ${svgIcon('plus', 16)}<span>Create your first habit</span>
                </button>
           </div>`
        : state.habits.map((h, idx) => {
            const streak = calculateStreak(h.history);
            const isDoneToday = h.history?.[today] === true;
            const doneWeek = weekDays.filter((d) => h.history?.[d.key] === true).length;
            const barPct = Math.round((doneWeek / 7) * 100);

            const cells = weekDays.map((day) => {
                const val = h.history?.[day.key];
                const isChecked = val === true;
                const isPre = val === 'pre-checked';
                const cls = `check-btn${isChecked ? ' checked' : ''}${isPre ? ' pre-checked' : ''}`;
                const todayCls = day.isToday ? ' today' : '';
                const label = `${h.name} on ${day.label} ${day.dateNum}: ${isChecked ? 'completed' : isPre ? 'planned' : 'incomplete'}`;
                return `
                    <div class="day-cell">
                        <div class="day-header-pill${todayCls}" aria-hidden="true">
                            <span class="day-abbr">${day.label.slice(0, 3)}</span>
                            <span class="day-num">${day.dateNum}</span>
                        </div>
                        <button type="button" class="${cls}" data-action="toggle-check" data-habit-id="${escapeHTML(h.id)}" data-date="${day.key}" aria-label="${escapeHTML(label)}" aria-pressed="${isChecked || isPre}">
                            ${svgIcon('check', 15)}
                        </button>
                    </div>
                `;
            }).join('');

            const metaTags = [];
            if (h.category && h.category !== 'Other') metaTags.push(`<span class="habit-tag">${escapeHTML(h.category)}</span>`);
            if (h.target) metaTags.push(`<span class="habit-tag">${escapeHTML(h.target)}</span>`);
            if (h.frequency && h.frequency !== 'daily') {
                metaTags.push(`<span class="habit-tag">${h.frequency === 'weekdays' ? 'Weekdays' : 'Weekends'}</span>`);
            }
            if (h.reminder) metaTags.push(`<span class="habit-tag">${svgIcon('bell', 11)} ${escapeHTML(h.reminder)}</span>`);
            if (h.paused) metaTags.push(`<span class="habit-tag">Paused</span>`);

            return `
                <article class="sheet habit-card${isDoneToday ? ' done-today' : ''}${h.paused ? ' is-paused' : ''}">
                    <div class="habit-card-top">
                        <div class="habit-left">
                            <button type="button" class="habit-today-btn${isDoneToday ? ' checked' : ''}" data-action="toggle-check" data-habit-id="${escapeHTML(h.id)}" data-date="${today}" aria-label="Mark ${escapeHTML(h.name)} complete for today" aria-pressed="${isDoneToday}">
                                ${svgIcon('check', 18)}
                            </button>
                            <div class="habit-info">
                                <div class="habit-title-line">
                                    <span class="habit-emoji" aria-hidden="true">${escapeHTML(h.emoji || '⚡')}</span>
                                    <h2 class="habit-name">${escapeHTML(h.name)}</h2>
                                </div>
                                ${h.description ? `<p class="habit-desc">${escapeHTML(h.description)}</p>` : ''}
                                ${metaTags.length > 0 ? `<div class="habit-tags">${metaTags.join('')}</div>` : ''}
                            </div>
                        </div>

                        <div class="habit-actions">
                            <span class="streak-chip${streak > 0 ? ' active' : ''}" aria-label="${streak}-day streak">
                                ${svgIcon('flame', 12)}
                                <span>${streak}d</span>
                            </span>
                            <div class="habit-card-tools">
                                ${idx > 0 ? `<button type="button" class="btn-card-action" data-action="move-habit-up" data-habit-id="${escapeHTML(h.id)}" aria-label="Move ${escapeHTML(h.name)} up" title="Move up">${svgIcon('arrowUp', 14)}</button>` : ''}
                                ${idx < state.habits.length - 1 ? `<button type="button" class="btn-card-action" data-action="move-habit-down" data-habit-id="${escapeHTML(h.id)}" aria-label="Move ${escapeHTML(h.name)} down" title="Move down">${svgIcon('arrowDown', 14)}</button>` : ''}
                                <button type="button" class="btn-card-action" data-action="edit-habit" data-habit-id="${escapeHTML(h.id)}" aria-label="Edit ${escapeHTML(h.name)}" title="Edit habit">
                                    ${svgIcon('edit2', 14)}
                                </button>
                                <button type="button" class="btn-card-action danger" data-action="delete-habit" data-habit-id="${escapeHTML(h.id)}" aria-label="Delete ${escapeHTML(h.name)}" title="Delete habit">
                                    ${svgIcon('trash2', 14)}
                                </button>
                            </div>
                        </div>
                    </div>

                    <div class="week-matrix" role="group" aria-label="7-day tracker for ${escapeHTML(h.name)}">
                        ${cells}
                    </div>

                    <div class="habit-footer-row">
                        <div class="habit-bar-track" aria-hidden="true">
                            <div class="habit-bar-fill" style="width:${barPct}%"></div>
                        </div>
                        <span class="habit-week-summary">${doneWeek}/7 this week</span>
                    </div>
                </article>
            `;
        }).join('');

    const bestStreak = state.habits.reduce((m, h) => Math.max(m, calculateStreak(h.history)), 0);
    const ringCircumference = 2 * Math.PI * 35;
    const ringOffset = ringCircumference * (1 - Math.max(0, Math.min(100, pct)) / 100);

    return `
        <section class="today-hero" aria-label="Daily overview">
            <div class="today-hero-copy">
                <div class="micro-label">Today's Routine</div>
                <h1 class="view-title">${getGreeting()}</h1>
                <p class="view-subtitle">${escapeHTML(getContextualMotivation(doneToday, activeTotal))}</p>
                <div class="today-hero-stats">
                    <span class="hero-chip">${svgIcon('checkSquare', 13)}<strong>${doneToday}/${activeTotal}</strong> done</span>
                    <span class="hero-chip${bestStreak > 0 ? ' streak' : ''}">${svgIcon('flame', 13)}<strong>${bestStreak}d</strong> best streak</span>
                    <span class="hero-chip">${svgIcon('timer', 13)}<strong>${pomo.sessions}</strong> focus session${pomo.sessions === 1 ? '' : 's'}</span>
                </div>
            </div>

            <div class="today-ring-card" role="progressbar" aria-label="Daily habit completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}">
                <div class="hero-ring-wrap">
                    <svg class="hero-ring-svg" viewBox="0 0 84 84" aria-hidden="true">
                        <circle class="hero-ring-track" cx="42" cy="42" r="35"/>
                        <circle class="hero-ring-fill" cx="42" cy="42" r="35" stroke-dasharray="${ringCircumference.toFixed(2)}" stroke-dashoffset="${ringOffset.toFixed(2)}"/>
                    </svg>
                    <div class="hero-ring-label">
                        <span class="hero-ring-pct">${pct}%</span>
                    </div>
                </div>
                <div class="hero-ring-meta">
                    <span class="hero-ring-title">Daily Progress</span>
                    <span class="hero-ring-sub"><span class="mono-num">${doneToday}</span> of <span class="mono-num">${activeTotal}</span> habits</span>
                </div>
            </div>
        </section>

        <div class="dashboard-split">
            <div class="habits-pane">
                <div class="week-bar" role="region" aria-label="Week selector">
                    <button type="button" class="btn-icon-sm" data-action="week-prev" aria-label="Previous week">${svgIcon('chevronLeft', 18)}</button>
                    <div class="week-bar-center">
                        <span class="week-bar-label">${escapeHTML(weekLabel)}</span>
                        <span class="week-bar-range">${escapeHTML(weekRange)}</span>
                        ${weekOffset !== 0 ? `<button type="button" class="week-today-btn" data-action="week-today">Today</button>` : ''}
                    </div>
                    <button type="button" class="btn-icon-sm" data-action="week-next" aria-label="Next week">${svgIcon('chevronRight', 18)}</button>
                </div>

                <div class="habits-stack">${habitsHTML}</div>

                <div class="sheet add-habit-bar">
                    <form id="add-habit-form" class="add-habit-form" aria-label="Quick add a new habit">
                        <label for="new-habit-input" class="sr-only">New habit name</label>
                        <div class="add-habit-input-wrap"><input type="text" id="new-habit-input" class="add-habit-input" placeholder="Quick add a habit (e.g., Read 20 pages)..." maxlength="60" autocomplete="off"><span id="new-habit-counter" class="char-counter" aria-live="polite">0/60</span></div>
                        <button type="submit" class="btn-primary-pill">${svgIcon('plus', 16)}<span>Add</span></button>
                    </form>
                    <button type="button" class="btn-ghost-pill" data-action="open-habit-create">Customize</button>
                </div>
            </div>

            ${buildPomodoroInstrument(false)}
        </div>
    `;
}

function buildCalendarView() {
    const base = new Date();
    base.setDate(1);
    base.setMonth(base.getMonth() + calendarMonthOffset);
    const year = base.getFullYear();
    const month = base.getMonth();
    const monthName = `${MONTH_NAMES[month]} ${year}`;
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = todayStr();

    if (!selectedCalendarDate) selectedCalendarDate = today;

    let totalThisMonth = 0;
    const cells = [];
    for (let i = 0; i < firstDay; i++) {
        cells.push('<div aria-hidden="true"></div>');
    }
    const activeTotalForHeat = Math.max(1, state.habits.filter((h) => !h.paused).length);
    for (let i = 1; i <= daysInMonth; i++) {
        const key = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
        let count = 0;
        state.habits.forEach((h) => {
            if (h.history?.[key] === true) count++;
        });
        totalThisMonth += count;
        const pct = count === 0 ? 0 : Math.min(100, Math.round((count / activeTotalForHeat) * 100));
        const heatClass = pct === 0 ? 'heat-0' : pct <= 25 ? 'heat-1' : pct <= 50 ? 'heat-2' : pct <= 75 ? 'heat-3' : 'heat-4';
        const todayClass = key === today ? ' is-today' : '';
        const selectedClass = key === selectedCalendarDate ? ' is-selected' : '';
        cells.push(`
            <button type="button" class="calendar-cell ${heatClass}${todayClass}${selectedClass}" data-cal-date="${key}" title="${key}: ${count}/${state.habits.length} (${pct}%)" aria-label="${key}: ${count} habits completed (${pct}%)" aria-pressed="${key === selectedCalendarDate}">
                <span>${i}</span>
            </button>
        `);
    }

    const selDateObj = parseDateStr(selectedCalendarDate);
    const selLabel = selDateObj.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });
    const isFutureSelected = selectedCalendarDate > today;
    const selDoneCount = state.habits.filter((h) => h.history?.[selectedCalendarDate] === true).length;

    const detailRows = state.habits.length === 0
        ? '<p class="view-subtitle">No habits configured yet.</p>'
        : state.habits.map((h) => {
            const val = h.history?.[selectedCalendarDate];
            const isDone = val === true;
            const isPre = val === 'pre-checked';
            return `
                <div class="day-detail-item${isDone ? ' done' : ''}">
                    <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
                        <span aria-hidden="true">${escapeHTML(h.emoji || '⚡')}</span>
                        <span style="font-size:var(--text-sm);font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHTML(h.name)}</span>
                    </div>
                    <button type="button" class="day-detail-toggle" data-action="toggle-check" data-habit-id="${escapeHTML(h.id)}" data-date="${selectedCalendarDate}">
                        ${isDone ? 'Completed' : isPre ? 'Planned' : isFutureSelected ? 'Plan' : 'Mark Done'}
                    </button>
                </div>
            `;
        }).join('');

    return `
        <div class="view-strip">
            <div>
                <div class="micro-label">Consistency Grid</div>
                <h1 class="view-title">${escapeHTML(monthName)}</h1>
                <p class="view-subtitle"><span class="mono-num">${totalThisMonth}</span> completion${totalThisMonth === 1 ? '' : 's'} this month</p>
            </div>
            <div class="week-bar" style="gap:6px;">
                <button type="button" class="btn-icon-sm" data-action="cal-prev" aria-label="Previous month">${svgIcon('chevronLeft', 18)}</button>
                ${calendarMonthOffset !== 0 ? `<button type="button" class="week-today-btn" data-action="cal-today">Today</button>` : ''}
                <button type="button" class="btn-icon-sm" data-action="cal-next" aria-label="Next month">${svgIcon('chevronRight', 18)}</button>
            </div>
        </div>

        <div class="calendar-layout">
            <section class="sheet calendar-sheet">
                <div class="calendar-weekdays" aria-hidden="true">
                    ${DAY_NAMES.map((d) => `<div class="micro-label calendar-weekday">${d}</div>`).join('')}
                </div>
                <div class="calendar-days" role="grid" aria-label="Monthly habit heatmap for ${escapeHTML(monthName)}">
                    ${cells.join('')}
                </div>
                <div class="calendar-legend" aria-label="Heatmap scale">
                    <span>Less</span>
                    <span class="legend-swatch" style="background:var(--heat-0);"></span>
                    <span class="legend-swatch" style="background:var(--heat-1);"></span>
                    <span class="legend-swatch" style="background:var(--heat-2);"></span>
                    <span class="legend-swatch" style="background:var(--heat-3);"></span>
                    <span class="legend-swatch" style="background:var(--heat-4);"></span>
                    <span>More</span>
                </div>
            </section>

            <section class="sheet day-detail-sheet" aria-label="Selected day details">
                <div>
                    <div class="micro-label">Selected Day</div>
                    <h2 style="font-size:var(--text-lg);font-weight:600;margin-top:4px;">${escapeHTML(selLabel)}</h2>
                    <p class="view-subtitle"><span class="mono-num">${selDoneCount}</span> of <span class="mono-num">${state.habits.length}</span> completed</p>
                </div>
                <div class="day-detail-list">${detailRows}</div>
            </section>
        </div>
    `;
}

function buildInsightsView() {
    const totalXP = ((state.level - 1) * XP_PER_LEVEL) + state.xp;
    const { done: doneToday, total: activeTotal, pct: dailyPct } = getTodayStats();
    const currentMaxStreak = state.habits.reduce((m, h) => Math.max(m, calculateStreak(h.history)), 0);
    const longestStreak = state.habits.reduce((m, h) => Math.max(m, calculateLongestStreak(h.history)), 0);
    const totalFocusSec = getTotalFocusSeconds();

    // Weekly (last 7 days) & Monthly (last 30 days) completion rates
    const last7Keys = [];
    const prev7Keys = [];
    const last30Keys = [];
    for (let i = 0; i < 30; i++) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const k = formatDateStr(d);
        last30Keys.push(k);
        if (i < 7) last7Keys.unshift(k);
        else if (i < 14) prev7Keys.unshift(k);
    }

    const countDoneInKeys = (keys) => {
        let count = 0;
        state.habits.forEach((h) => {
            keys.forEach((k) => {
                if (h.history?.[k] === true) count++;
            });
        });
        return count;
    };

    const activeCount = Math.max(1, state.habits.filter((h) => !h.paused).length);
    const weekDone = countDoneInKeys(last7Keys);
    const prevWeekDone = countDoneInKeys(prev7Keys);
    const monthDone = countDoneInKeys(last30Keys);

    const weeklyRate = state.habits.length === 0 ? 0 : Math.min(100, Math.round((weekDone / (activeCount * 7)) * 100));
    const monthlyRate = state.habits.length === 0 ? 0 : Math.min(100, Math.round((monthDone / (activeCount * 30)) * 100));

    // 7-day bar chart data
    const todayKey = todayStr();
    const chartBars = last7Keys.map((k) => {
        const d = parseDateStr(k);
        const label = DAY_NAMES[d.getDay()].slice(0, 3);
        const doneOnDay = state.habits.filter((h) => h.history?.[k] === true).length;
        const pct = state.habits.length === 0 ? 0 : Math.round((doneOnDay / activeCount) * 100);
        return `
            <div class="weekly-bar-col${k === todayKey ? ' is-today' : ''}">
                <span class="weekly-bar-val">${doneOnDay}</span>
                <div class="weekly-bar-track" title="${k}: ${doneOnDay} completed (${pct}%)">
                    <div class="weekly-bar-fill" style="height:${Math.min(100, pct)}%"></div>
                </div>
                <span class="weekly-bar-lbl">${label}</span>
            </div>
        `;
    }).join('');

    // Data-backed insights
    const insights = [];
    if (state.habits.length > 0 && weekDone > 0) {
        const bestThisWeek = state.habits
            .map((h) => ({
                name: h.name,
                count: last7Keys.filter((k) => h.history?.[k] === true).length
            }))
            .sort((a, b) => b.count - a.count)[0];
        if (bestThisWeek && bestThisWeek.count > 0) {
            insights.push(`Your most consistent habit this week is ${bestThisWeek.name} (${bestThisWeek.count}/7 days).`);
        }
    }
    if (prevWeekDone > 0) {
        const diffPct = Math.round(((weekDone - prevWeekDone) / prevWeekDone) * 100);
        if (diffPct > 0) {
            insights.push(`You're completing ${diffPct}% more habits than last week.`);
        } else if (diffPct < 0) {
            insights.push(`You're ${Math.abs(diffPct)}% below last week's pace — one check-in today helps rebuild momentum.`);
        } else {
            insights.push('Your weekly completion pace matches last week.');
        }
    } else if (weekDone > 0) {
        insights.push(`You logged ${weekDone} habit completion${weekDone === 1 ? '' : 's'} over the last 7 days.`);
    }

    const ranked = state.habits
        .map((h) => ({ ...h, pct: getCompletionRate(h) }))
        .sort((a, b) => b.pct - a.pct);

    const rows = ranked.length === 0
        ? '<p class="view-subtitle">No habits tracked yet.</p>'
        : ranked.map((h, i) => `
            <div class="leaderboard-row">
                <span class="leaderboard-rank${i === 0 && h.pct > 0 ? ' top' : ''}">${i + 1}</span>
                <span aria-hidden="true">${escapeHTML(h.emoji || '⚡')}</span>
                <span style="flex:1;font-size:var(--text-sm);font-weight:500;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHTML(h.name)}</span>
                <div class="leaderboard-bar"><div class="leaderboard-fill" style="width:${h.pct}%"></div></div>
                <span class="mono-num" style="width:42px;text-align:right;font-size:var(--text-xs);font-weight:600;">${h.pct}%</span>
            </div>
        `).join('');

    return `
        <div class="view-strip">
            <div>
                <div class="micro-label">Analytics</div>
                <h1 class="view-title">Statistics</h1>
            </div>
            <div class="micro-label">Level <span class="mono-num" style="color:var(--ink-primary);">${state.level}</span> · <span class="mono-num" style="color:var(--ink-primary);">${totalXP.toLocaleString()}</span> XP</div>
        </div>

        <div class="kpi-strip">
            <div class="sheet kpi-cell">
                <div class="micro-label">Today</div>
                <div class="kpi-value accent">${dailyPct}%</div>
                <div class="kpi-sub">${doneToday} of ${activeTotal} habits</div>
            </div>
            <div class="sheet kpi-cell">
                <div class="micro-label">Weekly Rate</div>
                <div class="kpi-value">${weeklyRate}%</div>
                <div class="kpi-sub">${weekDone} check-in${weekDone === 1 ? '' : 's'} (7d)</div>
            </div>
            <div class="sheet kpi-cell">
                <div class="micro-label">Monthly Rate</div>
                <div class="kpi-value">${monthlyRate}%</div>
                <div class="kpi-sub">${monthDone} check-in${monthDone === 1 ? '' : 's'} (30d)</div>
            </div>
            <div class="sheet kpi-cell">
                <div class="micro-label">Total Focus</div>
                <div class="kpi-value">${formatFocusTotal(totalFocusSec)}</div>
                <div class="kpi-sub">${pomo.sessions} session${pomo.sessions === 1 ? '' : 's'}</div>
            </div>
        </div>

        <div class="kpi-strip kpi-strip-3">
            <div class="sheet kpi-cell">
                <div class="micro-label">Total Completed</div>
                <div class="kpi-value">${state.totalCheckins}</div>
            </div>
            <div class="sheet kpi-cell">
                <div class="micro-label">Current Streak</div>
                <div class="kpi-value${currentMaxStreak > 0 ? ' warm' : ''}">${currentMaxStreak}d</div>
            </div>
            <div class="sheet kpi-cell">
                <div class="micro-label">Longest Streak</div>
                <div class="kpi-value">${longestStreak}d</div>
            </div>
        </div>

        <div class="stats-grid">
            <section class="sheet chart-sheet">
                <div class="micro-label">Last 7 Days</div>
                <div class="weekly-bars" role="img" aria-label="Daily habit completions over the past 7 days">
                    ${chartBars}
                </div>
            </section>

            <section class="sheet insights-sheet">
                <div class="micro-label">Consistency Insights</div>
                <div class="insight-list">
                    ${insights.length > 0
                        ? insights.map((txt) => `<div class="insight-item">${escapeHTML(txt)}</div>`).join('')
                        : '<p class="view-subtitle" style="margin-top:8px;">Complete habits across a few days to unlock personal consistency insights.</p>'}
                </div>
            </section>
        </div>

        <section class="sheet leaderboard-sheet">
            <div class="micro-label" style="margin-bottom:var(--sp-3);">Habit Consistency</div>
            ${rows}
        </section>
    `;
}

function buildFocusView() {
    const customChips = pomo.customTimers.map((t) => `
        <span class="custom-chip">
            <span>${escapeHTML(t.name)}</span>
            <span class="mono-num">${Math.round(t.seconds / 60)}m</span>
            <button type="button" data-pomo-remove="${escapeHTML(t.id)}" aria-label="Remove ${escapeHTML(t.name)}">${svgIcon('x', 12)}</button>
        </span>
    `).join('');

    const historyHTML = pomo.history.length === 0
        ? `<div class="empty-state" style="padding:var(--sp-5) var(--sp-3);">
                <div class="empty-icon-wrap">${svgIcon('clock', 18)}</div>
                <p class="empty-title">Your next focused session starts here.</p>
                <p class="empty-desc">Completed focus blocks will appear in your session log.</p>
           </div>`
        : `<div class="focus-history-list">
                ${pomo.history.slice(0, 10).map((item) => {
                    const dt = new Date(item.completedAt);
                    const timeLabel = dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' · ' + dt.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
                    return `
                        <div class="focus-history-row">
                            <span style="font-weight:500;">${escapeHTML(item.label || 'Deep Focus')}</span>
                            <span class="mono-num" style="font-size:12px;color:var(--ink-secondary);">${Math.round((item.seconds || 0) / 60)}m · ${escapeHTML(timeLabel)}</span>
                        </div>
                    `;
                }).join('')}
           </div>`;

    return `
        <div class="view-strip">
            <div>
                <div class="micro-label">Deep Work</div>
                <h1 class="view-title">Focus Timer</h1>
                <p class="view-subtitle">Calm, distraction-free intervals that keep running as you navigate.</p>
            </div>
        </div>

        <div class="focus-full-layout">
            ${buildPomodoroInstrument(true)}

            <section class="sheet settings-sheet">
                <div class="micro-label">Session Durations (Minutes)</div>
                <div class="custom-timer-grid">
                    <div class="field-group">
                        <label for="custom-work" class="micro-label">Focus</label>
                        <input id="custom-work" type="number" min="1" max="120" value="${Math.round(POMO_DURATIONS.work / 60)}" class="field-input mono-num">
                    </div>
                    <div class="field-group">
                        <label for="custom-short" class="micro-label">Short Break</label>
                        <input id="custom-short" type="number" min="1" max="60" value="${Math.round(POMO_DURATIONS.short / 60)}" class="field-input mono-num">
                    </div>
                    <div class="field-group">
                        <label for="custom-long" class="micro-label">Long Break</label>
                        <input id="custom-long" type="number" min="1" max="60" value="${Math.round(POMO_DURATIONS.long / 60)}" class="field-input mono-num">
                    </div>
                </div>
                <div>
                    <button type="button" class="btn-primary-pill" data-pomo-action="apply-defaults">Apply Durations</button>
                </div>

                <div class="micro-label" style="margin-top:var(--sp-2);">Add Custom Preset</div>
                <div class="settings-row">
                    <input id="new-timer-name" type="text" maxlength="18" placeholder="Preset name (e.g. Sprint)" class="field-input" style="flex:2;min-width:160px;">
                    <input id="new-timer-mins" type="number" min="1" max="180" value="45" class="field-input mono-num" style="flex:1;min-width:90px;">
                    <button type="button" class="btn-ghost-pill" data-pomo-action="add-custom">${svgIcon('plus', 15)}<span>Add</span></button>
                </div>
                ${customChips ? `<div class="custom-chips">${customChips}</div>` : ''}
            </section>

            <section class="sheet settings-sheet">
                <div class="micro-label">Recent Focus Sessions</div>
                ${historyHTML}
            </section>
        </div>
    `;
}

function buildSettingsView() {
    const isLoggedIn = !!currentUser;
    const displayName = escapeHTML(currentUser?.user_metadata?.display_name || 'User');
    const email = escapeHTML(currentUser?.email || '');
    const theme = getCurrentTheme();
    const notifSupported = 'Notification' in window;
    const notifState = notifSupported ? Notification.permission : 'unsupported';

    return `
        <div class="view-strip">
            <div>
                <div class="micro-label">Preferences</div>
                <h1 class="view-title">Settings</h1>
            </div>
        </div>

        <div class="settings-stack">
            <section class="sheet settings-sheet">
                <div class="micro-label">Appearance</div>
                <div class="settings-row">
                    <div>
                        <div style="font-weight:600;">Theme</div>
                        <div class="view-subtitle">Switch between warm cream light mode and charcoal dark mode.</div>
                    </div>
                    <button type="button" class="btn-ghost-pill" data-action="toggle-theme">
                        ${svgIcon(theme === 'dark' ? 'sun' : 'moon', 15)}
                        <span>${theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                    </button>
                </div>
            </section>

            <section class="sheet settings-sheet">
                <div class="micro-label">Account &amp; Sync</div>
                ${isLoggedIn ? `
                    <div class="settings-row">
                        <div>
                            <div style="font-weight:600;">${displayName}</div>
                            <div class="view-subtitle">${email}</div>
                        </div>
                        <div style="display:flex;gap:8px;">
                            <button type="button" class="btn-ghost-pill" data-action="sync-now">${svgIcon('refreshCw', 15)}<span>Sync Now</span></button>
                            <button type="button" class="btn-ghost-pill" data-action="sign-out" style="color:var(--destructive);">${svgIcon('logOut', 15)}<span>Sign Out</span></button>
                        </div>
                    </div>
                ` : `
                    <div class="settings-row">
                        <div>
                            <div style="font-weight:600;">Local Workspace</div>
                            <div class="view-subtitle">Sign in to back up and sync across devices.</div>
                        </div>
                        <button type="button" class="btn-primary-pill" data-action="open-auth">Sign In</button>
                    </div>
                `}
            </section>

            ${notifSupported ? `
            <section class="sheet settings-sheet">
                <div class="micro-label">Habit Reminders</div>
                <div class="settings-row">
                    <div>
                        <div style="font-weight:600;">Browser Notifications</div>
                        <div class="view-subtitle">${notifState === 'granted' ? 'Enabled for habits with a reminder time.' : notifState === 'denied' ? 'Blocked in browser settings.' : 'Allow gentle reminders while RoutineGrid is open.'}</div>
                    </div>
                    ${notifState === 'default' ? `<button type="button" class="btn-ghost-pill" data-action="enable-notifications">${svgIcon('bell', 15)}<span>Enable</span></button>` : ''}
                </div>
            </section>
            ` : ''}

            <section class="sheet settings-sheet">
                <div class="micro-label">Data Portability</div>
                <p class="view-subtitle">Export a JSON snapshot or restore from an existing backup file.</p>
                <div style="display:flex;gap:10px;flex-wrap:wrap;">
                    <button type="button" class="btn-ghost-pill" data-action="export-data">${svgIcon('download', 15)}<span>Export Backup (.json)</span></button>
                    <label class="btn-ghost-pill file-import-label">
                        ${svgIcon('upload', 15)}<span>Import Backup</span>
                        <input type="file" id="import-file-input" accept=".json,application/json" class="sr-only">
                    </label>
                </div>
            </section>

            <section class="sheet settings-sheet danger-sheet">
                <div class="micro-label" style="color:var(--destructive);">Danger Zone</div>
                <p class="view-subtitle">Permanently erase all habits, streaks, and XP${isLoggedIn ? ' (local and cloud)' : ''}.</p>
                <div>
                    <button type="button" class="btn-destructive-pill" data-action="hard-reset">${svgIcon('trash2', 15)}<span>Reset All Data</span></button>
                </div>
            </section>
        </div>
    `;
}

/* ── RENDER & CHROME UPDATES ──────────────────────────────────────── */
function renderView() {
    const container = document.getElementById('app-container');
    if (!container) return;

    const prevInput = document.getElementById('new-habit-input');
    const prevDraft = prevInput ? prevInput.value : null;
    const wasInputFocused = prevInput && document.activeElement === prevInput;

    if (state.activeTab === 'calendar') container.innerHTML = buildCalendarView();
    else if (state.activeTab === 'insights') container.innerHTML = buildInsightsView();
    else if (state.activeTab === 'focus') container.innerHTML = buildFocusView();
    else if (state.activeTab === 'settings') container.innerHTML = buildSettingsView();
    else container.innerHTML = buildDashboard();

    if (prevDraft) {
        const nextInput = document.getElementById('new-habit-input');
        if (nextInput) {
            nextInput.value = prevDraft;
            const counter = document.getElementById('new-habit-counter');
            if (counter) {
                const len = prevDraft.length;
                counter.textContent = `${len}/60`;
                counter.classList.toggle('visible', len >= 40);
                counter.classList.toggle('at-limit', len >= 60);
            }
            if (wasInputFocused) nextInput.focus();
        }
    }

    highlightNav();
}

function highlightNav() {
    document.querySelectorAll('[data-tab]').forEach((btn) => {
        const isActive = btn.getAttribute('data-tab') === state.activeTab;
        btn.classList.toggle('active', isActive);
        if (isActive) btn.setAttribute('aria-current', 'page');
        else btn.removeAttribute('aria-current');
    });
}

function switchTab(name) {
    if (!['dashboard', 'calendar', 'insights', 'focus', 'settings'].includes(name)) return;
    state.activeTab = name;
    saveState(false);
    renderView();
    const container = document.getElementById('app-container');
    if (container) {
        container.classList.remove('view-animate');
        void container.offsetWidth;
        container.classList.add('view-animate');
    }
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
}

function updateHeader() {
    const dateEl = document.getElementById('topbar-date');
    if (dateEl) {
        dateEl.textContent = new Date().toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric'
        }).toUpperCase();
    }

    const levelEl = document.getElementById('level-display');
    const xpTextEl = document.getElementById('xp-text-display');
    const barEl = document.getElementById('xp-bar');
    const trackEl = document.getElementById('xp-bar-track');

    if (levelEl) levelEl.textContent = `LVL ${state.level}`;
    if (xpTextEl) xpTextEl.textContent = `${state.xp}/${XP_PER_LEVEL}`;
    const pct = Math.max(0, Math.min(100, (state.xp / XP_PER_LEVEL) * 100));
    if (barEl) barEl.style.width = `${pct}%`;
    if (trackEl) trackEl.setAttribute('aria-valuenow', String(Math.round(pct)));
}

function updateUserMenu() {
    const wrap = document.getElementById('user-menu-wrap');
    if (!wrap) return;
    if (currentUser) {
        const displayName = currentUser.user_metadata?.display_name || 'User';
        const initial = (displayName || currentUser.email || 'U').charAt(0).toUpperCase();
        wrap.innerHTML = `
            <button type="button" class="user-avatar-btn" id="user-avatar-btn" aria-label="Account menu" aria-expanded="false">${escapeHTML(initial)}</button>
            <div class="user-dropdown hidden" id="user-dropdown">
                <div class="user-dropdown-header">
                    <div class="user-dropdown-name">${escapeHTML(displayName)}</div>
                    <div class="user-dropdown-email">${escapeHTML(currentUser.email || '')}</div>
                </div>
                <button type="button" class="user-dropdown-item" data-action="sync-now">${svgIcon('refreshCw', 14)}<span>Sync Now</span></button>
                <button type="button" class="user-dropdown-item" data-tab="settings">${svgIcon('settings', 14)}<span>Settings</span></button>
                <button type="button" class="user-dropdown-item danger" data-action="sign-out">${svgIcon('logOut', 14)}<span>Sign Out</span></button>
            </div>
        `;
    } else {
        wrap.innerHTML = `<button type="button" class="btn-signin-pill" data-action="open-auth">${svgIcon('user', 14)}<span>Sign In</span></button>`;
    }
}

function updateSyncStatusUI() {
    const dot = document.getElementById('rail-sync-dot');
    const text = document.getElementById('rail-sync-text');
    if (!dot || !text) return;

    dot.classList.remove('online', 'offline');
    if (!navigator.onLine) {
        dot.classList.add('offline');
        text.textContent = 'Offline';
    } else if (currentUser) {
        dot.classList.add('online');
        text.textContent = 'Cloud Synced';
    } else {
        text.textContent = 'Local Mode';
    }
}

/* ── ACCESSIBLE MODALS & FOCUS TRAP ───────────────────────────────── */
function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    lastFocusedBeforeModal = document.activeElement;
    activeModalId = id;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    const focusable = modal.querySelector('input:not([type="hidden"]):not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])');
    setTimeout(() => focusable?.focus(), 40);
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('hidden');
    if (activeModalId === id) activeModalId = null;
    document.body.style.overflow = '';
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
        lastFocusedBeforeModal.focus();
    }
}

function showAppConfirm({ title, message, confirmLabel = 'Confirm' }) {
    return new Promise((resolve) => {
        const modal = document.getElementById('app-dialog-modal');
        const titleEl = document.getElementById('dialog-title');
        const descEl = document.getElementById('dialog-desc');
        const yesBtn = document.getElementById('dialog-confirm-btn');
        const noBtn = document.getElementById('dialog-cancel-btn');
        if (!modal || !yesBtn || !noBtn) return resolve(false);

        if (titleEl) titleEl.textContent = title;
        if (descEl) descEl.textContent = message;
        yesBtn.textContent = confirmLabel;

        const cleanup = (result) => {
            yesBtn.removeEventListener('click', onYes);
            noBtn.removeEventListener('click', onNo);
            closeModal('app-dialog-modal');
            resolve(result);
        };
        const onYes = () => cleanup(true);
        const onNo = () => cleanup(false);

        yesBtn.addEventListener('click', onYes);
        noBtn.addEventListener('click', onNo);
        openModal('app-dialog-modal');
    });
}

/* ── PRE-CHECKED YESTERDAY HABITS ─────────────────────────────────── */
function checkPendingConfirmations() {
    const yesterday = yesterdayStr();
    pendingConfirmIds = state.habits.filter((h) => h.history?.[yesterday] === 'pre-checked').map((h) => h.id);
    if (pendingConfirmIds.length === 0) return;

    const list = document.getElementById('confirm-habits-list');
    if (list) {
        list.innerHTML = pendingConfirmIds.map((id) => {
            const h = state.habits.find((x) => x.id === id);
            return h ? `<div class="confirm-item">${escapeHTML(h.name)}</div>` : '';
        }).join('');
    }
    openModal('confirm-modal');
}

function resolvePendingConfirmations(didComplete) {
    const yesterday = yesterdayStr();
    let xpEarned = 0;
    pendingConfirmIds.forEach((id) => {
        const h = state.habits.find((x) => x.id === id);
        if (h && h.history?.[yesterday] === 'pre-checked') {
            if (didComplete) {
                h.history[yesterday] = true;
                state.totalCheckins++;
                xpEarned += XP_PER_CHECK;
                if (currentUser) saveCheckinToSupabase(h.id, yesterday, true);
            } else {
                delete h.history[yesterday];
                if (currentUser) deleteCheckinFromSupabase(h.id, yesterday);
            }
        }
    });
    pendingConfirmIds = [];
    if (xpEarned > 0) {
        addXP(xpEarned);
        showToast(`+${xpEarned} XP confirmed.`, 'xp');
    }
    saveState();
    renderView();
    closeModal('confirm-modal');
}

/* ── REMINDER CHECKER ─────────────────────────────────────────────── */
function checkHabitReminders() {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const today = todayStr();

    state.habits.forEach((h) => {
        if (!h.reminder || h.paused) return;
        if (!isScheduledForDate(h, today)) return;
        if (h.history?.[today] === true) return;
        const notifKey = `${h.id}_${today}`;
        if (h.reminder === hhmm && !lastNotifiedKey[notifKey]) {
            lastNotifiedKey[notifKey] = true;
            try {
                new Notification('RoutineGrid Reminder', {
                    body: `${h.emoji || ''} ${h.name}`.trim(),
                    icon: 'icon-192.png'
                });
            } catch {}
        }
    });
}

/* ── EXPORT / VALIDATED IMPORT / HARD RESET ───────────────────────── */
function exportData() {
    const payload = {
        ...state,
        _exportedAt: new Date().toISOString(),
        _source: currentUser ? 'cloud' : 'local'
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `routinegrid_backup_${todayStr()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Backup exported.', 'success');
}

function validateImportedState(raw) {
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.habits)) return null;
    if (raw.habits.length > 200) return null;

    const datePattern = /^\d{4}-\d{2}-\d{2}$/;
    const sanitizedHabits = [];
    for (const item of raw.habits) {
        if (!item || typeof item !== 'object') return null;
        const name = typeof item.name === 'string' ? item.name.trim().slice(0, 60) : '';
        if (!name) continue;
        const id = (typeof item.id === 'number' || typeof item.id === 'string') ? item.id : Date.now() + sanitizedHabits.length;
        const cleanHistory = {};
        if (item.history && typeof item.history === 'object') {
            for (const [k, v] of Object.entries(item.history)) {
                if (datePattern.test(k) && (v === true || v === 'pre-checked')) {
                    cleanHistory[k] = v;
                }
            }
        }
        sanitizedHabits.push(normalizeHabit({
            ...item,
            id,
            name,
            history: cleanHistory
        }));
    }

    return {
        habits: sanitizedHabits,
        xp: Math.max(0, Math.min(99, Math.floor(Number(raw.xp) || 0))),
        level: Math.max(1, Math.min(9999, Math.floor(Number(raw.level) || 1))),
        totalCheckins: Math.max(0, Math.floor(Number(raw.totalCheckins) || 0)),
        activeTab: 'dashboard'
    };
}

function handleImportFile(file) {
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
        showToast('Backup file exceeds 2 MB limit.', 'error');
        return;
    }
    const reader = new FileReader();
    reader.onload = async (e) => {
        try {
            const parsed = JSON.parse(e.target.result);
            const validated = validateImportedState(parsed);
            if (!validated) {
                showToast('Invalid backup schema.', 'error');
                return;
            }
            state = validated;
            saveState();
            renderView();
            showToast('Backup imported.', 'success');
            if (currentUser) await syncLocalAndLoadCloud();
        } catch {
            showToast('Could not parse JSON file.', 'error');
        }
    };
    reader.readAsText(file);
}

async function hardReset() {
    const ok = await showAppConfirm({
        title: 'Reset All Data',
        message: currentUser
            ? 'Permanently delete all local and cloud habits, streaks, and XP?'
            : 'Permanently delete all local habits, streaks, and XP?',
        confirmLabel: 'Delete Everything'
    });
    if (!ok) return;

    if (currentUser && supabaseClient) {
        try {
            await supabaseClient.from('habit_checkins').delete().eq('user_id', currentUser.id);
            await supabaseClient.from('habits').delete().eq('user_id', currentUser.id);
            await supabaseClient.from('profiles').upsert({
                id: currentUser.id,
                xp: 0,
                level: 1,
                total_checkins: 0,
                updated_at: new Date().toISOString()
            }, { onConflict: 'id' });
        } catch {}
    }
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(POMO_STORAGE_KEY);
    localStorage.removeItem(OFFLINE_QUEUE_KEY);
    location.reload();
}

/* ── EVENT DELEGATION & BOOTSTRAP ─────────────────────────────────── */
function bindGlobalEvents() {
    const collapseBtn = document.getElementById('rail-collapse-btn');
    const rail = document.getElementById('app-rail');
    if (collapseBtn && rail) {
        const initiallyCollapsed = localStorage.getItem('routinegrid_rail_collapsed') === 'true';
        if (initiallyCollapsed) {
            rail.classList.add('collapsed');
            collapseBtn.setAttribute('aria-expanded', 'false');
            collapseBtn.innerHTML = svgIcon('panelLeftOpen', 18);
        }
        collapseBtn.addEventListener('click', () => {
            const collapsed = rail.classList.toggle('collapsed');
            document.documentElement.setAttribute('data-rail-collapsed', String(collapsed));
            localStorage.setItem('routinegrid_rail_collapsed', String(collapsed));
            collapseBtn.setAttribute('aria-expanded', String(!collapsed));
            collapseBtn.setAttribute('aria-label', collapsed ? 'Expand navigation rail' : 'Collapse navigation rail');
            collapseBtn.innerHTML = svgIcon(collapsed ? 'panelLeftOpen' : 'panelLeftClose', 18);
        });
    }

    document.getElementById('habit-advanced-toggle')?.addEventListener('click', () => {
        const panel = document.getElementById('habit-advanced-fields');
        const isHidden = panel?.classList.contains('hidden');
        setAdvancedFieldsExpanded(Boolean(isHidden));
    });

    document.addEventListener('click', (e) => {
        const target = e.target;

        const menuWrap = document.getElementById('user-menu-wrap');
        const dd = document.getElementById('user-dropdown');
        if (target.closest('#user-avatar-btn')) {
            dd?.classList.toggle('hidden');
            return;
        }
        if (dd && menuWrap && !menuWrap.contains(target)) {
            dd.classList.add('hidden');
        }

        if (target.classList.contains('modal-overlay') && target.id && target.id !== 'app-dialog-modal') {
            closeModal(target.id);
            return;
        }

        const closeBtn = target.closest('[data-close-modal]');
        if (closeBtn) {
            closeModal(closeBtn.getAttribute('data-close-modal'));
            return;
        }

        const emojiBtn = target.closest('[data-pick-emoji]');
        if (emojiBtn) {
            renderIconPicker(emojiBtn.getAttribute('data-pick-emoji'));
            return;
        }

        const calCell = target.closest('[data-cal-date]');
        if (calCell) {
            selectedCalendarDate = calCell.getAttribute('data-cal-date');
            renderView();
            return;
        }

        const tabBtn = target.closest('[data-tab]');
        if (tabBtn) {
            dd?.classList.add('hidden');
            switchTab(tabBtn.getAttribute('data-tab'));
            return;
        }

        const navBtn = target.closest('[data-nav]');
        if (navBtn) {
            switchTab(navBtn.getAttribute('data-nav'));
            return;
        }

        const authModeBtn = target.closest('[data-auth-mode]');
        if (authModeBtn) {
            showAuthMode(authModeBtn.getAttribute('data-auth-mode'));
            return;
        }

        const pomoModeBtn = target.closest('[data-pomo-mode]');
        if (pomoModeBtn) {
            pomodoroSwitchMode(pomoModeBtn.getAttribute('data-pomo-mode'));
            return;
        }

        const pomoActionBtn = target.closest('[data-pomo-action]');
        if (pomoActionBtn) {
            const act = pomoActionBtn.getAttribute('data-pomo-action');
            if (act === 'toggle') pomodoroToggle();
            else if (act === 'reset') pomodoroReset();
            else if (act === 'skip') pomodoroSkip();
            else if (act === 'apply-defaults') applyDefaultPomoDurations();
            else if (act === 'add-custom') addCustomTimer();
            return;
        }

        const removeCustomBtn = target.closest('[data-pomo-remove]');
        if (removeCustomBtn) {
            removeCustomTimer(removeCustomBtn.getAttribute('data-pomo-remove'));
            return;
        }

        const actionBtn = target.closest('[data-action]');
        if (actionBtn) {
            const action = actionBtn.getAttribute('data-action');
            const habitId = actionBtn.getAttribute('data-habit-id');
            if (action === 'toggle-check') {
                toggleCheck(habitId, actionBtn.getAttribute('data-date'));
            } else if (action === 'open-habit-create') {
                openHabitModal(null);
            } else if (action === 'edit-habit') {
                openHabitModal(habitId);
            } else if (action === 'move-habit-up') {
                moveHabit(habitId, -1);
            } else if (action === 'move-habit-down') {
                moveHabit(habitId, 1);
            } else if (action === 'delete-habit') {
                deleteHabit(habitId);
            } else if (action === 'week-prev') {
                weekOffset--;
                renderView();
            } else if (action === 'week-next') {
                weekOffset++;
                renderView();
            } else if (action === 'week-today') {
                weekOffset = 0;
                renderView();
            } else if (action === 'cal-prev') {
                calendarMonthOffset--;
                renderView();
            } else if (action === 'cal-next') {
                calendarMonthOffset++;
                renderView();
            } else if (action === 'cal-today') {
                calendarMonthOffset = 0;
                selectedCalendarDate = todayStr();
                renderView();
            } else if (action === 'toggle-theme') {
                applyTheme(getCurrentTheme() === 'dark' ? 'light' : 'dark');
                if (state.activeTab === 'settings') renderView();
            } else if (action === 'enable-notifications') {
                if ('Notification' in window) {
                    Notification.requestPermission().then(() => renderView());
                }
            } else if (action === 'open-auth') {
                showAuthMode('login');
                openModal('auth-modal');
            } else if (action === 'sync-now') {
                dd?.classList.add('hidden');
                syncLocalAndLoadCloud().then(() => showToast('Synced.', 'success'));
            } else if (action === 'sign-out') {
                dd?.classList.add('hidden');
                signOut();
            } else if (action === 'export-data') {
                exportData();
            } else if (action === 'hard-reset') {
                hardReset();
            }
        }
    });

    document.addEventListener('submit', (e) => {
        if (e.target.id === 'add-habit-form') {
            e.preventDefault();
            addHabitFromForm(e.target);
        } else if (e.target.id === 'habit-editor-form') {
            e.preventDefault();
            saveHabitFromModal();
        } else if (e.target.id === 'auth-login-form') {
            e.preventDefault();
            handleSignIn();
        } else if (e.target.id === 'auth-signup-form') {
            e.preventDefault();
            handleSignUp();
        } else if (e.target.id === 'auth-reset-form') {
            e.preventDefault();
            handleResetPassword();
        }
    });

    document.addEventListener('input', (e) => {
        if (e.target.id === 'new-habit-input') {
            const counter = document.getElementById('new-habit-counter');
            if (counter) {
                const len = e.target.value.length;
                counter.textContent = `${len}/60`;
                counter.classList.toggle('visible', len >= 40);
                counter.classList.toggle('at-limit', len >= 60);
            }
        }
    });

    document.addEventListener('change', (e) => {
        if (e.target.id === 'import-file-input') {
            handleImportFile(e.target.files?.[0]);
            e.target.value = '';
        }
    });

    document.getElementById('confirm-yes-btn')?.addEventListener('click', () => resolvePendingConfirmations(true));
    document.getElementById('confirm-no-btn')?.addEventListener('click', () => resolvePendingConfirmations(false));

    document.addEventListener('keydown', (e) => {
        if (!activeModalId) return;
        const modal = document.getElementById(activeModalId);
        if (!modal) return;

        if (e.key === 'Escape' && activeModalId !== 'app-dialog-modal') {
            closeModal(activeModalId);
            return;
        }

        if (e.key === 'Tab') {
            const focusables = [...modal.querySelectorAll('button:not([disabled]):not(.hidden), input:not([disabled]):not(.hidden), select:not([disabled]):not(.hidden), [tabindex]:not([tabindex="-1"])')]
                .filter((el) => el.offsetParent !== null);
            if (focusables.length === 0) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    });

    window.addEventListener('online', () => {
        updateSyncStatusUI();
        if (currentUser) syncLocalAndLoadCloud();
    });
    window.addEventListener('offline', updateSyncStatusUI);

    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredInstallPrompt = e;
        const installBtn = document.getElementById('install-btn');
        if (installBtn) {
            installBtn.classList.remove('hidden');
            installBtn.addEventListener('click', async () => {
                if (!deferredInstallPrompt) return;
                deferredInstallPrompt.prompt();
                await deferredInstallPrompt.userChoice;
                deferredInstallPrompt = null;
                installBtn.classList.add('hidden');
            }, { once: true });
        }
    });
}

async function initApp() {
    applyTheme(getCurrentTheme());
    hydrateStaticIcons();
    bindGlobalEvents();
    initAppLocal();
    updateHeader();
    updateUserMenu();
    updateSyncStatusUI();
    renderView();
    checkPendingConfirmations();

    setInterval(checkHabitReminders, 30000);

    if (supabaseClient) {
        try {
            const { data: { session } } = await supabaseClient.auth.getSession();
            if (session?.user) {
                currentUser = session.user;
                await syncLocalAndLoadCloud();
            }
        } catch (e) {
            console.warn('Session check skipped:', e);
        }

        supabaseClient.auth.onAuthStateChange(async (event, session) => {
            if (event === 'TOKEN_REFRESHED' && session?.user) {
                currentUser = session.user;
                updateSyncStatusUI();
            } else if (event === 'SIGNED_OUT') {
                currentUser = null;
                currentProfile = null;
                updateUserMenu();
                updateSyncStatusUI();
            }
        });
    }

    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js').catch((err) => console.warn('SW error:', err));
        });
    }
}

initApp();
