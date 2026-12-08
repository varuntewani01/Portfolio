/**
 * Scroll-driven lighting.
 * Each section has a "mood" (key-light colour temperature, intensity, camera offset).
 * Scenes call `sampleMood()` every frame and damp toward the result, so changes are always eased.
 */
export interface Mood {
  temp: number; // kelvin
  intensity: number;
  camZ: number;
  camY: number;
}

const ORDER = ["hero", "about", "technologies", "projects", "philosophy", "experience", "beyond", "contact"] as const;

const MOODS: Record<(typeof ORDER)[number], Mood> = {
  hero: { temp: 8200, intensity: 2.2, camZ: 0, camY: 0 },
  about: { temp: 7000, intensity: 1.7, camZ: 0.4, camY: 0.15 },
  technologies: { temp: 9000, intensity: 2.0, camZ: 0, camY: 0 },
  projects: { temp: 6500, intensity: 1.5, camZ: 0.5, camY: -0.15 },
  philosophy: { temp: 6000, intensity: 1.4, camZ: 0.3, camY: 0 },
  experience: { temp: 5600, intensity: 1.3, camZ: 0.3, camY: 0.1 },
  beyond: { temp: 4200, intensity: 1.1, camZ: 0.6, camY: 0 },
  contact: { temp: 7600, intensity: 2.4, camZ: -0.2, camY: 0 },
};

let tops: number[] = [];

function measure() {
  tops = ORDER.map((id) => {
    const el = document.getElementById(id);
    return el ? el.getBoundingClientRect().top + window.scrollY : Number.POSITIVE_INFINITY;
  });
}

/** Start tracking section offsets. Returns a cleanup function. */
export function trackSections(): () => void {
  measure();
  const ro = new ResizeObserver(measure);
  ro.observe(document.body);
  window.addEventListener("resize", measure);
  window.addEventListener("load", measure);
  return () => {
    ro.disconnect();
    window.removeEventListener("resize", measure);
    window.removeEventListener("load", measure);
  };
}

const smooth = (t: number) => {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
};

export function sampleMood(out: Mood): Mood {
  const y = window.scrollY + window.innerHeight * 0.5;
  let i = 0;
  for (let k = 0; k < tops.length; k++) if (tops[k] <= y) i = k;
  const a = MOODS[ORDER[i]];
  const nextIndex = Math.min(i + 1, ORDER.length - 1);
  const b = MOODS[ORDER[nextIndex]];
  const t0 = tops[i];
  const t1 = tops[nextIndex];
  const t = nextIndex !== i && Number.isFinite(t1) && t1 > t0 ? smooth((y - t0) / (t1 - t0)) : 0;
  out.temp = a.temp + (b.temp - a.temp) * t;
  out.intensity = a.intensity + (b.intensity - a.intensity) * t;
  out.camZ = a.camZ + (b.camZ - a.camZ) * t;
  out.camY = a.camY + (b.camY - a.camY) * t;
  return out;
}

/** Tanner Helland approximation. Returns linear-ish 0..1 sRGB components. */
export function kelvinToRgb(kelvin: number): [number, number, number] {
  const t = kelvin / 100;
  const clamp = (v: number) => Math.min(255, Math.max(0, v)) / 255;
  const r = t <= 66 ? 255 : 329.698727446 * Math.pow(t - 60, -0.1332047592);
  const g = t <= 66 ? 99.4708025861 * Math.log(t) - 161.1195681661 : 288.1221695283 * Math.pow(t - 60, -0.0755148492);
  const b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
  return [clamp(r), clamp(g), clamp(b)];
}
