// ─── DISC & CONTENT ───────────────────────────────────────────────────────────

export type DiscSide = "A" | "B" | "C" | "D";

export interface Track {
  number: string;
  title: string;
  duration?: string;
}

export interface ComicPanel {
  type: "caption" | "speech" | "thought" | "sfx" | "image";
  content: string;
  position?:
    | "top-left"
    | "top-right"
    | "bottom-left"
    | "bottom-right"
    | "center";
  emphasis?: boolean;
}

export interface DiscColors {
  base: string; // disc body
  cover: string; // album cover background
  label: string; // center label fill
  labelRim: string; // label border
  labelInner: string; // inner ring accent
  accent: string; // crackle / highlight color
  cmykC: string; // cyan ghost plate
  cmykM: string; // magenta ghost plate
  groove1: string; // groove color A
  groove2: string; // groove color B
  speedLine: string; // radial lines
  titleColor: string; // main text
  subColor: string; // subtitle text
  badgeBg: string; // SIDE X badge background
  badgeText: string; // SIDE X badge text
}

export interface DiscSoundRefs {
  ambient: string; // path to looping lo-fi track
  needleDrop: string; // one-shot scratch sfx
  spinUp: string; // pitch-rising noise on spin start
}

export interface Disc {
  side: DiscSide;
  title: string;
  subtitle: string;
  rpm: "33⅓" | "45" | "78";
  tracks: Track[];
  colors: DiscColors;
  panels: ComicPanel[];
  detail: string;
  soundRefs: DiscSoundRefs;
  artPath: string; // /art/cover-a.png etc
  halftoneAngle: number; // degrees, different per disc for moiré
}

// ─── PHYSICS ──────────────────────────────────────────────────────────────────

export interface Vec2 {
  x: number;
  y: number;
}

export interface SpringState {
  position: number;
  velocity: number;
  target: number;
}

export interface PhysicsState {
  position: Vec2;
  velocity: Vec2;
  acceleration: Vec2;
}

export interface SpringConfig {
  stiffness: number; // how hard it pulls toward target
  damping: number; // how quickly oscillation dies
  mass: number; // affects overshoot feel
}

export interface DragState {
  isDragging: boolean;
  discSide: DiscSide | null;
  origin: Vec2;
  current: Vec2;
  velocity: Vec2; // for momentum on release
  overPlayer: boolean;
}

// ─── CRACKLE ──────────────────────────────────────────────────────────────────

export interface CrackleNode {
  id: number;
  x: number;
  y: number;
  vx: number; // velocity x
  vy: number; // velocity y
  radius: number;
  opacity: number;
  decay: number; // opacity loss per tick
  color: string;
  isEllipse: boolean;
  ellipseRatio: number;
  rotation: number;
}

export interface CrackleZone {
  offsetX: number;
  offsetY: number;
  radius: number;
  count: number;
  colors: string[];
}

export interface CrackleConfig {
  fps: number; // target framerate — 8 for Spider-Verse feel
  zones: CrackleZone[];
  minRadius: number;
  maxRadius: number;
  minOpacity: number;
  maxOpacity: number;
  velocityScale: number;
}

// ─── TONEARM ──────────────────────────────────────────────────────────────────

export type ArmState = "rest" | "swinging-in" | "playing" | "swinging-out";

export interface ArmPhysicsState {
  angle: SpringState;
  state: ArmState;
  restAngle: number;
  playAngle: number;
}

// ─── PLAYER ───────────────────────────────────────────────────────────────────

export type PlayerState = "idle" | "spinning-up" | "playing" | "spinning-down";

export interface SpinState {
  angle: number; // current rotation in degrees
  rpm: number; // current RPM (animates toward targetRpm)
  targetRpm: number;
  wobblePhase: number; // for subtle axis wobble
}

// ─── SOUND ────────────────────────────────────────────────────────────────────

export type SoundState = "disabled" | "enabled";

export interface AudioState {
  soundState: SoundState;
  masterVolume: number; // 0–1
  ambientVolume: number;
  sfxVolume: number;
  currentTrack: DiscSide | null;
}

// ─── UI / APP STATE ───────────────────────────────────────────────────────────

export type ActiveSection = DiscSide | null;

export interface AppState {
  activeDisc: ActiveSection;
  playerState: PlayerState;
  armState: ArmState;
  dragState: DragState;
  audioState: AudioState;
  isLoading: boolean;
  rackFanned: boolean;
}
