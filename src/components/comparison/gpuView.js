// Static comparison UI, scoped to its own shadow root.
export const view = `
<style>
:host {
  --red: #e60012;
  --ink: #151923;
  --sub: #556070;
  --line: #e0e4eb;
  --paper: #f4f6f9;
  --soft: #edf0f5;
  --max: 1140px;
}
* {
  box-sizing: border-box;
}

:host {
  background: var(--paper);
  color: var(--ink);
  font:
    1rem/1.45 GXCompareBody,
    Arial,
    sans-serif;
  margin: 0;
  -webkit-font-smoothing: antialiased;
}
h1,
h2,
h3,
p {
  margin: 0;
}
button,
input,
a,
select {
  font: inherit;
  color: inherit;
}
button,
select,
summary {
  cursor: pointer;
}
button,
a {
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
  transition:
    color 0.18s,
    background-color 0.18s,
    border-color 0.18s,
    box-shadow 0.18s,
    transform 0.18s;
}
button {
  padding: 0;
  background: transparent;
  border: 0;
}
button:disabled {
  cursor: default;
  opacity: 0.53;
}
button:focus-visible,
a:focus-visible,
summary:focus-visible,
input:focus-visible,
select:focus-visible {
  outline: 3px solid #2383db;
  outline-offset: 3px;
}
a {
  text-underline-offset: 3px;
}
svg {
  width: 18px;
  height: 18px;
  flex: none;
  stroke: currentColor;
  fill: none;
  stroke-width: 1.85;
  stroke-linecap: round;
  stroke-linejoin: round;
  vertical-align: middle;
  pointer-events: none;
}
.sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.gxLinks a svg:first-child {
  margin: 0;
  width: 19px;
  height: 19px;
  opacity: 1;
}
.gxDialog {
  border: 0;
  border-radius: 15px;
  padding: 0;
  max-width: none;
}
.gxDialog input {
  background: white;
}
main {
  width: min(var(--max), 92%);
  margin: auto;
  padding: 0 0 35px;
}
.intro {
  display: grid;
  grid-template-columns: 1fr auto;
  column-gap: 20px;
  row-gap: 7px;
  align-items: center;
  padding: 30px 0 22px;
}
h1,
.gpu h2,
.vs,
.dialogHead h2 {
  font:
    700 3.125rem/1.04 GXCompareTitle,
    Impact,
    sans-serif;
  letter-spacing: -0.028em;
}
h1 span {
  color: var(--red);
}
.intro p {
  color: var(--sub);
  font-size: 1rem;
  grid-area: 2/1;
}
.tools,
.btn,
.cardtools,
.brand,
.cardlink,
.summary,
.icon,
.presets,
#pairs,
.bench-top,
.verdict,
.cap,
#modes,
.spec-top,
.switch,
.fieldname,
.colgpu,
.tip,
.toolrow,
footer,
.dialogHead,
.filters,
.custom-row,
.formActions,
.lookup,
.list-head,
.hit,
.tags,
.custom-row button {
  display: flex;
  align-items: center;
}
.tools {
  gap: 14px;
  grid-area: 1/2/3/3;
}
.btn {
  justify-content: center;
  gap: 8px;
  font-size: 0.9375rem;
  font-weight: 700;
  min-height: 46px;
  padding: 10px 20px;
  line-height: 1.2;
  border-radius: 9px;
  white-space: nowrap;
}
.red {
  color: white;
  background: var(--red);
  box-shadow: 0 5px 16px -9px #e0001950;
}
.red:enabled:hover {
  background: #c50010;
  box-shadow: 0 5px 18px -6px #d500173d;
}
.red svg {
  width: 21px;
  height: 21px;
  stroke-width: 2.25;
}
.reset {
  color: #cd081b;
  padding-inline: 8px;
}
.reset:hover {
  color: #a40111;
  background: #ffe9ec;
}
.white {
  background: #fff;
  border: 1px solid #d2d9e2;
}
.white:hover {
  background: #f6f8fb;
}
.cards {
  display: grid;
  position: relative;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.gpu {
  isolation: isolate;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  min-width: 0;
  padding: 25px 26px 24px;
  min-height: 226px;
  color: white;
  border-radius: 17px;
  background:
    radial-gradient(
      ellipse at 101% 106%,
      color-mix(in srgb, var(--tone) 56%, transparent) 0%,
      transparent 63%
    ),
    radial-gradient(
      ellipse at 75% 47%,
      color-mix(in srgb, var(--tone) 16%, transparent),
      transparent 55%
    ),
    linear-gradient(128deg, #12141a, #191d25 55%, #10131b);
  box-shadow: inset 0 0 0 1px #1117;
}
.gpu:before,
.gpu:after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}
.gpu:before {
  background: repeating-linear-gradient(
    122deg,
    transparent 0 10px,
    #ffffff20 10.5px 11px,
    transparent 11px 12px
  );
  mask-image: linear-gradient(90deg, transparent 28%, #0009 66%, #000);
  opacity: 0.78;
}
.gpu:after {
  inset: -25% 2% -25% auto;
  width: 37%;
  transform: skewX(-31deg);
  border: 1px solid #ffffff14;
  box-shadow:
    21px 0 0 0 #ffffff09,
    28px 0 0 0 #0001;
  background: linear-gradient(#ffffff03, #fff1);
}
.gpu .identity {
  position: relative;
  width: 52%;
  z-index: 1;
}
.brand {
  font-size: 0.8125rem;
  letter-spacing: 0.1em;
  font-weight: 700;
  gap: 7px;
  text-transform: uppercase;
}
.brandIcon {
  display: inline-grid;
  place-items: center;
  color: var(--tone);
  flex: none;
}
.brandIcon svg {
  fill: currentColor;
  stroke: none;
  width: 24px;
  height: 24px;
}
.brandIcon svg.lucide {
  stroke: currentColor;
  fill: none;
}
.brand .architecture {
  padding-left: 10px;
  margin-left: 3px;
  border-left: 1px solid #ffffff47;
  letter-spacing: 0;
  font-size: 0.8125rem;
  font-weight: 400;
  color: #d9dde6;
  text-transform: none;
  line-height: 1.25;
  overflow-wrap: anywhere;
}
.gpu h2 {
  font-size: clamp(2rem, 4.1vw, 3.25rem);
  margin: 9px 0 10px;
  overflow-wrap: anywhere;
  line-height: 1;
  letter-spacing: -0.018em;
  text-wrap: balance;
}
.gpu h2.long {
  font-size: clamp(1.75rem, 3.2vw, 2.5rem);
}
.gpu h2.tiny {
  font-size: 1.875rem;
}
.summary {
  color: #e0e3ea;
  gap: 9px;
  flex-wrap: wrap;
  font-size: 0.9375rem;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.sep {
  color: #ffffff80;
}
.cardtools {
  gap: 15px;
  margin-top: 18px;
  z-index: 2;
}
.change {
  background: white;
  color: #181a23;
  padding: 9px 13px;
  gap: 7px;
  min-height: 38px;
  border-radius: 8px;
  font-size: 0.875rem;
}
.change svg {
  width: 15px;
  height: 15px;
  stroke-width: 2.1;
}
.change:hover {
  background: #e7eaef;
}
.cardlink {
  gap: 6px;
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;
  color: white;
  line-height: 1.25;
}
.cardlink svg {
  width: 16px;
  height: 16px;
}
.cardlink:hover span {
  text-decoration: underline;
}
.gfx {
  width: 50%;
  position: absolute;
  right: 2.2%;
  top: 4%;
  bottom: 5%;
  display: grid;
  place-items: center;
  pointer-events: none;
}
.photo {
  max-height: 100%;
  max-width: 100%;
  width: 100%;
  height: 100%;
  object-fit: contain;
  position: absolute;
  filter: drop-shadow(3px 16px 12px #0008);
  transform: rotate(-9deg);
  transition: transform 0.35s cubic-bezier(0.2, 0.75, 0.3, 1);
}
.gpu:hover .photo {
  transform: rotate(-7deg) translateY(-2px) scale(1.035);
}
.vs {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 48px;
  height: 48px;
  background: white;
  border-radius: 50%;
  font-size: 1.375rem;
  font-style: italic;
  display: grid;
  place-items: center;
  border: 3px solid var(--paper);
  box-shadow: 0 5px 16px #0002;
  z-index: 3;
  padding-right: 2px;
}
.remove,
.close {
  display: grid;
  place-items: center;
  border-radius: 9px;
  width: 34px;
  height: 34px;
}
.remove {
  position: absolute;
  right: 12px;
  top: 12px;
  color: white;
  background: #ffffff17;
  z-index: 3;
}
.remove:hover {
  background: #ffffff42;
}
.chip {
  width: 55%;
  aspect-ratio: 1;
  filter: drop-shadow(6px 12px 11px #0007);
  background: linear-gradient(120deg, #263034, #10181b);
  border-radius: 6%;
  box-shadow:
    inset 0 0 0 1px #fff4,
    0 3px 0 #060a10;
  transform: rotate(-15deg) skewX(4deg) scaleY(0.94);
  padding: 4%;
}
.contacts {
  display: grid;
  place-items: center;
  background: radial-gradient(circle, #cab77e 21%, transparent 25%) 0 0/6% 6%;
  width: 100%;
  height: 100%;
}
.wafer {
  display: grid;
  place-items: center;
  width: 80%;
  height: 80%;
  background: linear-gradient(140deg, #edf1f6, #868e97 30%, #485160 50%, #bdc5cc 65%, #494f58);
  box-shadow:
    0 3px 0 #0008,
    inset 0 0 0 4px #232b3390;
  padding: 6%;
}
.die {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 0.125rem;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #232936 20%, #171c27 57%, #222933);
  box-shadow: inset 0 0 0 2px #10151c;
  font:
    700 0.875rem GXCompareTitle,
    sans-serif;
  letter-spacing: 0.06em;
  color: #d7d8dd;
  container-type: inline-size;
}
.die .brandIcon svg {
  width: 48cqw;
  height: 48cqw;
}
.die > span:last-child {
  font-size: 14cqw;
  max-width: 90%;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.presets {
  gap: 15px;
  margin: 18px 0 22px;
  color: var(--sub);
  font-size: 0.875rem;
}
.presets b {
  white-space: nowrap;
}
#pairs {
  gap: 8px;
  padding: 3px 0;
  flex-wrap: wrap;
}
#pairs button {
  background: white;
  border: 1px solid #d9dee7;
  line-height: 1.15;
  font-size: 0.875rem;
  border-radius: 30px;
  padding: 9px 14px;
  color: #34404f;
  white-space: nowrap;
}
#pairs button:hover {
  border-color: #8f98a9;
}
#pairs button[aria-pressed="true"] {
  color: #ca0012;
  border-color: #ffb9c0;
  background: #ffedf0;
}
.box {
  background: #fff;
  border: 1px solid #dfe4eb;
  border-radius: 16px;
  box-shadow: 0 2px 2px #1d283504;
  overflow: hidden;
}
.bench {
  padding: 21px 25px 17px;
  margin-bottom: 18px;
}
.bench-top,
.spec-top,
.toolrow,
footer,
.dialogHead,
.custom-row,
.list-head {
  justify-content: space-between;
}
.bench-top {
  gap: 15px;
}
.verdict {
  gap: 14px;
  flex: 1;
  min-width: 0;
}
.result {
  min-width: 0;
}
.cap {
  font-size: 0.75rem;
  line-height: 1.25;
  text-transform: uppercase;
  color: #596374;
  font-weight: 700;
  letter-spacing: 0.105em;
  gap: 5px;
}
#medal {
  border-radius: 50%;
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  color: #047d54;
  background: #e2f7ed;
  flex: none;
}
#medal.neutral {
  color: #506479;
  background: var(--soft);
}
#medal svg {
  height: 24px;
  width: 24px;
}
.icon {
  color: #687388;
  width: 23px;
  height: 20px;
  justify-content: center;
  border-radius: 5px;
}
.icon:hover {
  color: var(--ink);
  background: var(--soft);
}
.icon svg {
  width: 15px;
  height: 15px;
}
#winner {
  font-size: 1.25rem;
  margin-top: 3px;
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.32;
  overflow-wrap: anywhere;
  text-wrap: pretty;
}
#winner b {
  color: #06774d;
}
.gaps {
  display: block;
  font-size: 0.9rem;
  margin-top: 5px;
  letter-spacing: 0;
  color: var(--sub);
  font-weight: 400;
}
#modes {
  background: #edf0f5;
  border-radius: 10px;
  padding: 4px;
  gap: 2px;
  flex-shrink: 0;
}
#modes button {
  font-size: 0.875rem;
  line-height: 1.3;
  padding: 10px 15px;
  color: #434e5f;
  border-radius: 7px;
  font-weight: bold;
}
#modes button:hover {
  background: #e2e6ec;
}
#modes button[aria-pressed="true"] {
  background: var(--ink);
  color: white;
  box-shadow: 0 2px 5px #1519251a;
}
#barChart:not(:empty) {
  margin: 20px 0 12px;
  display: grid;
  gap: 10px;
}
.chartrow {
  display: grid;
  grid-template-columns: clamp(154px, 19%, 220px) 1fr auto;
  align-items: center;
  gap: 12px;
}
.chartname {
  display: flex;
  align-items: center;
  gap: 9px;
  overflow-wrap: anywhere;
  font-size: 0.9375rem;
  font-weight: bold;
  letter-spacing: -0.01em;
}
.dot {
  width: 9px;
  height: 9px;
  flex: none;
  background: var(--tone);
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px #00000008;
}
.track,
.meter {
  overflow: hidden;
  border-radius: 5px;
  background: #edf0f5;
  height: 10px;
}
.track > span,
.meter > span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, color-mix(in srgb, var(--tone) 83%, #000), var(--tone));
}
.score,
.unknown {
  text-align: right;
  min-width: 118px;
  line-height: 1.2;
}
.score {
  font-size: 1.125rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.score small,
.unknown {
  color: var(--sub);
  font-size: 0.8125rem;
}
.caption {
  color: #5a6574;
  line-height: 1.4;
  font-size: 0.8125rem;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px 18px;
  margin-top: 12px;
}
.caption a:hover,
.reference a:hover,
.explain a:hover {
  color: #c00815;
}
.message {
  overflow-wrap: anywhere;
}
.try {
  font-weight: bold;
  color: #bf0011;
}
.spec-top {
  padding: 18px 25px;
}
.spec-top h2 {
  font-size: 1.4375rem;
  letter-spacing: -0.03em;
}
.switch {
  gap: 10px;
  font-size: 0.9375rem;
  cursor: pointer;
}
.switch input {
  appearance: none;
  background: #bcc4ce;
  border-radius: 20px;
  width: 39px;
  height: 23px;
  position: relative;
  cursor: pointer;
  transition: background 0.2s;
  margin: 0;
}
.switch input:before {
  content: "";
  position: absolute;
  inset: 3px auto 3px 3px;
  border-radius: 50%;
  background: white;
  width: 17px;
  transition: transform 0.2s;
  box-shadow: 0 1px 4px #0001;
}
.switch input:checked {
  background: var(--red);
}
.switch input:checked:before {
  transform: translateX(16px);
}
#spec {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  text-align: left;
  overflow-wrap: anywhere;
}
th,
td {
  padding: 13px 25px;
  border-top: 1px solid var(--line);
  line-height: 1.35;
}
th {
  font-weight: 400;
  color: #505c6c;
}
thead th {
  background: #f0f2f6;
}
thead th:first-child {
  width: 26%;
}
td {
  font-weight: bold;
}
.fieldname,
.colgpu {
  gap: 9px;
}
.colgpu {
  color: var(--ink);
  font-weight: 700;
}
.fieldname svg {
  color: #758296;
  width: 17px;
  height: 17px;
}
.group th {
  background: #f7f8fa;
  color: var(--sub);
  text-transform: uppercase;
  font-size: 0.75rem;
  font-weight: bold;
  letter-spacing: 0.105em;
  padding-block: 10px;
}
tr:not(.group):hover td,
tr:not(.group):hover th[scope="row"] {
  background: #fafbfc;
}
.meter {
  height: 5px;
  width: min(91%, 246px);
  margin-top: 8px;
}
.blank {
  color: #8e99a5;
}
.mobname {
  display: none;
}
.reference {
  font-size: 0.875rem;
}
.tip {
  gap: 14px;
  align-items: flex-start;
  padding: 18px 23px 19px;
  margin: 20px 0;
  border-radius: 0 12px 12px 0;
  background: white;
  border-left: 4px solid var(--red);
}
.tip svg {
  width: 23px;
  height: 23px;
  color: var(--red);
}
.tip h3 {
  font-size: 1.0625rem;
  margin-bottom: 4px;
}
.tip p {
  color: #455365;
}
.toolrow,
footer {
  font-size: 0.875rem;
  color: var(--sub);
  gap: 20px;
}
.toolrow .btn {
  font-size: 0.875rem;
  padding: 9px 15px;
  min-height: 41px;
  color: #283241;
}
footer {
  margin-top: 24px;
  padding: 19px 0;
  border-top: 1px solid #dce1e9;
  align-items: flex-start;
}
summary {
  font-weight: 700;
}
summary:hover {
  color: #ba0216;
}
.signoff {
  font-weight: bold;
  flex-shrink: 0;
}
.explain p {
  margin: 15px 0;
  font-size: 1rem;
  line-height: 1.55;
  color: #424f60;
}
.explain strong {
  color: var(--ink);
}
.licenses pre {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font-size: 0.8125rem;
  max-height: 300px;
  overflow: auto;
  padding: 10px;
}
dialog {
  color: var(--ink);
  border: 0;
  padding: 0;
}
dialog::backdrop {
  background: #0d1321a1;
  backdrop-filter: blur(5px);
}
.modal {
  border-radius: 20px;
  box-shadow: 0 26px 80px -25px #03081070;
  width: min(595px, 94%);
  max-height: min(80dvh, 775px);
  max-width: none;
  background: white;
  margin: auto;
  padding: 22px 24px;
  overscroll-behavior: contain;
}
#picker[open] {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding-bottom: 0;
}
.dialogHead h2 {
  font-size: 2rem;
  line-height: 1.14;
  overflow-wrap: anywhere;
}
.dialogHead {
  margin-bottom: 18px;
  gap: 12px;
}
.close {
  flex: none;
  background: var(--soft);
}
.close:hover {
  background: #d8dde4;
}
.lookup {
  gap: 11px;
  border: 1px solid #dae0e8;
  min-height: 48px;
  padding-inline: 14px;
  border-radius: 10px;
}
.lookup:focus-within,
.fields input:focus-visible {
  border-color: #ee4855;
  box-shadow: 0 0 0 3px #ffecef;
  outline: 0;
}
.lookup svg {
  color: var(--red);
}
.lookup input {
  width: 100%;
  min-width: 0;
  outline: none;
  border: none;
  padding: 0;
}
.filters {
  gap: 10px;
  margin: 13px 0;
}
.filters label {
  position: relative;
  flex: 1;
  min-width: 0;
}
.filters select {
  appearance: none;
  background: #f5f7f9;
  border: 1px solid #dce2eb;
  width: 100%;
  padding: 10px 36px 10px 12px;
  border-radius: 8px;
  text-overflow: ellipsis;
  font-size: 0.9375rem;
}
.filters svg {
  position: absolute;
  right: 11px;
  top: calc(50% - 9px);
}
.list-head {
  font-size: 0.875rem;
  color: var(--sub);
  padding: 2px 0 10px;
}
.list-head button,
.custom-row button {
  font-weight: bold;
  color: #c50817;
  font-size: 0.875rem;
  gap: 6px;
}
.list-head button:disabled {
  color: var(--sub);
}
#hits {
  border-top: 1px solid var(--line);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 0 6px 0 0;
  scrollbar-width: thin;
  scroll-padding: 4px;
}
.hit {
  gap: 13px;
  padding: 13px 6px;
  text-align: left;
  width: 100%;
  border-bottom: 1px solid #e6eaf0;
  line-height: 1.3;
}
.hitlogo {
  display: grid;
  place-items: center;
  flex: none;
  width: 42px;
  height: 42px;
  border-radius: 9px;
  background: var(--ink);
}
.hittext {
  flex: 1;
  overflow-wrap: anywhere;
}
.hittext strong {
  display: block;
  font-size: 1rem;
}
.hittext small,
.hint,
.empty {
  display: block;
  color: #536274;
  font-size: 0.875rem;
  margin-top: 4px;
}
.hit:hover:enabled,
.hit.active {
  background: #fff1f3;
}
.hit:focus-visible {
  outline-offset: -3px;
}
.tags {
  gap: 6px;
  font-weight: bold;
}
.fpstag,
.gxtag {
  font-size: 0.75rem;
  padding: 4px 7px;
  border-radius: 6px;
}
.fpstag {
  color: #096b48;
  background: #def6eb;
}
.gxtag {
  color: #c50817;
  background: #ffedf0;
}
.custom-row {
  font-size: 0.875rem;
  background: white;
  border-top: 1px solid var(--line);
  padding: 17px 0;
  gap: 8px;
}
.custom-row button:hover,
.list-head button:enabled:hover {
  text-decoration: underline;
}
.empty {
  text-align: center;
  padding: 34px 0;
}
.empty strong {
  color: var(--ink);
  font-size: 1rem;
}
.empty p {
  margin-top: 7px;
}
#more {
  margin: 16px auto;
}
.fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 13px 15px;
  margin: 16px 0;
}
.fields label {
  font-size: 0.875rem;
  font-weight: 700;
}
.fields .full {
  grid-column: 1/-1;
}
.fields input {
  width: 100%;
  font-size: 1rem;
  font-weight: 400;
  padding: 10px 11px;
  border: 1px solid #d9dfe7;
  border-radius: 8px;
  margin-top: 5px;
}
#error {
  color: #c91120;
  font-size: 0.875rem;
}
.formActions {
  justify-content: flex-end;
  gap: 12px;
  margin-top: 16px;
}
#custom .hint {
  font-size: 1rem;
}
#method {
  width: min(650px, 94%);
}
#method p:last-child {
  margin-bottom: 2px;
}
.cards:is([data-n="3"], [data-n="4"]) {
  gap: 13px;
}
.cards[data-n="3"] {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.cards[data-n="4"] {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}
.cards:not([data-n="2"]) .gpu {
  padding: 14px 16px 18px;
  justify-content: flex-start;
  align-items: center;
  text-align: center;
}
.cards:not([data-n="2"]) .gfx {
  height: 123px;
  width: 73%;
  position: relative;
  inset: auto;
  margin: 5px auto 12px;
}
.cards:not([data-n="2"]) .chip {
  width: min(52%, 115px);
  padding: 6px;
}
.cards:not([data-n="2"]) .identity {
  width: 100%;
  margin-bottom: 15px;
}
.cards:not([data-n="2"]) .summary,
.cards:not([data-n="2"]) .brand,
.cards:not([data-n="2"]) .cardtools {
  justify-content: center;
}
.cards:not([data-n="2"]) .cardtools {
  margin-top: auto;
  gap: 12px;
  flex-wrap: wrap;
}
.cards:not([data-n="2"]) .gpu h2 {
  font-size: 2.05rem;
  margin-block: 4px 9px;
}
.cards:not([data-n="2"]) .gpu h2.tiny {
  font-size: 1.7rem;
}
.cards[data-n="4"] .architecture,
.cards[data-n="4"] .cardlink svg {
  display: none;
}
.cards[data-n="4"] .cardlink {
  font-size: 0.8125rem;
}
.cards[data-n="4"] .change {
  padding: 8px 9px;
  min-height: 35px;
}
#spec.multi th,
#spec.multi td {
  padding-inline: 17px;
}
#spec.multi thead th:first-child {
  width: 21%;
}
@media (max-width: 1150px) {
  main {
    width: 94%;
  }
  .gpu {
    min-height: 210px;
    padding: 21px 22px;
  }
  .gfx {
    width: 48%;
  }
  .btn.change {
    padding-inline: 10px;
  }
  .cardtools {
    gap: 11px;
  }
  .cardlink {
    font-size: 0.8125rem;
  }
  #pairs button {
    font-size: 0.8125rem;
    padding: 9px 11px;
  }
  .presets {
    gap: 12px;
  }
  .cards[data-n="4"] .cardtools {
    gap: 8px;
  }
  .cards:not([data-n="2"]) .gpu {
    padding-inline: 12px;
  }
  .gpu h2 {
    font-size: clamp(1.875rem, 4.15vw, 2.875rem);
  }
  #modes button {
    padding-inline: 12px;
  }
}
@media (max-width: 990px) {
  .intro {
    padding: 24px 0 19px;
  }
  h1 {
    font-size: 2.7rem;
  }
  .cards {
    gap: 12px;
  }
  .gpu {
    padding: 17px;
    min-height: 191px;
  }
  .gfx {
    width: 47%;
    right: 1%;
  }
  .brand {
    font-size: 0.75rem;
    gap: 5px;
  }
  .brand .architecture {
    font-size: 0.75rem;
    padding-left: 7px;
  }
  .summary {
    font-size: 0.875rem;
    gap: 6px;
  }
  .cardlink svg {
    display: none;
  }
  .cardtools {
    gap: 12px;
    margin-top: 15px;
  }
  .change.btn {
    min-height: 35px;
    padding: 7px 9px;
    font-size: 0.8125rem;
  }
  .gpu h2.long {
    font-size: 1.7rem;
  }
  .gpu h2.tiny {
    font-size: 1.5rem;
  }
  .vs {
    width: 42px;
    height: 42px;
    font-size: 1.2rem;
  }
  .presets {
    margin: 13px 0 16px;
    display: block;
  }
  .presets > b {
    display: none;
  }
  #pairs {
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
  }
  #pairs::-webkit-scrollbar {
    display: none;
  }
  .cards[data-n="4"] {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .bench {
    padding: 17px 19px;
  }
  .bench-top {
    gap: 12px;
  }
  .verdict {
    gap: 10px;
  }
  #winner {
    font-size: 1.0625rem;
  }
  .cap {
    font-size: 0.75rem;
    letter-spacing: 0.07em;
  }
  #modes button {
    padding: 9px 10px;
    font-size: 0.8125rem;
  }
  #medal {
    width: 40px;
    height: 40px;
  }
  #medal svg {
    width: 21px;
    height: 21px;
  }
  th,
  td,
  .spec-top {
    padding-inline: 19px;
  }
  .spec-top h2 {
    font-size: 1.375rem;
  }
  #spec.multi td,
  #spec.multi th {
    font-size: 0.875rem;
    padding-inline: 12px;
  }
  #spec.multi .fieldname svg {
    display: none;
  }
  .score,
  .unknown {
    min-width: 105px;
  }
}
@media (max-width: 820px) {
  .cards:not([data-n="3"]) .gpu {
    min-height: auto;
  }
  .gpu .identity {
    width: 56%;
  }
  .brand .architecture,
  .cards:not([data-n="2"]) .architecture {
    display: none;
  }
  .gfx {
    width: 44%;
    right: 2%;
    top: 1%;
    bottom: 20%;
  }
  .gpu h2 {
    font-size: 2rem;
  }
  .gpu .summary {
    font-size: 0.8125rem;
  }
  .cardtools {
    gap: 14px;
  }
  .cardlink svg {
    display: inline;
  }
  .cards[data-n="3"] .cardlink svg {
    display: none;
  }
  .cards[data-n="3"] .cardtools {
    gap: 9px;
  }
  .cards[data-n="3"] .gpu h2 {
    font-size: 1.75rem;
  }
  .chartrow {
    gap: 8px;
  }
  #spec.multi .dot {
    width: 7px;
    height: 7px;
  }
  .spec-top {
    padding-block: 15px;
  }
  .switch {
    font-size: 0.875rem;
  }
  #modes button {
    padding: 9px 8px;
  }
}
@media (max-width: 720px) {
  main {
    width: 93%;
  }
  .intro {
    column-gap: 8px;
    padding: 20px 0 16px;
    row-gap: 6px;
  }
  .intro h1 {
    font-size: 2.375rem;
  }
  .intro p {
    grid-area: 2/1/3/3;
    font-size: 0.9375rem;
  }
  .tools {
    grid-area: 1/2/2/3;
    gap: 5px;
  }
  .tools .btn {
    min-height: 40px;
    font-size: 0.875rem;
    gap: 5px;
    padding: 7px 13px;
  }
  .tools .reset {
    padding-inline: 9px;
  }
  .tools svg {
    width: 18px;
    height: 18px;
  }
  .cards,
  .cards:is([data-n="3"], [data-n="4"]) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
  .cards .gpu,
  .cards:not([data-n="2"]) .gpu {
    padding: 14px 12px 15px;
    border-radius: 13px;
    align-items: center;
    text-align: center;
    justify-content: flex-start;
    display: grid;
    grid-template-rows: auto 1fr auto;
    grid-template-columns: minmax(0, 1fr);
  }
  .cards .gfx,
  .cards:not([data-n="2"]) .gfx {
    position: relative;
    inset: auto;
    width: 91%;
    height: clamp(87px, 24vw, 152px);
    margin: 0 auto 11px;
  }
  .cards .chip,
  .cards:not([data-n="2"]) .chip {
    width: min(55%, 110px);
    padding: 4%;
  }
  .cards .identity,
  .cards:not([data-n="2"]) .identity {
    width: 100%;
    align-self: start;
    margin-bottom: 13px;
  }
  .brand,
  .summary,
  .cardtools {
    justify-content: center;
  }
  .cards .gpu h2,
  .cards:not([data-n="2"]) .gpu h2 {
    font-size: clamp(1.52rem, 5.7vw, 2.15rem);
    margin: 4px 0 8px;
  }
  .cards .gpu h2.long,
  .cards .gpu h2.tiny,
  .cards:not([data-n="2"]) .gpu h2.tiny {
    font-size: clamp(1.375rem, 5vw, 1.75rem);
  }
  .cards .cardtools,
  .cards:not([data-n="2"]) .cardtools {
    gap: 10px;
    align-self: end;
    margin: 0 auto;
    flex-wrap: wrap;
    max-width: 100%;
  }
  .cardlink svg,
  .change svg {
    display: none;
  }
  .cards[data-n="3"] .gpu:last-child {
    grid-column: 1/-1;
    grid-template-columns: 40% 1fr;
    grid-template-rows: auto auto;
    text-align: left;
  }
  .cards[data-n="3"] .gpu:last-child .gfx {
    grid-row: 1/3;
    height: 108px;
    margin: 0;
    width: 87%;
  }
  .cards[data-n="3"] .gpu:last-child :is(.summary, .brand, .cardtools) {
    justify-content: flex-start;
    margin-inline: 0;
  }
  .cards[data-n="3"] .gpu:last-child .identity {
    padding-right: 20px;
  }
  .remove {
    right: 6px;
    top: 6px;
    width: 31px;
    height: 31px;
    background: #1c2029cb;
  }
  .vs {
    top: 43%;
    font-size: 1.08rem;
    border-width: 2px;
    width: 35px;
    height: 35px;
  }
  .presets {
    margin: 11px 0 13px;
  }
  #pairs button {
    font-size: 0.8125rem;
  }
  .bench {
    padding: 15px;
    margin-bottom: 14px;
  }
  .box {
    border-radius: 13px;
  }
  .bench-top {
    flex-direction: column-reverse;
    align-items: stretch;
    gap: 12px;
  }
  #modes button {
    flex: 1;
    padding: 9px 6px;
    font-size: 0.875rem;
  }
  #barChart:not(:empty) {
    margin: 15px 0 10px;
    gap: 11px;
  }
  .chartrow {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 6px;
  }
  .track {
    grid-column: 1/-1;
    grid-row: 2;
    height: 7px;
  }
  .score,
  .unknown {
    min-width: auto;
  }
  .chartname {
    font-size: 0.875rem;
  }
  .score {
    font-size: 1rem;
  }
  #winner {
    font-size: 1.0625rem;
    margin-top: 2px;
  }
  .caption {
    font-size: 0.8125rem;
    margin-top: 14px;
  }
  .caption span {
    max-width: 100%;
  }
  .spec-top,
  .tip {
    padding: 15px;
  }
  .spec-top h2 {
    font-size: 1.25rem;
  }
  td,
  th,
  .reference {
    font-size: 0.875rem;
    padding: 12px;
  }
  .fieldname svg {
    display: none;
  }
  thead th:first-child {
    width: 30%;
  }
  .colgpu {
    gap: 6px;
  }
  .colgpu .dot {
    width: 7px;
    height: 7px;
  }
  #spec.multi,
  #spec.multi tbody,
  #spec.multi td,
  #spec.multi th {
    display: block;
    width: 100%;
  }
  #spec.multi thead {
    display: none;
  }
  #spec.multi tr {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding: 14px;
    gap: 10px 15px;
    border-top: 1px solid var(--line);
  }
  #spec.multi th,
  #spec.multi td {
    padding: 0;
    border: 0;
  }
  #spec.multi th {
    grid-column: 1/-1;
    font-size: 0.9375rem;
    color: var(--ink);
    font-weight: 700;
  }
  #spec.multi .mobname {
    display: block;
    margin-bottom: 4px;
  }
  #spec.multi .colgpu {
    font-size: 0.8125rem;
    font-weight: 400;
    color: var(--sub);
  }
  #spec.multi tr.group {
    background: #f1f4f7;
  }
  #spec.multi tr.group th {
    background: transparent;
    font-size: 0.75rem;
  }
  .toolrow {
    flex-direction: column;
    gap: 15px;
    align-items: flex-start;
  }
  footer {
    gap: 8px;
    flex-wrap: wrap;
  }
  footer > details {
    max-width: 100%;
  }
  footer:has(details[open]) .signoff {
    display: none;
  }
  .tip {
    gap: 10px;
  }
  .tip svg {
    width: 21px;
    height: 21px;
  }
  .tip p {
    font-size: 0.9375rem;
  }
}
@media (max-width: 525px) {
  .tools .reset span {
    display: none;
  }
  .tools .reset {
    width: 37px;
  }
  .intro h1 {
    font-size: clamp(1.875rem, 8.8vw, 2.375rem);
  }
  .intro p {
    font-size: 0.875rem;
  }
  .tools .btn.red {
    padding-inline: 11px;
    font-size: 0.8125rem;
  }
  .cards .cardtools,
  .cards:not([data-n="2"]) .cardtools {
    flex-direction: column;
    gap: 5px;
    width: 100%;
  }
  .cards .btn.change,
  .cards[data-n="4"] .change {
    min-height: 36px;
    width: 100%;
    font-size: 0.875rem;
  }
  .change svg {
    display: block;
  }
  .cardlink {
    justify-content: center;
    min-height: 31px;
    width: 100%;
    font-size: 0.8125rem;
  }
  .cards .cardlink svg {
    display: inline-flex;
    width: 14px;
    height: 14px;
  }
  .cards .gpu,
  .cards:not([data-n="2"]) .gpu {
    padding: 10px 10px 7px;
  }
  .cards .gpu h2 {
    line-height: 1.05;
  }
  .cards .brand {
    font-size: 0.75rem;
    letter-spacing: 0.08em;
    gap: 6px;
  }
  .brand .brandIcon svg {
    width: 20px;
    height: 20px;
  }
  .cards .summary {
    display: block;
    font-size: 0.8125rem;
  }
  .sep {
    padding-inline: 4px;
  }
  .cards .identity,
  .cards:not([data-n="2"]) .identity {
    margin-bottom: 11px;
  }
  .cards .gfx,
  .cards:not([data-n="2"]) .gfx {
    margin-bottom: 6px;
    width: 94%;
  }
  .cards[data-n="3"] .gpu:last-child .cardtools {
    width: auto;
    align-items: stretch;
    flex-direction: row;
    gap: 0 11px;
  }
  .cards[data-n="3"] .gpu:last-child .cardlink,
  .cards[data-n="3"] .gpu:last-child .btn {
    width: auto;
  }
  .cards[data-n="3"] .gpu:last-child .gfx {
    height: 92px;
    padding-right: 7px;
  }
  .vs {
    top: 39%;
    width: 33px;
    height: 33px;
    font-size: 1rem;
  }
  .bench {
    padding: 12px 13px 15px;
  }
  .bench-top {
    gap: 13px;
  }
  .verdict {
    gap: 9px;
    align-items: flex-start;
  }
  #medal {
    height: 33px;
    width: 33px;
    margin-top: 2px;
  }
  #medal svg {
    width: 18px;
    height: 18px;
  }
  #winner {
    font-size: 1rem;
  }
  .cap {
    letter-spacing: 0.05em;
    gap: 2px;
  }
  .caption {
    font-size: 0.75rem;
    gap: 4px;
  }
  .cap .icon {
    width: 20px;
  }
  .spec-top {
    padding: 16px 12px;
  }
  .spec-top h2 {
    font-size: 1.125rem;
  }
  .switch {
    font-size: 0.8125rem;
    gap: 7px;
  }
  .switch input {
    height: 20px;
    width: 34px;
  }
  .switch input:before {
    width: 14px;
  }
  .switch input:checked:before {
    transform: translateX(14px);
  }
  td,
  th,
  .reference {
    font-size: 0.8125rem;
    padding: 12px 7px;
  }
  thead th:first-child {
    width: 29%;
  }
  td:last-child,
  th:last-child {
    padding-right: 11px;
  }
  th:first-child {
    padding-left: 12px;
  }
  .colgpu {
    gap: 4px;
    line-height: 1.35;
  }
  .meter {
    width: 95%;
  }
  .modal {
    border-radius: 16px;
    padding: 16px;
    max-height: 92dvh;
  }
  .dialogHead {
    margin-bottom: 13px;
  }
  .dialogHead h2 {
    font-size: 1.625rem;
  }
  .hitlogo {
    width: 34px;
    height: 34px;
  }
  .hitlogo svg {
    width: 20px;
    height: 20px;
  }
  .hit {
    gap: 9px;
    padding: 12px 2px;
  }
  .hittext strong {
    font-size: 0.9375rem;
  }
  .hittext small,
  .tags small {
    font-size: 0.75rem;
  }
  .tags {
    gap: 4px;
  }
  .gxtag {
    display: none;
  }
  .lookup {
    gap: 7px;
    padding-inline: 9px;
  }
  .lookup input::placeholder {
    font-size: 0.875rem;
  }
  .filters label:last-child {
    flex: 1.25;
  }
  .filters select {
    font-size: 0.875rem;
    padding-left: 10px;
    padding-right: 28px;
  }
  .filters svg {
    right: 7px;
  }
  .custom-row,
  .custom-row button,
  .fields label {
    font-size: 0.8125rem;
  }
  .fields {
    gap: 11px;
  }
  .custom-row {
    padding-block: 14px;
  }
}
@media (max-width: 375px) {
  .tools .btn.red {
    padding-inline: 8px;
  }
  .tools {
    gap: 0;
  }
  .tools .reset {
    width: 32px;
  }
  .intro {
    column-gap: 3px;
  }
  .intro p {
    font-size: 0.8125rem;
  }
  main {
    width: 94%;
  }
  .cards,
  .cards:is([data-n="3"], [data-n="4"]) {
    gap: 8px;
  }
  .cards .gpu,
  .cards:not([data-n="2"]) .gpu {
    padding-inline: 8px;
  }
  .cards .gpu h2,
  .cards:not([data-n="2"]) .gpu h2 {
    font-size: 1.375rem;
  }
  .cards .summary {
    font-size: 0.75rem;
  }
  .sep {
    padding-inline: 2px;
  }
  .cardlink svg,
  .cards .cardlink svg,
  #medal {
    display: none;
  }
  .cap {
    font-size: 0.75rem;
  }
  .bench {
    padding-inline: 10px;
  }
  .spec-top {
    padding-inline: 9px;
  }
  .spec-top h2 {
    font-size: 1.0625rem;
  }
  .switch {
    font-size: 0.75rem;
  }
  .fpstag {
    display: none;
  }
  th,
  td,
  thead th:first-child,
  th:first-child,
  th:last-child,
  td:last-child {
    padding-inline: 6px;
    font-size: 0.8125rem;
  }
  .colgpu {
    display: block;
  }
  .colgpu .dot {
    display: inline-block;
    margin-right: 4px;
  }
  .reference td,
  .reference th {
    font-size: 0.75rem;
  }
  #modes button {
    font-size: 0.8125rem;
  }
}
@media (prefers-reduced-motion: reduce) {
  *,
  *:before,
  *:after {
    transition: none !important;
    animation: none !important;
    scroll-behavior: auto !important;
  }
}
@media print {
  @page {
    size: A4 portrait;
    margin: 12mm;
  }
  :host {
    --paper: white;
  }
  :host {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  main {
    width: 100%;
    padding: 0;
  }
  .tools,
  .presets,
  #modes,
  .cardtools,
  .remove,
  .switch,
  .toolrow,
  footer,
  .icon,
  .try,
  .tip,
  .vs {
    display: none !important;
  }
  .intro {
    display: block;
    padding: 6px 0 13px;
  }
  .intro h1 {
    font-size: 1.8rem;
  }
  .intro p {
    display: none;
  }
  .cards,
  .cards[data-n="3"],
  .cards[data-n="4"] {
    display: flex;
    gap: 9px;
  }
  .cards .gpu,
  .cards:not([data-n="2"]) .gpu {
    background: #edf0f5;
    display: block;
    text-align: left;
    flex: 1;
    min-height: 0;
    padding: 12px;
    box-shadow: none;
    color: #161b21;
    border-radius: 8px;
  }
  .gpu:before,
  .gpu:after,
  .cards .gfx,
  .architecture,
  .cards .cardtools {
    display: none !important;
  }
  .cards .identity,
  .cards:not([data-n="2"]) .identity {
    width: 100%;
    margin: 0;
  }
  .brand,
  .summary,
  .cards .brand,
  .cards .summary {
    justify-content: flex-start !important;
    color: inherit;
    font-size: 9pt;
  }
  .brandIcon {
    display: none;
  }
  .sep {
    color: inherit;
  }
  .cards .gpu h2,
  .cards:not([data-n="2"]) .gpu h2 {
    font-size: 15pt;
    margin: 5px 0;
  }
  .bench {
    margin: 10px 0;
    padding: 10px 13px;
  }
  #barChart:not(:empty) {
    gap: 4px;
    margin: 9px 0;
  }
  .bench-top {
    display: block;
  }
  #winner {
    font-size: 12pt;
  }
  .chartrow {
    grid-template-columns: 145px 1fr auto;
  }
  .track {
    grid-row: auto;
    grid-column: auto;
  }
  .caption {
    margin-top: 7px;
  }
  .spec-top {
    padding: 7px 12px;
  }
  .spec-top h2 {
    font-size: 13pt;
  }
  #spec.multi {
    display: table;
  }
  #spec.multi thead {
    display: table-header-group;
  }
  #spec.multi tbody {
    display: table-row-group;
  }
  #spec.multi tr {
    display: table-row;
  }
  #spec.multi .mobname,
  .fieldname svg,
  .meter {
    display: none;
  }
  #spec td,
  #spec th,
  #spec.multi td,
  #spec.multi th,
  #spec.multi tr.group th {
    display: table-cell;
    font-size: 9pt;
    padding: 6px 9px;
    border-top: 1px solid #dee2e9;
    width: auto;
  }
  #spec thead th:first-child {
    width: 21%;
  }
  .box {
    overflow: visible;
  }
  tr,
  .bench {
    break-inside: avoid;
  }
  #spec a {
    text-decoration: none;
  }
}
.brandIcon[data-make="AMD"] svg {
  width: 21px;
  height: 21px;
  overflow: hidden;
}
.brand .brandIcon[data-make="Intel"] {
  width: 45px;
  height: 24px;
  overflow: hidden;
}
.brand .brandIcon[data-make="Intel"] svg {
  width: 44px;
  height: 44px;
  margin-top: -10px;
}
@media (min-width: 821px) and (max-width: 990px) {
  .cards[data-n="2"] .gfx {
    width: 44%;
    top: 1%;
    bottom: 12%;
  }
  .cards[data-n="2"] .cardtools {
    gap: 9px;
  }
  .cards[data-n="2"] .btn.change {
    padding-inline: 8px;
  }
}
@media (min-width: 721px) and (max-width: 820px) {
  .cards[data-n="2"] .cardlink svg {
    display: none;
  }
  .cards[data-n="2"] .gfx {
    width: 42%;
    bottom: 24%;
  }
}
@media (max-width: 525px) {
  .cards .summary {
    letter-spacing: -0.014em;
  }
  .cards .brand .brandIcon[data-make="AMD"] svg {
    width: 18px;
    height: 18px;
  }
  .cards .brand .brandIcon[data-make="Intel"] svg {
    width: 40px;
    height: 40px;
  }
}
@media (max-width: 355px) {
  .cards .summary {
    letter-spacing: -0.02em;
  }
  .intro p {
    font-size: 0.8125rem;
  }
}
noscript {
  display: block;
  color: #536070;
  font-size: 0.875rem;
  margin-bottom: 16px;
}
@media screen {
  .gpu .brand {
    min-height: 24px;
  }
}
@media screen and (max-width: 525px) {
  .gpu .brand {
    min-height: 20px;
  }
}

:host {
  display: block;
  min-height: 100vh;
  padding-top: var(--nav-height, 80px);
  box-sizing: border-box;
}
:host([hidden]) {
  display: none !important;
}
h1[tabindex="-1"]:focus {
  outline: none;
}
.shopLink {
  color: #c20b1a;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
}
.shopLink svg {
  width: 1em;
  height: 1em;
  stroke-width: 2.25;
}
.shopLink:hover {
  text-decoration: underline;
}
@media print {
  .shopLink {
    display: none !important;
  }
  :host {
    padding-top: 0;
    min-height: 0;
  }
}

.printCredits {
  display: none;
}
@media print {
  .printCredits {
    display: block;
    font:
      9px/1.35 Arial,
      sans-serif;
    margin: 8px 0 0;
    break-inside: avoid;
  }
}

#modes button {
  padding-inline: 12px;
}
.score .sourceFlag {
  display: block;
  line-height: 1.2;
  margin-top: 3px;
  font-size: 0.65rem;
}
.caption .message {
  max-width: 100%;
}
@media (max-width: 1020px) {
  #modes button {
    padding-inline: 9px;
  }
}
@media (max-width: 800px) {
  #modes button {
    padding-inline: 7px;
  }
}
@media (max-width: 500px) {
  #modes button {
    padding: 9px 3px;
    font-size: 0.8rem;
  }
}
@media (max-width: 350px) {
  #modes button {
    font-size: 0.74rem;
  }
}

:host {
  display: flow-root;
}
.shopLink.back {
  color: #505a68;
  margin-inline-start: 10px;
}
.shopLink.back:hover {
  color: #c20b1a;
}
.matchHint {
  border: 1px solid #e1e4ea;
  padding: 12px 16px;
  border-radius: 10px;
  font-size: 14px;
  margin-bottom: 16px;
  background: white;
}
.matchHint[hidden] {
  display: none;
}
dialog {
  overscroll-behavior: contain;
}
@media print {
  .shopLink.back {
    display: none;
  }
}
</style>
<main>
<section aria-labelledby="title" class="intro">
<h1 id="title">Compare GPUs<span>.</span></h1>
<p>Choose 2 to 4 GPUs from <b id="count">212</b> models. <a class="shopLink" href="/category/graphics-cards" rel="noopener noreferrer" target="_blank">Buy GPU<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"></path></svg></a> <a class="shopLink back" id="returnProduct">← Back to product</a></p>
<div class="tools">
<button aria-label="Reset comparison" class="btn reset" id="reset"><svg aria-hidden="true" class="lucide lucide-rotate-ccw" fill="none" height="20" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg><span>Reset</span></button>
<button aria-haspopup="dialog" class="btn red" id="add"><svg aria-hidden="true" class="lucide lucide-plus" fill="none" height="20" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg> Add GPU</button>
</div>
</section>
<p hidden class="matchHint" id="matchHint"></p>


<section aria-label="Selected graphics cards" class="cards" data-n="2" id="cards"></section>
<div class="presets"><b>Quick comparisons</b><div aria-label="Quick comparisons" id="pairs" role="group"></div></div>
<section aria-label="Performance comparison" class="bench box">
<div class="bench-top">
<div class="verdict">
<div id="medal"></div>
<div class="result">
<div class="cap"><span id="kind"></span><button aria-haspopup="dialog" aria-label="How we compare results" class="icon" id="how" title="How we compare results"><svg aria-hidden="true" class="lucide lucide-info" fill="none" height="20" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg></button></div>
<h2 aria-atomic="true" aria-live="polite" id="winner"></h2>
</div>
</div>
<div aria-label="Performance test" id="modes" role="group"><button aria-pressed="true" data-mode="0">Score</button><button aria-pressed="false" data-mode="1">1080p</button><button aria-pressed="false" data-mode="2">1440p</button><button aria-pressed="false" data-mode="3">4K</button><button aria-pressed="false" data-mode="4">Blender</button></div>
</div>
<div id="barChart"></div>
<div class="caption" id="basis"></div>
</section>
<section aria-labelledby="spectitle" class="specbox box">
<div class="spec-top"><h2 id="spectitle">Specifications</h2><label class="switch" for="diff"><input id="diff" role="switch" type="checkbox"/><span>Differences only</span></label></div>
<table aria-label="GPU specifications side by side" id="spec"></table>
</section>
<aside class="tip"><svg aria-hidden="true" class="lucide lucide-circuit-board" fill="none" height="20" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg"><rect height="18" rx="2" width="18" x="3" y="3"></rect><path d="M11 9h4a2 2 0 0 0 2-2V3"></path><circle cx="9" cy="9" r="2"></circle><path d="M7 21v-4a2 2 0 0 1 2-2h4"></path><circle cx="15" cy="15" r="2"></circle></svg><div><h3 id="adviceHeading"></h3><p id="advice"></p></div></aside>
<div class="toolrow"><p>Reference specifications can vary by board partner. Check the exact card before ordering.</p><button class="btn white" id="printBtn"><svg aria-hidden="true" class="lucide lucide-printer" fill="none" height="20" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"></path><rect height="8" rx="1" width="12" x="6" y="14"></rect></svg> Print / Save PDF</button></div><p class="printCredits">FPSHQ · CC BY 4.0 · fpshq.com/en/data/gpu-rating/ · fpshq.com/en/api-docs/ · creativecommons.org/licenses/by/4.0/<br/>Blender Open Data · CC0 · opendata.blender.org · GameX calculated the gaps and medians. 2 January 2027.</p>
<div aria-live="polite" class="sr" id="status" role="status"></div>
<footer>
<details id="about"><summary>Data sources and coverage</summary><div class="explain"><p>2 January 2027 · 212 GPU models. Source: <a href="https://fpshq.com/en/data/gpu-rating/" rel="noopener noreferrer" target="_blank">FPSHQ GPU ranking</a> v2026.10.13 and <a href="https://fpshq.com/en/api-docs/" rel="noopener noreferrer" target="_blank">FPSHQ API</a>. FPSHQ data is licensed under <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener noreferrer" target="_blank">CC BY 4.0</a>. GameX has renamed selected variants, added comparisons, calculated percentage differences, and linked matching GameX listings. The FPS sample covers 24 graphics cards at three resolutions. We matched 107 cards to Blender 4.5 results.</p>
<p><strong>Score.</strong> Source: <a href="https://fpshq.com/en/data/gpu-rating/" rel="noopener noreferrer" target="_blank">FPSHQ GPU ranking</a> · <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener noreferrer" target="_blank">CC BY 4.0</a>. The FPSHQ Bench Score is a relative index. A higher score does not guarantee the same percentage increase in game FPS.</p>
<p><strong>Gaming FPS.</strong> Source: <a href="https://fpshq.com/en/api-docs/" rel="noopener noreferrer" target="_blank">FPSHQ API</a> · <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener noreferrer" target="_blank">CC BY 4.0</a>. The FPS tabs show Cyberpunk 2077 on High at the selected resolution. Every request used a Ryzen 7 7800X3D. The CPU submitted to the model may differ from the hardware in published tests. FPSHQ labels results as measured or predicted. Estimates include adjusted results and can differ substantially from a physical test. We show a range when supplied. Mixed results are labelled separately with no winner.</p>
<p><strong>Blender.</strong> The median score measures Cycles rendering speed on one GPU. The chart lists the backend and sample count. Results for a model may include multiple board variants.</p>
<p><strong>Performance gap.</strong> GameX divides the difference by the lower score, then multiplies by 100. Each gap uses the highest available score and one other selection. We omit missing results. A tie means the displayed scores match. The longest bar represents the best available result.</p><p><strong>Blender 4.5.</strong> <a href="https://opendata.blender.org/download/" rel="noopener noreferrer" target="_blank">Blender Open Data</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/" rel="noopener noreferrer" target="_blank">CC0 1.0</a> · 2 January 2027 snapshot. The score is the median of at least five complete runs in Blender 4.5.0. Each run adds the samples per minute for Monster, Junkshop and Classroom on one device. We match model names and keep the most common matching name for each backend. <a href="https://opendata.blender.org/about/#benchmark-score" rel="noopener noreferrer" target="_blank">Blender scoring guide</a>. Rendering speed depends on the renderer and hardware configuration.</p><p><strong>Specifications.</strong> GameX has standardised model names and units, selected specification fields, matched products and added store details. We use individual product specifications to check selected details including dates and power ratings. A dash means a field is unavailable. Custom entries are temporary and carry no scores. Open the product link to check the exact version before buying.</p>
<p>GPU rendering uses OptiX for NVIDIA, HIP for AMD and oneAPI for Intel. Selected older GeForce cards use CUDA where OptiX data is unavailable. The GameX photos show shop products. A listing that offers both Super and Ti may show the same product photo for both choices. Confirm your exact variant before ordering. Other models use a chip illustration. Memory configurations, cooler design, power and clock speeds can vary by card. Brand names identify the hardware and do not imply endorsement.</p><details class="licenses"><summary>Font and icon licences</summary><pre id="notices" data-lenis-prevent=""></pre></details></div></details>
<div class="signoff">GameX Pakistan</div>
</footer>
</main><dialog data-lenis-prevent="" aria-labelledby="pickerTitle" class="modal" id="picker">
<div class="dialogHead"><h2 id="pickerTitle">Add a GPU</h2><button aria-label="Close GPU search" class="close" data-close=""><svg aria-hidden="true" class="lucide lucide-x" fill="none" height="20" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button></div>
<div class="lookup"><svg aria-hidden="true" class="lucide lucide-search" fill="none" height="20" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg><input aria-controls="hits" aria-label="Search GPU models" autocapitalize="off" autocomplete="off" autofocus="" id="query" maxlength="90" placeholder="Try RTX 3070, RX 6700 XT or Arc B580" spellcheck="false" type="search"/></div>
<div class="filters">
<label><span class="sr">Brand</span><select aria-label="Brand" id="brand"><option value="">All brands</option><option>NVIDIA</option><option>AMD</option><option>Intel</option></select><svg aria-hidden="true" class="lucide lucide-chevron-down" fill="none" height="20" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg"><path d="m6 9 6 6 6-6"></path></svg></label>
<label><span class="sr">Results filter</span><select aria-label="Results filter" id="scope"><option value="">All models</option><option value="fps">With gaming FPS</option><option value="shared">Same test as selection</option><option value="store">GameX listings</option><option value="render">With Blender scores</option><option value="custom">My entries</option></select><svg aria-hidden="true" class="lucide lucide-chevron-down" fill="none" height="20" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg"><path d="m6 9 6 6 6-6"></path></svg></label>
</div>
<div class="list-head"><span id="matches" role="status"></span><button id="clear">Clear filters</button></div>
<div id="hits"></div>
<div class="custom-row"><span>Can't find your GPU?</span><button id="enterSpecs"><svg aria-hidden="true" class="lucide lucide-square-pen" fill="none" height="20" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"></path></svg> Enter specs</button></div>
</dialog><dialog data-lenis-prevent="" aria-labelledby="customTitle" class="modal" id="custom">
<div class="dialogHead"><h2 id="customTitle">Enter GPU specs</h2><button aria-label="Close custom entry" class="close" data-close=""><svg aria-hidden="true" class="lucide lucide-x" fill="none" height="20" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button></div>
<p class="hint">Enter a model name and any specs you know. Your entry stays in this session.</p>
<form id="customForm">
<div class="fields">
<label class="full">Model name<input autocomplete="off" maxlength="60" name="model" placeholder="GPU name and variant" required="" type="text"/></label>
<label>VRAM (GB)<input inputmode="decimal" max="8192" min=".01" name="memory" placeholder="12" step="any" type="number"/></label>
<label>Memory type<input maxlength="16" name="ram" placeholder="GDDR6"/></label>
<label>Memory bus (bit)<input inputmode="numeric" max="65536" min="1" name="bits" placeholder="192" type="number"/></label>
<label>Bandwidth (GB/s)<input inputmode="decimal" max="1000000" min=".01" name="bandwidth" placeholder="432" step="any" type="number"/></label>
<label>Base clock (MHz)<input inputmode="numeric" max="100000" min="1" name="base" type="number"/></label>
<label>Boost clock (MHz)<input inputmode="numeric" max="100000" min="1" name="boost" type="number"/></label>
<label>Rated power (W)<input inputmode="decimal" max="30000" min=".1" name="power" step="any" type="number"/></label>
<label>Architecture<input maxlength="28" name="arch"/></label>
</div>
<p id="error" role="alert"></p>
<div class="formActions"><button class="btn white" id="return" type="button">Back</button><button class="btn red" type="submit">Use this GPU</button></div>
</form>
</dialog><dialog data-lenis-prevent="" aria-labelledby="methodTitle" class="modal" id="method">
<div class="dialogHead"><h2 id="methodTitle">How we compare GPUs</h2><button aria-label="Close benchmark details" class="close" data-close=""><svg aria-hidden="true" class="lucide lucide-x" fill="none" height="20" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button></div>
<div class="explain"><p><strong>Score.</strong> Source: <a href="https://fpshq.com/en/data/gpu-rating/" rel="noopener noreferrer" target="_blank">FPSHQ GPU ranking</a> · <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener noreferrer" target="_blank">CC BY 4.0</a>. The FPSHQ Bench Score is a relative index. A higher score does not guarantee the same percentage increase in game FPS.</p>
<p><strong>Gaming FPS.</strong> Source: <a href="https://fpshq.com/en/api-docs/" rel="noopener noreferrer" target="_blank">FPSHQ API</a> · <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener noreferrer" target="_blank">CC BY 4.0</a>. The FPS tabs show Cyberpunk 2077 on High at the selected resolution. Every request used a Ryzen 7 7800X3D. The CPU submitted to the model may differ from the hardware in published tests. FPSHQ labels results as measured or predicted. Estimates include adjusted results and can differ substantially from a physical test. We show a range when supplied. Mixed results are labelled separately with no winner.</p>
<p><strong>Blender.</strong> The median score measures Cycles rendering speed on one GPU. The chart lists the backend and sample count. Results for a model may include multiple board variants.</p>
<p><strong>Performance gap.</strong> GameX divides the difference by the lower score, then multiplies by 100. Each gap uses the highest available score and one other selection. We omit missing results. A tie means the displayed scores match. The longest bar represents the best available result.</p></div>
</dialog>
`;
