// Who may open what. One place for every lock in the app.
// While the paywall switch is off (app_settings.paywall_enabled = 'false', the default) every
// check below says "yes", so nothing is locked and no lock icon is drawn.
const GOALS = [
  { id: "admission", title: "ভার্সিটি ভর্তি", desc: "ক, খ, গ ও মেডিকেল", icon: "graduation-cap" },
  { id: "job", title: "চাকরি", desc: "BCS, ব্যাংক, প্রাইমারি ও অন্যান্য", icon: "briefcase" }
];
const JOB_TARGETS = [
  ["bcs", "BCS"], ["bank", "ব্যাংক"], ["primary", "প্রাইমারি"], ["other", "অন্যান্য চাকরি"]
];
const TRACK_KEY = "conceptmcq_track";
const JOB_TARGET_KEY = "conceptmcq_job_target";
const SECOND_UNIT_KEY = "conceptmcq_second_unit";
const MAIN_UNIT_KEY = "conceptmcq_main_unit";

const access = (() => {
  // paywall: is the switch on. all: admin. scopes: what the student's packs open.
  const state = { paywall: false, all: false, scopes: [] };
  const listeners = new Set();
  const emit = () => listeners.forEach(fn => { try { fn(); } catch (e) { console.warn(e); } });

  const paywallOn = () => FEATURES.accounts && state.paywall;

  // May the student open this track (and unit)? Always true while the paywall is off.
  function canOpen(track, unit = null) {
    if (!paywallOn() || state.all) return true;
    return state.scopes.some(s => s.track === track && (!s.unit || s.unit === unit));
  }

  // For a tap on something that may be locked. Sends the student to the packages page if it is.
  function guard(track, unit = null) {
    if (canOpen(track, unit)) return true;
    navigateTo("/packages");
    return false;
  }

  async function refresh() {
    if (!FEATURES.accounts) return;
    try {
      const c = await cloud.client();
      if (!c) return;
      const { data, error } = await c.rpc("my_access");
      if (error || !data) return;
      state.paywall = !!data.paywall;
      state.all = !!data.all;
      state.scopes = Array.isArray(data.scopes) ? data.scopes : [];
      emit();
    } catch (e) {
      // Offline or the migration is not run yet: stay open
    }
  }

  const getTrack = () => (localStorage.getItem(TRACK_KEY) === "job" ? "job" : "admission");
  const getJobTarget = () => {
    const v = localStorage.getItem(JOB_TARGET_KEY) || "";
    return JOB_TARGETS.some(([id]) => id === v) ? v : "";
  };
  const getSecondUnit = () => localStorage.getItem(SECOND_UNIT_KEY) || "";
  const getMainUnit = () => localStorage.getItem(MAIN_UNIT_KEY) || "";

  // The unit tabs to show: the two chosen units if there is a second one, otherwise all of them
  function unitTabs(streams) {
    const ids = [getMainUnit(), getSecondUnit()];
    const two = ids[0] && ids[1] && ids[0] !== ids[1] ? streams.filter(s => ids.includes(s.id)) : [];
    return two.length === 2 ? two : streams;
  }

  return { state, paywallOn, canOpen, guard, refresh, getTrack, getJobTarget, getSecondUnit, getMainUnit, unitTabs, on: fn => listeners.add(fn) };
})();

if (FEATURES.accounts) {
  cloud.on(() => access.refresh());
  access.refresh();
}
