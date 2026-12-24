"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import type { Project } from "@/lib/types";

/** Scenes zoom into the screenshot, so they request more pixels than they fill. */
const ZOOMED_SIZES = "(min-width: 768px) 1200px, 200vw";

const PLAIN_SIZES = "(min-width: 768px) 560px, 90vw";

/** Places a layer over a region of a 1600x1000 screenshot. */
const region = (x: number, y: number, width: number, height: number) =>
  ({
    left: `${x / 16}%`,
    top: `${y / 10}%`,
    width: `${width / 16}%`,
    height: `${height / 10}%`,
  }) as CSSProperties;

const step = (index: number) => ({ "--step": index }) as CSSProperties;

type ScreenshotProps = {
  src: string;
  /** Side to keep when the capture is wider than the scene. */
  align?: "object-top" | "object-left-top";
};

function Screenshot({ src, align = "object-top" }: ScreenshotProps) {
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes={ZOOMED_SIZES}
      className={`object-cover ${align}`}
    />
  );
}

type Point = [x: number, y: number];

/** Pointer that travels between two points of the screenshot and clicks. */
function Cursor({ from, to }: { from: Point; to: Point }) {
  const path = {
    "--from": `${from[0] / 16}cqw ${from[1] / 16}cqw`,
    "--to": `${to[0] / 16}cqw ${to[1] / 16}cqw`,
  } as CSSProperties;

  return (
    <svg className="scene-cursor" style={path} viewBox="0 0 16 20">
      <path
        d="M1 1v15l4-3.6 2.6 6 2.7-1.2-2.6-5.8H13z"
        fill="#0b1030"
        stroke="#fff"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A scan passes over the capture and the sensitive values get redacted. */
function SafeShotScene() {
  return (
    <>
      <div className="safeshot-capture">
        <Screenshot src="/projects/safeshot/before.png" />
      </div>
      <span className="safeshot-bar safeshot-bar--card" />
      <span className="safeshot-bar safeshot-bar--key" />
      <span className="safeshot-scan" />
    </>
  );
}

/** Free tables lift off one by one, uncovering the occupied ones below. */
function ComandanteScene() {
  return (
    <div className="scene-camera comandante-camera">
      <Screenshot src="/projects/comandante/mesas.webp" />
      <span
        className="comandante-free"
        style={{ ...region(453, 653, 147.5, 143), ...step(0) }}
      >
        <b>Mesa 1</b>✓ Libre
      </span>
      <span
        className="comandante-free"
        style={{ ...region(1090, 653, 147, 143), ...step(1) }}
      >
        <b>Mesa 3</b>✓ Libre
      </span>
      <span
        className="comandante-free comandante-free--cut"
        style={{ ...region(772, 938, 146, 62), ...step(2) }}
      />
      <span
        className="comandante-free comandante-free--cut"
        style={{ ...region(1090, 938, 147, 62), ...step(3) }}
      />
    </div>
  );
}

/** The connection drops, and products keep being added to the sale. */
function MiKioscoScene() {
  return (
    <div className="scene-camera mikiosco-camera">
      <Screenshot src="/projects/mikiosco/sin-conexion.webp" />
      <div className="mikiosco-online">
        <Screenshot src="/projects/mikiosco/cobro.webp" />
      </div>
      {[470, 532, 592].map((y, index) => (
        <span
          key={y}
          className="mikiosco-row"
          style={{ ...region(251, y, 804, index === 2 ? 64 : 60), ...step(index) }}
        />
      ))}
    </div>
  );
}

/** Someone opens the job list and finds what a position asks for. */
function RutaMineraScene() {
  return (
    <div className="scene-camera ruta-camera">
      <Screenshot src="/projects/ruta-minera/puestos.webp" />
      <span className="scene-ring ruta-ring" style={region(1014, 560, 390, 171)} />
      <div className="ruta-home">
        <Screenshot src="/projects/ruta-minera/inicio.webp" />
      </div>
      <Cursor from={[640, 610]} to={[272, 438]} />
    </div>
  );
}

/** A dress is added from the catalog and lands in the cart. */
function ChimentoScene() {
  const catalog = (
    <Screenshot src="/projects/chimento/catalog.png" align="object-left-top" />
  );
  return (
    <div className="scene-camera chimento-camera">
      {catalog}
      <div className="chimento-item">{catalog}</div>
      <span className="chimento-badge" style={region(1461, 14, 24, 24)}>
        1
      </span>
      <Cursor from={[1080, 640]} to={[1450, 786]} />
    </div>
  );
}

/** A student books over WhatsApp and the booking shows up in the panel. */
function PilatesScene() {
  return (
    <>
      <div className="scene-camera pilates-camera">
        <Screenshot
          src="/projects/pilates/tour-poster.jpg"
          align="object-left-top"
        />
        <span className="pilates-new" style={region(262, 649, 1338, 47)} />
        <span className="pilates-empty" style={region(262, 649, 1338, 47)} />
      </div>
      <div className="pilates-chat">
        <p className="pilates-chat-title">WhatsApp</p>
        <p className="pilates-message pilates-message--student" style={step(0)}>
          Hola, soy Dana. ¿Hay lugar el viernes a las 9?
        </p>
        <p className="pilates-message" style={step(1)}>
          ¡Listo! Viernes 9:00 con Renata ✓
        </p>
      </div>
    </>
  );
}

/** Each legal requirement is checked in turn, and the verdict comes out. */
function ArraigoScene() {
  return (
    <div className="scene-camera arraigo-camera">
      <Screenshot src="/projects/arraigo/verdict.webp" />
      {[431, 488, 562, 619, 691].map((y, index) => (
        <span
          key={y}
          className="arraigo-pending arraigo-pending--check"
          style={{ ...region(259, y - 13, 26, 26), ...step(index) }}
        />
      ))}
      <span
        className="arraigo-pending"
        style={{ ...region(294, 497, 500, 22), ...step(1) }}
      />
      <span
        className="arraigo-bar"
        style={{ ...region(296, 637, 1042, 10), ...step(3) }}
      />
      <span
        className="arraigo-bar"
        style={{ ...region(296, 709, 1128, 10), ...step(4) }}
      />
      <span
        className="arraigo-pending"
        style={{ ...region(254, 290, 170, 22), ...step(6) }}
      />
      <span
        className="arraigo-pending"
        style={{ ...region(708, 232, 112, 30), ...step(6) }}
      />
      <span
        className="scene-ring arraigo-ring"
        style={region(704, 228, 120, 38)}
      />
    </div>
  );
}

const SCENES: Record<string, () => React.JSX.Element> = {
  "ruta-minera": RutaMineraScene,
  chimento: ChimentoScene,
  pilates: PilatesScene,
  arraigo: ArraigoScene,
  safeshot: SafeShotScene,
  comandante: ComandanteScene,
  mikiosco: MiKioscoScene,
};

type CoverSceneProps = {
  project: Project;
  /** Show the finished state, without playing. */
  still?: boolean;
};

/**
 * Screenshot of a project. Some projects act out what they do, once when the
 * cover is in view and again on hover. The CSS animations start paused on their
 * first frame; without them every scene shows its finished state.
 */
export function CoverScene({ project, still = false }: CoverSceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const Scene = SCENES[project.id];

  useEffect(() => {
    const node = ref.current;
    if (!node || !Scene || still) return undefined;

    const play = () => {
      const animations = node.getAnimations({ subtree: true });
      if (animations.some((animation) => animation.playState === "running")) {
        return;
      }
      for (const animation of animations) {
        animation.currentTime = 0;
        animation.play();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        play();
      },
      { threshold: 0.75 },
    );
    observer.observe(node);

    const card = node.closest(".group");
    card?.addEventListener("pointerenter", play);
    return () => {
      observer.disconnect();
      card?.removeEventListener("pointerenter", play);
    };
  }, [Scene, still]);

  return (
    <div
      ref={ref}
      aria-hidden
      className={`scene relative aspect-[16/10] overflow-hidden ${still ? "scene--still" : ""}`}
    >
      {Scene ? (
        <Scene />
      ) : (
        <Image
          src={project.cover}
          alt=""
          fill
          sizes={PLAIN_SIZES}
          className="object-cover object-top"
        />
      )}
    </div>
  );
}
