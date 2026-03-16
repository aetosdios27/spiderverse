import type { SpringState, SpringConfig, Vec2, PhysicsState } from "@/types";

// ─── CONSTANTS ────────────────────────────────────────────────────────────────

export const ARM_SPRING: SpringConfig = {
  stiffness: 0.08,
  damping: 0.72,
  mass: 1.0,
};

export const ARM_SNAP_SPRING: SpringConfig = {
  stiffness: 0.14,
  damping: 0.8,
  mass: 1.0,
};

export const DISC_DRAG_FRICTION = 0.88; // velocity multiplier per frame on release
export const DISC_SNAP_RADIUS = 48; // px — how close to center before snapping
export const SPIN_ACCELERATION = 0.006; // RPM increase per ms during spin-up
export const WOBBLE_AMPLITUDE = 0.4; // degrees — subtle axis wobble on spin
export const WOBBLE_FREQUENCY = 0.3; // cycles per revolution

// ─── SPRING ───────────────────────────────────────────────────────────────────

/**
 * Single step of a damped spring simulation.
 * Call every frame with the elapsed delta time in milliseconds.
 *
 * Returns a new SpringState — never mutates the input.
 */
export function stepSpring(
  state: SpringState,
  config: SpringConfig,
  dt: number
): SpringState {
  const displacement = state.position - state.target;
  const springForce = -config.stiffness * displacement;
  const dampingForce = -config.damping * state.velocity;
  const acceleration = (springForce + dampingForce) / config.mass;

  const velocity = state.velocity + acceleration * (dt / 16.67); // normalise to 60fps
  const position = state.position + velocity * (dt / 16.67);

  return { position, velocity, target: state.target };
}

/**
 * Returns true when the spring has essentially settled —
 * useful for triggering state transitions after animation.
 */
export function isSpringSettled(state: SpringState, threshold = 0.05): boolean {
  return (
    Math.abs(state.position - state.target) < threshold &&
    Math.abs(state.velocity) < threshold
  );
}

/**
 * Convenience: create an initial spring state aimed at a target.
 */
export function makeSpring(initial: number, target: number): SpringState {
  return { position: initial, velocity: 0, target };
}

// ─── DISC SPIN ────────────────────────────────────────────────────────────────

/**
 * Convert RPM string to numeric RPM value.
 */
export function rpmToNumber(rpm: "33⅓" | "45" | "78"): number {
  if (rpm === "33⅓") return 33.333;
  if (rpm === "45") return 45;
  return 78;
}

/**
 * Degrees to advance per millisecond at a given RPM.
 * RPM × 360° / 60 seconds / 1000 ms
 */
export function degreesPerMs(rpm: number): number {
  return (rpm * 360) / 60 / 1000;
}

/**
 * Smooth RPM interpolation — approaches target RPM with acceleration.
 * Returns next RPM value.
 */
export function stepRpm(
  currentRpm: number,
  targetRpm: number,
  dt: number
): number {
  if (Math.abs(currentRpm - targetRpm) < 0.1) return targetRpm;
  const delta = (targetRpm - currentRpm) * SPIN_ACCELERATION * dt;
  return currentRpm + delta;
}

/**
 * Subtle wobble applied to disc position — mimics physical imperfection.
 * Returns an x/y offset in pixels.
 */
export function discWobble(angle: number): Vec2 {
  const rad = (angle * WOBBLE_FREQUENCY * Math.PI) / 180;
  return {
    x: Math.sin(rad) * WOBBLE_AMPLITUDE,
    y: Math.cos(rad * 0.7) * (WOBBLE_AMPLITUDE * 0.6),
  };
}

// ─── DRAG PHYSICS ─────────────────────────────────────────────────────────────

/**
 * Apply friction to a velocity vector.
 * Returns a new velocity vector.
 */
export function applyFriction(velocity: Vec2, friction: number): Vec2 {
  return {
    x: velocity.x * friction,
    y: velocity.y * friction,
  };
}

/**
 * Compute velocity from two positions and a time delta.
 * Used to get throw velocity on pointer release.
 */
export function computeVelocity(prev: Vec2, curr: Vec2, dt: number): Vec2 {
  if (dt === 0) return { x: 0, y: 0 };
  return {
    x: (curr.x - prev.x) / dt,
    y: (curr.y - prev.y) / dt,
  };
}

/**
 * Check whether a point is within the platter drop zone.
 * cx/cy = platter center, r = drop radius, px/py = pointer position.
 */
export function isOverPlatter(
  px: number,
  py: number,
  cx: number,
  cy: number,
  r: number
): boolean {
  const dx = px - cx;
  const dy = py - cy;
  return dx * dx + dy * dy <= r * r;
}

/**
 * Snap a position toward a target if within snap radius.
 * Returns the snapped position and whether a snap occurred.
 */
export function snapToCenter(
  pos: Vec2,
  center: Vec2,
  snapRadius: number
): { position: Vec2; snapped: boolean } {
  const dx = pos.x - center.x;
  const dy = pos.y - center.y;
  const dist = Math.sqrt(dx * dx + dy * dy);

  if (dist <= snapRadius) {
    return { position: center, snapped: true };
  }
  return { position: pos, snapped: false };
}

// ─── CRACKLE PHYSICS ──────────────────────────────────────────────────────────

/**
 * Random value between min and max.
 */
export function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

/**
 * Random integer between min and max inclusive.
 */
export function randInt(min: number, max: number): number {
  return Math.floor(rand(min, max + 1));
}

/**
 * Generate a random point within a circle of given radius.
 * Returns offset from center.
 */
export function randomInCircle(radius: number): Vec2 {
  const angle = rand(0, Math.PI * 2);
  const dist = rand(0, radius);
  return {
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist,
  };
}

/**
 * Generate a directional velocity for a crackle node —
 * radiates outward from a source point.
 */
export function crackleVelocity(
  nodeX: number,
  nodeY: number,
  sourceX: number,
  sourceY: number,
  speed: number
): Vec2 {
  const dx = nodeX - sourceX;
  const dy = nodeY - sourceY;
  const dist = Math.sqrt(dx * dx + dy * dy) || 1;
  return {
    x: (dx / dist) * speed * rand(0.4, 1.4),
    y: (dy / dist) * speed * rand(0.4, 1.4),
  };
}

// ─── GENERAL UTILS ────────────────────────────────────────────────────────────

/**
 * Clamp a value between min and max.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Linear interpolation.
 */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Map a value from one range to another.
 */
export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  return outMin + ((value - inMin) / (inMax - inMin)) * (outMax - outMin);
}

/**
 * Euclidean distance between two points.
 */
export function distance(a: Vec2, b: Vec2): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.sqrt(dx * dx + dy * dy);
}

/**
 * Normalise a Vec2 to unit length.
 */
export function normalize(v: Vec2): Vec2 {
  const mag = Math.sqrt(v.x * v.x + v.y * v.y) || 1;
  return { x: v.x / mag, y: v.y / mag };
}
