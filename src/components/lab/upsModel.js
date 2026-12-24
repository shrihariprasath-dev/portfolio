// Illustrative online (double-conversion) UPS with solar charging.
// Losses are ignored and every rating here is made up for the demo.

export const MAX_LOAD_KW = 3;
const PANEL_KW = 2.4; // array output in full sun
const CHARGE_LIMIT_KW = 1.2;
const BATTERY_KWH = 4;
const HOURS_PER_TICK = 0.004; // time-lapse, so the battery visibly moves
const CUTOFF_SOC = 10; // protects the battery from deep discharge
const RESTART_SOC = 20;
const STEP_V = 1;
const MIN_V = 5;

const V_OC = 100;
const KNEE_V = 7;
const shape = (v) => v * (1 - Math.exp((v - V_OC) / KNEE_V));
export const PANEL_VOLTS = Array.from({ length: V_OC + 1 }, (_, v) => v);
export const PEAK_V = PANEL_VOLTS.reduce((best, v) => (shape(v) > shape(best) ? v : best), 0);

// Panel power at a given operating voltage; `sun` is 0 to 100 %.
export const panelPower = (volts, sun) =>
  Math.max(0, (PANEL_KW * (sun / 100) * shape(volts)) / shape(PEAK_V));

// Operating voltage above the peak at which the panel gives exactly `power`.
function voltsForPower(power, sun) {
  let low = PEAK_V;
  let high = V_OC;
  for (let i = 0; i < 20; i += 1) {
    const mid = (low + high) / 2;
    if (panelPower(mid, sun) > power) low = mid;
    else high = mid;
  }
  return high;
}

export const initialUps = { volts: 40, direction: 1, lastPower: 0, soc: 70, tripped: false };

export function stepUps(state, { sun, loadKw, mains }) {
  const tripped = mains ? false : state.tripped ? state.soc < RESTART_SOC : state.soc <= CUTOFF_SOC;
  const load = tripped ? 0 : loadKw;
  const charge = state.soc < 100 ? CHARGE_LIMIT_KW : 0;

  const usable = load + charge;
  const available = panelPower(state.volts, sun);
  const limiting = panelPower(PEAK_V, sun) > usable;
  let { volts, direction } = state;
  if (limiting) {
    // More sun than the load and battery can take: move up the falling side of the curve.
    const target = voltsForPower(usable, sun);
    volts += Math.max(-STEP_V, Math.min(STEP_V, target - volts));
  } else if (sun > 0) {
    // Perturb and observe: keep stepping while power rises, turn back when it falls.
    if (available < state.lastPower) direction = -direction;
    if (volts >= V_OC) direction = -1;
    if (volts <= MIN_V) direction = 1;
    volts += direction * STEP_V;
  }

  const solar = Math.min(available, usable);
  const grid = mains ? Math.max(0, usable - solar) : 0;
  const battery = solar + grid - load; // positive charges, negative discharges
  const soc = Math.min(100, Math.max(0, state.soc + ((battery * HOURS_PER_TICK) / BATTERY_KWH) * 100));

  return { volts, direction, lastPower: available, soc, tripped, limiting, flow: { solar, grid, battery, load } };
}
