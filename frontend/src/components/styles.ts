import { css } from "lit";

export const tokens = css`
  :host {
    color-scheme: dark;
    --cc-bg: #13171C; --cc-surface: #1B2027; --cc-surface-2: #252B34;
    --cc-line: #3A424D; --cc-video: #000000;
    --cc-text: #E8ECF1; --cc-text-2: #A9B2BE; --cc-text-3: #8A94A1;
    --cc-disabled: #5C6570; --cc-disabled-bg: #171B21;
    --cc-live: #34C77B; --cc-rec: #F0A03C;
    --cc-select: #7CC4FF; --cc-on-select: #0B1A26;
    --cc-avail: #3A7299; --cc-avail-bg: #1C2E3D; --cc-gap: #2A3038;
    --cc-motion: #B48CFF; --cc-person: #FF7A90; --cc-car: #5FD4D0;
    --cc-offline: #FF5A4F; --cc-pending: #A9B2BE;
    --cc-focus: #FFFFFF; --cc-demo: #FFD23F;
    --cc-font: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", sans-serif;
    --cc-fs-xs: 12px; --cc-fs-s: 14px; --cc-fs-m: 16px; --cc-fs-l: 20px; --cc-fs-time: 28px;
    --cc-radius-1: 2px; --cc-radius-2: 3px; --cc-radius-3: 4px;
    --cc-touch: 44px;
    --cc-focus-ring: 0 0 0 2px var(--cc-focus), 0 0 0 4px #000;
    --cc-safe-t: env(safe-area-inset-top, 0px); --cc-safe-r: env(safe-area-inset-right, 0px);
    --cc-safe-b: env(safe-area-inset-bottom, 0px); --cc-safe-l: env(safe-area-inset-left, 0px);
    font-family: var(--cc-font);
    font-size: var(--cc-fs-m);
    color: var(--cc-text);
  }
  * { box-sizing: border-box; }
  button {
    font: inherit; color: inherit; background: var(--cc-surface-2);
    border: 1px solid var(--cc-line); border-radius: var(--cc-radius-2);
    min-height: var(--cc-touch); min-width: var(--cc-touch); padding: 0 12px;
    cursor: pointer; touch-action: manipulation; -webkit-tap-highlight-color: transparent;
    font-size: var(--cc-fs-s);
  }
  button:disabled, button[aria-disabled="true"] { color: var(--cc-disabled); background: var(--cc-disabled-bg); border-color: var(--cc-surface-2); cursor: default; }
  button:focus-visible, input:focus-visible, select:focus-visible, [tabindex]:focus-visible { outline: none; box-shadow: var(--cc-focus-ring); }
  input, select {
    font: inherit; font-size: var(--cc-fs-m); color: var(--cc-text);
    background: var(--cc-bg); border: 1px solid var(--cc-line); border-radius: var(--cc-radius-2);
    min-height: var(--cc-touch); padding: 0 10px;
  }
  .num { font-variant-numeric: tabular-nums; }
  @media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
`;
