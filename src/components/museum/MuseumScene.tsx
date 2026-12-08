"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Project } from "@/data/projects";
import { MEDIA, registerGsap } from "@/lib/animations";
import { scrollToTarget } from "@/lib/scroll";
import { setNavOverride } from "@/lib/navTheme";
import { cn, pad } from "@/lib/utils";
import ProgressIndicator from "@/components/ui/ProgressIndicator";
import ExhibitionRoom from "./ExhibitionRoom";
import ExhibitPlacard from "./ExhibitPlacard";
import MuseumCamera from "./MuseumCamera";
import MuseumCorridor from "./MuseumCorridor";
import MuseumGallery from "./MuseumGallery";
import MuseumNavigation from "./MuseumNavigation";
import { CAMERA_POSE, MUSEUM, endWallZ, roomZ } from "./geometry";
import { animateRoom } from "./roomAnimations";

const QUERY_3D = `${MEDIA.desktop} and ${MEDIA.motionOk}`;

function subscribe(cb: () => void) {
  const mq = window.matchMedia(QUERY_3D);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/**
 * Selected works. Desktop with motion: a walkable CSS 3D museum.
 * Tablet, mobile or reduced motion: an immersive vertical gallery.
 */
export default function MuseumScene({ projects }: { projects: Project[] }) {
  const is3d = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY_3D).matches,
    () => false,
  );

  return (
    <section id="works" aria-labelledby="works-title" className="relative">
      {is3d && projects.length > 0 ? (
        <Museum3D projects={projects} />
      ) : (
        <MuseumGallery projects={projects} />
      )}
    </section>
  );
}

/* ───────────────────────────── 3D museum ───────────────────────────── */

const TRAVEL = 1.5; // timeline seconds between rooms
const HOLD = 1.6; // dwell time in front of an exhibit
const INTRO = 0.35;

function Museum3D({ projects }: { projects: Project[] }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const swayRef = useRef<HTMLDivElement>(null);
  const yawRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const outroRef = useRef<HTMLDivElement>(null);
  const fogRef = useRef<HTMLDivElement>(null);
  const placardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stopsRef = useRef<number[]>([]);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const activeRef = useRef(-1);
  const [active, setActive] = useState(-1);
  const darkRef = useRef(false);
  const [inDarkRoom, setInDarkRoom] = useState(false);
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    const { gsap, ScrollTrigger } = registerGsap();
    const stage = stageRef.current!;
    const world = worldRef.current!;
    const yaw = yawRef.current!;
    const sway = swayRef.current!;
    const n = projects.length;

    const ctx = gsap.context(() => {
      // Fit the scene to the viewport: scaling the world and the perspective
      // together keeps the projection identical at any screen size.
      const fit = () => {
        const s = Math.min(window.innerWidth / 1440, window.innerHeight / 860);
        stage.style.perspective = `${MUSEUM.eye * s}px`;
        gsap.set(sway, { scale: s });
      };
      fit();
      window.addEventListener("resize", fit);

      const camTo = (x: number, y: number, z: number) => ({ x: -x, y: -y, z: -z });
      gsap.set(world, camTo(0, -60, MUSEUM.startZ));
      gsap.set(yaw, { rotationY: 0 });

      const arrivals: number[] = [];
      const tl = gsap.timeline({ defaults: { ease: "none" } });

      tl.to(introRef.current, { autoAlpha: 0, y: -60, duration: 0.7, ease: "power1.in" }, INTRO);

      let t = INTRO;
      projects.forEach((project, i) => {
        const pose = CAMERA_POSE[project.exhibit];
        const arrive = t + TRAVEL;
        arrivals.push(arrive);

        tl.to(world, { ...camTo(pose.x, pose.y, roomZ(i) + pose.distance), duration: TRAVEL, ease: "power2.inOut" }, t);
        tl.to(yaw, { rotationY: pose.yaw, duration: TRAVEL, ease: "power2.inOut" }, t);

        const room = world.querySelector<HTMLElement>(`[data-room="${i}"]`);
        if (room) animateRoom(tl, room, project.exhibit, t + TRAVEL * 0.3, TRAVEL * 0.75);

        // The dark room switches off the paper haze.
        if (project.exhibit === "cinematic") {
          tl.to(fogRef.current, { autoAlpha: 0, duration: TRAVEL * 0.5 }, t + TRAVEL * 0.4);
          if (i < n - 1) tl.to(fogRef.current, { autoAlpha: 1, duration: TRAVEL * 0.5 }, arrive + HOLD + TRAVEL * 0.4);
        }

        const placard = placardRefs.current[i];
        if (placard) {
          tl.fromTo(
            placard,
            { autoAlpha: 0, y: 40 },
            { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" },
            arrive - 0.35,
          );
          tl.fromTo(
            placard.querySelectorAll(".reveal-line > span"),
            { yPercent: 110 },
            { yPercent: 0, duration: 0.5, ease: "power3.out" },
            arrive - 0.3,
          );
          tl.to(placard, { autoAlpha: 0, y: -24, duration: 0.35, ease: "power1.in" }, arrive + HOLD);
        }
        t = arrive + HOLD;
      });

      // Walk to the end wall.
      tl.to(world, { ...camTo(0, -60, endWallZ(n) + 1300), duration: TRAVEL, ease: "power2.inOut" }, t);
      tl.to(yaw, { rotationY: 0, duration: TRAVEL, ease: "power2.inOut" }, t);
      tl.fromTo(outroRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, t + TRAVEL - 0.4);
      tl.to({}, { duration: 0.35 }, t + TRAVEL);

      const total = tl.duration();
      stopsRef.current = arrivals.map((a) => (a + HOLD * 0.45) / total);

      // Culling keeps the scene cheap and correct:
      //  - behind: CSS 3D draws planes behind the viewer mirrored and huge
      //  - far: distant rooms are tiny but still cost full-size GPU layers
      // display:none drops them from the compositor; visibility:hidden does not.
      const EYE = MUSEUM.eye;
      const FAR = 1.15 * MUSEUM.roomSpacing;
      const cullables = Array.from(world.querySelectorAll<HTMLElement>("[data-cull], [data-cull-abs]")).map((el) => {
        const abs = el.dataset.cullAbs;
        const room = el.closest<HTMLElement>("[data-room]");
        const z =
          abs !== undefined
            ? Number(abs)
            : roomZ(Number(room?.dataset.room ?? 0)) + Number(el.dataset.cull);
        const near = el.dataset.cullNear !== undefined ? Number(el.dataset.cullNear) : z + 800;
        return { el, z, near, hidden: false };
      });
      const cull = () => {
        const camZ = -Number(gsap.getProperty(world, "z"));
        for (const c of cullables) {
          const hide = c.z - camZ > EYE - 60 || camZ - c.near > FAR;
          if (hide !== c.hidden) {
            c.hidden = hide;
            c.el.style.display = hide ? "none" : "";
          }
        }
      };
      cull();

      let ticking = false;
      tl.eventCallback("onUpdate", () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          cull();
          const time = tl.time();
          if (barRef.current) barRef.current.style.transform = `scaleX(${tl.progress()})`;
          let next = -1;
          for (let i = 0; i < arrivals.length; i++) if (time >= arrivals[i] - TRAVEL * 0.5) next = i;
          if (time > arrivals[arrivals.length - 1] + HOLD + TRAVEL * 0.5) next = -1;
          const lastDark = projects[n - 1].exhibit === "cinematic";
          const dark =
            (next >= 0 && projects[next].exhibit === "cinematic") ||
            (lastDark && time > arrivals[n - 1]);
          if (dark !== darkRef.current) {
            darkRef.current = dark;
            setInDarkRoom(dark);
          }
          if (next !== activeRef.current) {
            activeRef.current = next;
            setActive(next);
          }
        });
      });

      triggerRef.current = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        // Lenis already smooths the scroll; a second scrub lag on top feels like input delay.
        scrub: true,
        animation: tl,
        onToggle: (self) => setOnScreen(self.isActive),
      });

      // Look-around only while pinned and idle — stacking sway on scroll recomposites the whole tree.
      const rx = gsap.quickTo(sway, "rotationX", { duration: 1.2, ease: "power3" });
      const ry = gsap.quickTo(sway, "rotationY", { duration: 1.2, ease: "power3" });
      let swayRaf = 0;
      let pendingX = 0;
      let pendingY = 0;
      const flushSway = () => {
        swayRaf = 0;
        if (!triggerRef.current?.isActive) return;
        ry(pendingX);
        rx(pendingY);
      };
      const onMove = (e: PointerEvent) => {
        pendingX = (e.clientX / window.innerWidth - 0.5) * 3;
        pendingY = -(e.clientY / window.innerHeight - 0.5) * 2;
        if (!swayRaf) swayRaf = requestAnimationFrame(flushSway);
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      ScrollTrigger.refresh();

      return () => {
        window.removeEventListener("resize", fit);
        window.removeEventListener("pointermove", onMove);
        if (swayRaf) cancelAnimationFrame(swayRaf);
      };
    }, stage);

    return () => {
      ctx.revert();
      triggerRef.current = null;
    };
  }, [projects]);

  const goTo = useCallback((index: number) => {
    const st = triggerRef.current;
    const stop = stopsRef.current[index];
    if (!st || stop === undefined) return;
    scrollToTarget(st.start + stop * (st.end - st.start), { duration: 2 });
  }, []);

  const n = projects.length;

  // The page navbar sits over the scene too: give it paper text in the dark room.
  useEffect(() => {
    // Only while the museum is pinned: the timeline keeps its end state after you scroll past.
    setNavOverride(inDarkRoom && onScreen ? "dark" : null);
  }, [inDarkRoom, onScreen]);
  useEffect(() => () => setNavOverride(null), []);

  return (
    <div ref={sectionRef} style={{ height: `${n * 135 + 170}vh` }} className="relative bg-paper">
      <div ref={stageRef} className="museum-stage sticky top-0 h-svh w-full bg-paper">
        {/* 3D world (decorative: the information lives in the placards) */}
        <div aria-hidden className="absolute inset-0 preserve-3d">
          <MuseumCamera swayRef={swayRef} yawRef={yawRef} worldRef={worldRef}>
            <MuseumCorridor projects={projects} />
            {projects.map((p, i) => (
              <ExhibitionRoom key={p.id} project={p} index={i} />
            ))}
          </MuseumCamera>
        </div>

        <div ref={fogRef} aria-hidden className="museum-fog pointer-events-none absolute inset-0" />

        {/* HUD */}
        <div
          className={cn(
            "pointer-events-none absolute inset-0 transition-colors duration-700",
            inDarkRoom ? "text-paper" : "text-ink",
          )}
        >
          <div className="absolute inset-x-10 top-28 flex items-start justify-between">
            <p className="label-mono">
              Room 04 <span className="mx-3 inline-block h-px w-12 bg-current/50 align-middle" />
              <span className="opacity-60">The main exhibition</span>
            </p>
          </div>
          <div className="absolute right-10 top-1/2 -translate-y-1/2">
            <MuseumNavigation projects={projects} active={active} onSelect={goTo} />
          </div>
          <ProgressIndicator
            barRef={barRef}
            current={active >= 0 ? pad(active + 1) : "—"}
            total={pad(n)}
            className="absolute bottom-8 right-10 w-[min(28rem,40vw)]"
          />
        </div>

        <div ref={introRef} className="pointer-events-none absolute inset-x-10 top-[22%]">
          <h2 id="works-title" className="font-display text-[clamp(3.5rem,8vw,8rem)]">
            Selected
            <br />
            <em className="text-gradient">works.</em>
          </h2>
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-ink/70">
            A collection of ideas transformed into digital experiences.
          </p>
          <p className="label-mono mt-10 flex items-center gap-3 text-muted">
            <span className="inline-block h-8 w-px animate-pulse bg-ink/40" />
            Scroll to walk through the gallery
          </p>
        </div>

        {projects.map((p, i) => (
          <div
            key={p.id}
            ref={(el) => {
              placardRefs.current[i] = el;
            }}
            className="invisible absolute bottom-8 left-10 w-[min(30rem,38vw)] border border-ink/10 bg-paper/95 p-7 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.35)]"
          >
            <ExhibitPlacard project={p} total={n} />
          </div>
        ))}

        <div
          ref={outroRef}
          className="invisible absolute bottom-10 left-10 flex items-center gap-4"
        >
          <button
            type="button"
            onClick={() => scrollToTarget("#process")}
            className="label-mono border border-ink/20 bg-paper px-5 py-3 text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            Continue to the process →
          </button>
        </div>
      </div>

      {/* Screen-reader & no-JS friendly list of every exhibit. */}
      <ul className="sr-only">
        {projects.map((p) => (
          <li key={p.id}>
            {p.title} — {p.category}, {p.year}. {p.description} Built with {p.tech.join(", ")}.
            {p.liveUrl && <a href={p.liveUrl}>Live site</a>}
            {p.githubUrl && <a href={p.githubUrl}>Source code</a>}
          </li>
        ))}
      </ul>
    </div>
  );
}
