"use client";

import { useEffect, useRef, useState } from "react";

export type RenderMode = "pending" | "webgl" | "static";

interface State {
  mode: RenderMode;
  mobile: boolean;
}

/**
 * Decides whether we may run WebGL.
 * Static poster mode when: reduced motion, no WebGL, low-power hardware, or `?static` in the URL.
 */
export function useRenderMode(): State {
  const [state, setState] = useState<State>({ mode: "pending", mobile: false });

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;

    let webgl = false;
    try {
      const canvas = document.createElement("canvas");
      const gl = (canvas.getContext("webgl2") || canvas.getContext("webgl")) as WebGLRenderingContext | null;
      webgl = !!gl;
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      webgl = false;
    }

    const nav = navigator as Navigator & { deviceMemory?: number };
    const lowPower =
      (nav.hardwareConcurrency !== undefined && nav.hardwareConcurrency <= 2) ||
      (nav.deviceMemory !== undefined && nav.deviceMemory <= 2);
    const forced = new URLSearchParams(window.location.search).has("static");

    setState({ mode: reduce || !webgl || lowPower || forced ? "static" : "webgl", mobile });
  }, []);

  return state;
}

/** Tracks whether an element is near the viewport, so off-screen canvases can pause. */
export function useInView<T extends Element>(rootMargin = "120px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return { ref, inView };
}
