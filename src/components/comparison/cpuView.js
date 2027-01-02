// Static comparison UI, scoped to its own shadow root.
export const view = `
<style>
* {
  box-sizing: border-box;
}
:host {
  --ink: #141821;
  --red: #d91123;
  --muted: #57616f;
  --line: #e2e5ea;
  --b: #eff1f4;
  --white: #fff;
}
:host {
  color: var(--ink);
  background: #f5f6f8;
  font:
    16px/1.45 GXCompareBody,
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
select {
  font: inherit;
  color: inherit;
}
button,
select,
a {
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
button,
a {
  touch-action: manipulation;
}
button {
  border: 0;
  padding: 0;
  background: none;
}
a {
  color: inherit;
  text-underline-offset: 3px;
}
button:hover {
  filter: brightness(0.92);
}
:focus-visible {
  outline: 3px solid #0089dc;
  outline-offset: 3px;
}
button[disabled] {
  cursor: default;
  color: #858b94;
  filter: none;
}
svg {
  width: 18px;
  height: 18px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.85;
  stroke-linecap: round;
  stroke-linejoin: round;
  vertical-align: middle;
}
button,
a {
  transition:
    color 0.15s,
    background 0.15s,
    filter 0.15s;
}
button svg,
a svg {
  pointer-events: none;
}
.wrap,
main {
  width: min(1100px, 93%);
  margin: 0 auto;
}
header {
  border-bottom: 1px solid var(--line);
  background: #fff;
}
.wrap,
.actions,
nav,
.line,
.btn,
.logo,
.titleblock,
.presets,
.cardbuttons,
.toggle,
.presetbuttons,
.filterline,
.hit,
.toolrow,
.entrybtns,
.itemcap {
  display: flex;
  align-items: center;
  gap: 12px;
}
.wrap,
.line,
.titleblock,
.filterline,
.toolrow,
.hit {
  justify-content: space-between;
}
.wrap {
  height: 74px;
}
.logo img {
  display: block;
  width: 125px;
  height: auto;
}
.logo {
  gap: 20px;
}
.logo span {
  border-left: 1px solid #cdd2d9;
  padding-left: 19px;
  color: #4c5460;
  font-size: 14px;
}
nav {
  gap: 25px;
}
nav a,
.btn {
  font-weight: 700;
  text-decoration: none;
  font-size: 14px;
}
nav a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
nav a:hover,
.quiet:hover,
.plain:hover {
  color: var(--red);
}
nav svg {
  height: 15px;
  width: 15px;
}
.btn {
  justify-content: center;
  padding: 11px 16px;
  min-height: 42px;
  border-radius: 8px;
  line-height: 1.2;
  gap: 8px;
}
.black {
  background: var(--ink);
  color: #fff;
}
.black:hover {
  color: #fff;
  background: #303642;
}
.primary {
  background: var(--red);
  color: white;
}
.primary:hover {
  background: #bd061a;
}
.primary:disabled {
  background: #e7e9ed;
  color: #6b7380;
}
.quiet {
  color: var(--muted);
}
.titleblock {
  margin: 29px 0 22px;
  gap: 18px;
}
.titleblock p {
  margin-top: 8px;
  color: var(--muted);
  font-size: 15px;
}
h1,
.brandCPU h2,
.versus,
dialog h2 {
  font:
    700 52px/1.04 GXCompareTitle,
    "Arial Narrow",
    sans-serif;
  letter-spacing: -0.022em;
}
h1:after {
  content: ".";
  color: var(--red);
}
.actions {
  gap: 5px;
  flex: none;
}
.actions .primary {
  min-height: 46px;
  padding: 13px 20px;
}
.cards {
  display: grid;
  grid-template-columns: repeat(var(--n), 1fr);
  gap: 12px;
  position: relative;
}
.card {
  position: relative;
  min-width: 0;
  color: white;
  background: #151922;
  isolation: isolate;
  border-radius: 15px;
  overflow: hidden;
  min-height: 206px;
  padding: 25px 26px 22px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.card:before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -2;
  background:
    radial-gradient(ellipse at 97% 100%, rgb(var(--hue) / 0.33), transparent 64%),
    linear-gradient(130deg, #171b23, #151821 55%, rgb(var(--hue) / 0.23));
}
.card:after {
  content: "";
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(120deg, transparent 0 8px, #ffffff11 8px 9px);
  mask-image: linear-gradient(90deg, transparent 38%, #000);
  z-index: -1;
}
.chip {
  width: 35%;
  height: 98%;
  position: absolute;
  right: 5%;
  top: 4%;
  filter: drop-shadow(0 14px 11px #0909137a);
  z-index: -1;
  stroke: none;
}
.brandCPU {
  max-width: 64%;
  margin-bottom: 22px;
  overflow-wrap: anywhere;
}
.itemcap {
  color: #f6f7fb;
  font-weight: 700;
  font-size: 12px;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  gap: 8px;
}
.dot {
  display: inline-block;
  width: 9px;
  height: 9px;
  background: rgb(var(--hue));
  border-radius: 50%;
  flex: none;
}
.itemcap .kind {
  color: #c7cdd8;
  font-weight: 400;
  font-size: 12px;
  letter-spacing: 0;
  text-transform: none;
  border-left: 1px solid #ffffff55;
  padding-left: 9px;
}
.brandCPU h2 {
  font-size: clamp(35px, 4.15vw, 49px);
  margin: 7px 0 8px;
  line-height: 1.03;
  text-wrap: balance;
}
.brandCPU h2.long {
  font-size: clamp(22px, 3vw, 30px);
}
.sub {
  color: #dce0eb;
  font-size: 14px;
  letter-spacing: -0.01em;
}
.cardbuttons {
  gap: 18px;
}
.cardbuttons .btn {
  font-size: 13px;
  min-height: 35px;
  padding: 8px 13px;
}
.change {
  background: #fff;
  color: var(--ink);
  gap: 6px;
}
.change svg {
  width: 16px;
  height: 16px;
}
.store {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  text-decoration: none;
  font-size: 13px;
  font-weight: 700;
  color: white;
}
.store svg {
  width: 14px;
}
.store:hover {
  text-decoration: underline;
}
.versus {
  position: absolute;
  left: 50%;
  top: 50%;
  background: #fff;
  color: var(--ink);
  border: 3px solid #f5f6f8;
  border-radius: 50%;
  width: 46px;
  height: 46px;
  transform: translate(-50%, -50%) skew(0);
  font-size: 21px;
  font-style: italic;
  display: grid;
  place-content: center;
  box-shadow: 0 2px 8px #0003;
  padding-right: 2px;
}
.remove,
.close,
.icon {
  display: inline-grid;
  place-content: center;
  border-radius: 7px;
  width: 34px;
  height: 34px;
}
.remove {
  position: absolute;
  top: 12px;
  right: 12px;
  background: #ffffff13;
  color: #fff;
}
.remove:hover {
  background: #ffffff30;
}
.close,
.icon {
  background: #eef0f3;
}
.cards.more .card {
  padding: 20px;
  min-height: 214px;
}
.cards.more .brandCPU {
  max-width: 100%;
}
.cards.more .kind {
  display: none;
}
.cards.more .brandCPU h2 {
  font-size: 32px;
  margin-top: 18px;
}
.cards.more .chip {
  width: 95px;
  top: 12px;
  height: 125px;
  opacity: 0.18;
}
.cards.more .brandCPU h2.long {
  font-size: 23px;
}
.cards.more .cardbuttons {
  gap: 10px;
  flex-wrap: wrap;
}
.cards.more .cardbuttons .btn {
  padding: 8px 10px;
}
.cards.more .store {
  font-size: 12px;
}
.presets {
  padding: 19px 0 25px;
  gap: 13px;
  flex-wrap: wrap;
}
.presets > span {
  font-size: 13px;
  color: var(--muted);
  font-weight: 700;
}
.presetbuttons {
  gap: 8px;
  flex-wrap: wrap;
  flex: 1;
}
.preset {
  border: 1px solid #d6dbe3;
  min-height: 32px;
  border-radius: 20px;
  background: #fff;
  font-size: 13px;
  padding: 6px 12px;
  color: #333c49;
  white-space: nowrap;
}
.preset:hover {
  border-color: #161b23;
}
.preset[aria-pressed="true"] {
  background: #ffecef;
  border-color: #ffbbc1;
  color: #af0e1f;
}
.specbox {
  background: #fff;
  border-radius: 15px;
  border: 1px solid #dfe3e9;
  overflow: hidden;
}
.specbox > .line {
  padding: 19px 25px;
}
.line h2 {
  font-size: 22px;
  letter-spacing: -0.6px;
}
.toggle {
  font-size: 14px;
  cursor: pointer;
  gap: 9px;
}
.toggle input {
  appearance: none;
  flex: none;
  margin: 0;
  border-radius: 20px;
  background: #c7cdd5;
  width: 36px;
  height: 21px;
  padding: 3px;
  cursor: pointer;
}
.toggle input:before {
  content: "";
  display: block;
  width: 15px;
  height: 15px;
  background: #fff;
  box-shadow: 0 1px 2px #0002;
  border-radius: 50%;
  transition: transform 0.2s;
}
.toggle input:checked {
  background: var(--red);
}
.toggle input:checked:before {
  transform: translateX(15px);
}
table {
  border-collapse: collapse;
  width: 100%;
  table-layout: fixed;
  font-size: 15px;
}
th,
td {
  text-align: left;
  border-top: 1px solid var(--line);
  padding: 12px 25px;
  line-height: 1.35;
  overflow-wrap: anywhere;
}
td {
  font-weight: 700;
  vertical-align: middle;
  font-variant-numeric: tabular-nums;
}
th[scope="row"] {
  font-weight: 400;
  color: #495462;
}
thead th {
  background: #f1f3f6;
  vertical-align: middle;
}
thead th:first-child {
  width: 26%;
  color: var(--muted);
  font-weight: 400;
}
.namehead {
  display: flex;
  align-items: center;
  gap: 9px;
}
.val small {
  font-size: 12px;
  color: #596473;
  font-weight: 400;
  display: block;
  margin-top: 2px;
}
.missing {
  font-weight: 400;
  color: #737e8b;
}
.num {
  font-size: 17px;
}
.track {
  width: 100%;
  max-width: 190px;
  margin-top: 7px;
  height: 4px;
  background: #eceef2;
  border-radius: 2px;
  overflow: hidden;
}
.track i {
  display: block;
  height: 100%;
  background: rgb(var(--hue));
  border-radius: 2px;
}
td .mobile {
  display: none;
}
tr.group th {
  font-size: 11px;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  color: #4c5666;
  background: #f8f9fb;
  padding-top: 9px;
  padding-bottom: 9px;
}
tr.group:first-child {
  display: none;
}
tr.refs td a {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 14px;
  color: #364758;
  text-underline-offset: 4px;
}
tr.refs svg {
  width: 14px;
}
tr.refs td a:hover {
  color: var(--red);
}
.tip {
  margin: 21px 0;
  display: flex;
  gap: 14px;
  align-items: flex-start;
  background: #fff;
  border-left: 4px solid var(--red);
  border-radius: 0 9px 9px 0;
  padding: 18px 22px;
}
.tip svg {
  color: var(--red);
  width: 22px;
  height: 22px;
}
.tip p {
  color: #47515f;
  font-size: 15px;
  margin-top: 4px;
}
.toolrow {
  margin: 18px 0 24px;
  gap: 8px;
}
.caption {
  font-size: 13px;
  color: var(--muted);
  max-width: 72ch;
}
.outline {
  border: 1px solid #cfd5df;
  background: #fff;
  flex: none;
}
.notes {
  border-top: 1px solid #d9dde3;
  padding: 17px 0 34px;
  color: #535d68;
  font-size: 13px;
}
.notes p {
  margin: 11px 0;
}
.notes summary {
  font-weight: 700;
  cursor: pointer;
  width: fit-content;
}
.notes a {
  font-weight: 700;
}
.notes pre {
  max-height: 17rem;
  overflow: auto;
  background: #eee;
  padding: 12px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font-size: 12px;
}
.counter {
  font-size: 13px;
  color: #616d7e;
}
.plain {
  font-size: 14px;
  text-decoration: underline;
  text-underline-offset: 3px;
  font-weight: 700;
}
dialog {
  max-height: 92vh;
  max-height: 92dvh;
  max-width: none;
  width: min(610px, 94%);
  padding: 0;
  color: var(--ink);
  border: 0;
  border-radius: 16px;
  box-shadow: 0 24px 72px #0b101f3a;
}
dialog::backdrop {
  background: #101623a6;
}
dialog h2 {
  font-size: 33px;
  overflow-wrap: anywhere;
}
.close {
  flex: none;
}
.picktop {
  padding: 23px 23px 12px;
  border-bottom: 1px solid var(--line);
}
.query {
  position: relative;
  margin: 18px 0 12px;
}
.query svg {
  position: absolute;
  left: 15px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--muted);
  pointer-events: none;
}
.query input {
  width: 100%;
  height: 46px;
  border: 1px solid #cdd1d9;
  border-radius: 8px;
  padding: 8px 16px 8px 44px;
}
input::placeholder {
  color: #717985;
}
.query input:focus {
  outline: 2px solid #de1024;
  outline-offset: 1px;
}
.filterline {
  gap: 9px;
  margin: 11px 0;
}
select {
  min-width: 0;
  background: white;
  font-size: 14px;
  font-weight: 700;
  padding: 8px 10px;
  border: 1px solid #d5dbe3;
  border-radius: 8px;
  flex: 1;
}
.hit {
  width: 100%;
  border-bottom: 1px solid #e8eaed;
  padding: 13px 24px;
  text-align: left;
  gap: 13px;
  background: white;
  min-height: 62px;
}
.hit:hover,
.hit.active {
  background: #f2f5f9;
  filter: none;
}
.hit:focus-visible {
  outline-offset: -3px;
}
.hit strong {
  display: block;
  font-size: 15px;
  overflow-wrap: anywhere;
}
.hit small,
.help {
  display: block;
  color: #606b79;
  font-size: 13px;
}
.hit div {
  flex: 1;
}
.hit .dot {
  width: 10px;
  height: 10px;
}
.tag {
  font-size: 12px;
  color: #b70c1b;
  font-weight: 700;
}
.noresults {
  padding: 35px 25px;
  color: #3c4652;
  text-align: center;
}
.pane {
  overflow: auto;
  max-height: 49vh;
  max-height: 49dvh;
  overscroll-behavior: contain;
}
.showmore {
  display: block;
  margin: 18px auto;
}
.picker[open] {
  display: flex;
  flex-direction: column;
}
.pickbottom {
  border-top: 1px solid #dedfe5;
  background: #f8f9fa;
  padding: 13px 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}
.pickbottom .plain {
  font-size: 13px;
}
.entry {
  padding: 23px;
}
.entry .help {
  margin: 12px 0;
}
.entrygrid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.entry label {
  display: block;
  font-size: 14px;
  font-weight: 700;
}
.entry input {
  width: 100%;
  margin-top: 4px;
  font-size: 16px;
  font-weight: 400;
  border: 1px solid #cfd4db;
  background: white;
  border-radius: 7px;
  padding: 9px;
}
.wide {
  grid-column: 1/-1;
}
.entrybtns {
  justify-content: flex-end;
  margin-top: 20px;
}
.sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
[hidden] {
  display: none !important;
}
@media (max-width: 950px) {
  .card {
    padding: 21px 22px;
    min-height: 194px;
  }
  .chip {
    width: 31%;
    right: 4%;
  }
  .cardbuttons {
    gap: 10px;
  }
  .cardbuttons .btn {
    padding: 8px 10px;
  }
  .cards.four {
    grid-template-columns: repeat(2, 1fr);
  }
  .cards.more .card {
    min-height: 180px;
  }
  .cards.more .brandCPU h2 {
    font-size: 30px;
  }
  .cards.more .chip {
    opacity: 0.32;
  }
  .cards.more .sub {
    font-size: 13px;
  }
  th,
  td {
    padding: 12px 16px;
  }
  thead th:first-child {
    width: 22%;
  }
  .presets {
    align-items: flex-start;
  }
  .presets > span {
    padding-top: 6px;
  }
  .logo span {
    display: none;
  }
  .titleblock p {
    max-width: 50ch;
  }
  .cards.more .store {
    font-size: 12px;
  }
  .cards.more .cardbuttons .btn {
    min-height: 32px;
  }
}
@media (max-width: 730px) {
  .wrap,
  main {
    width: 94%;
  }
  .wrap {
    height: 60px;
  }
  .logo img {
    width: 98px;
  }
  nav {
    gap: 14px;
  }
  nav a,
  .btn {
    font-size: 13px;
  }
  .actions .primary {
    min-height: 40px;
    padding: 11px 14px;
  }
  .titleblock {
    flex-wrap: wrap;
    margin: 21px 0 16px;
    gap: 14px;
  }
  h1 {
    font-size: 43px;
  }
  .titleblock p {
    font-size: 14px;
    max-width: none;
  }
  .titleblock .quiet {
    padding: 8px;
  }
  .actions {
    flex-direction: row-reverse;
    gap: 8px;
  }
  .cards {
    gap: 8px;
  }
  .cards.three {
    grid-template-columns: 1fr 1fr;
  }
  .cards.three .card:last-of-type {
    grid-column: 1/-1;
    min-height: 120px;
  }
  .card,
  .cards.more .card {
    padding: 18px 15px 15px;
    min-height: 180px;
    border-radius: 11px;
  }
  .itemcap,
  .cards.more .itemcap {
    font-size: 11px;
  }
  .itemcap .kind {
    display: none;
  }
  .chip,
  .cards.more .chip {
    width: 80px;
    right: -7%;
    top: -9px;
    height: 100px;
    opacity: 0.22;
  }
  .brandCPU,
  .cards.more .brandCPU {
    max-width: 100%;
    margin-bottom: 14px;
  }
  .brandCPU h2,
  .cards.more .brandCPU h2 {
    font-size: clamp(23px, 5vw, 32px);
    margin: 12px 0 6px;
  }
  .brandCPU h2.long,
  .cards.more .brandCPU h2.long {
    font-size: 21px;
  }
  .sub {
    font-size: 13px;
  }
  .versus {
    font-size: 14px;
    width: 30px;
    height: 30px;
    border-width: 2px;
    top: 45%;
  }
  .cardbuttons,
  .cards.more .cardbuttons {
    gap: 9px;
    flex-wrap: wrap;
  }
  .cardbuttons .btn {
    min-height: 34px;
  }
  .remove {
    top: 8px;
    right: 8px;
    width: 28px;
    height: 28px;
  }
  .presets {
    display: block;
    padding: 14px 0 17px;
  }
  .presets > span {
    display: block;
    margin-bottom: 7px;
    padding: 0;
  }
  .presetbuttons {
    gap: 6px;
    flex-wrap: nowrap;
    overflow-x: auto;
    padding: 3px 1px 6px;
    scrollbar-width: thin;
  }
  .preset {
    font-size: 12px;
    padding: 6px 10px;
  }
  .specbox > .line {
    padding: 16px;
  }
  .line h2 {
    font-size: 19px;
  }
  .toggle {
    font-size: 13px;
    gap: 6px;
  }
  table {
    font-size: 14px;
  }
  th,
  td {
    padding: 11px 10px;
  }
  .num {
    font-size: 16px;
  }
  thead th:first-child {
    width: 26%;
  }
  .namehead {
    gap: 6px;
  }
  .toolrow {
    flex-wrap: wrap;
  }
  .tip {
    padding: 14px 15px;
  }
  .tip p {
    font-size: 14px;
  }
  .tip svg {
    display: none;
  }
  .toolrow .btn {
    min-height: 39px;
  }
  .hit {
    padding: 12px 15px;
    gap: 9px;
  }
  .picktop {
    padding: 16px 16px 10px;
  }
  .pickbottom {
    padding: 12px 16px;
  }
  .pane {
    max-height: 51dvh;
  }
  .hit .tag {
    display: none;
  }
  dialog h2 {
    font-size: 28px;
  }
  table.multi,
  table.multi tbody,
  table.multi td,
  table.multi th {
    display: block;
    width: 100%;
  }
  table.multi thead {
    display: none;
  }
  table.multi tr {
    display: grid;
    grid-template-columns: 1fr 1fr;
    padding: 12px 16px;
    gap: 10px 20px;
    border-top: 1px solid var(--line);
  }
  table.multi td,
  table.multi th {
    border: 0;
    padding: 0;
  }
  table.multi th {
    grid-column: 1/-1;
    font-weight: 700;
    font-size: 14px;
  }
  table.multi .group {
    background: #f4f6f9;
  }
  table.multi .group:first-child {
    display: none;
  }
  td .mobile {
    display: none;
  }
  table.multi .mobile {
    display: flex;
    gap: 5px;
    align-items: center;
    color: #596473;
    font-size: 12px;
    font-weight: 400;
    margin-bottom: 3px;
  }
  table.multi .mobile .dot {
    width: 6px;
    height: 6px;
  }
}
@media (max-width: 515px) {
  .wrap,
  main {
    width: 93%;
  }
  .logo img {
    width: 83px;
  }
  nav {
    gap: 12px;
  }
  nav a,
  .btn {
    font-size: 12px;
  }
  nav .black {
    padding: 9px 11px;
    min-height: 35px;
  }
  nav a svg {
    display: none;
  }
  .titleblock {
    position: relative;
    display: block;
    margin-top: 19px;
  }
  h1 {
    font-size: 36px;
  }
  .titleblock p {
    font-size: 14px;
    margin-top: 12px;
    max-width: 43ch;
  }
  .actions {
    position: absolute;
    right: 0;
    top: 0;
    flex-direction: row;
  }
  .actions .quiet {
    font-size: 0;
    width: 29px;
    gap: 0;
    padding: 4px;
  }
  .actions .primary {
    padding: 9px 11px;
    min-height: 36px;
    gap: 4px;
  }
  .actions .primary svg {
    width: 16px;
  }
  .card,
  .cards.more .card {
    min-height: 174px;
    padding: 15px 13px;
  }
  .sub {
    font-size: 12px;
  }
  .cardbuttons,
  .cards.more .cardbuttons {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }
  .cardbuttons .store {
    line-height: 18px;
  }
  .cards .card .sub {
    min-height: 35px;
  }
  .cards .card .brandCPU {
    margin-bottom: 8px;
  }
  .store {
    font-size: 12px;
    justify-content: center;
  }
  .cardbuttons .btn {
    font-size: 12px;
  }
  .versus {
    display: none;
  }
  .line h2 {
    font-size: 18px;
  }
  .specbox > .line {
    padding: 14px 10px;
  }
  .toggle input {
    width: 31px;
    height: 18px;
    padding: 3px;
  }
  .toggle input:before {
    width: 12px;
    height: 12px;
  }
  .toggle input:checked:before {
    transform: translateX(13px);
  }
  .toggle {
    font-size: 12px;
  }
  th,
  td {
    font-size: 13px;
    padding: 11px 8px;
  }
  .val small {
    font-size: 11px;
  }
  tr.refs td a {
    font-size: 12px;
  }
  .namehead .dot {
    display: none;
  }
  .pickbottom .help {
    display: none;
  }
  .entrygrid {
    gap: 9px;
  }
  .entry {
    padding: 16px;
  }
  .entry label {
    font-size: 13px;
  }
  .filterline select {
    font-size: 13px;
  }
  .hit small {
    font-size: 12px;
  }
  .hit strong {
    font-size: 14px;
  }
  .titleblock .primary:disabled {
    display: none;
  }
}
@media (max-width: 373px) {
  h1 {
    font-size: 30px;
  }
  .actions {
    top: -3px;
  }
  .actions .primary {
    padding: 9px 7px;
  }
  .actions {
    gap: 3px;
  }
  nav a {
    font-size: 11px;
  }
  nav {
    gap: 8px;
  }
  .logo img {
    width: 75px;
  }
  .line h2 {
    font-size: 16px;
  }
  .toggle {
    font-size: 11px;
  }
  .card,
  .cards.more .card {
    padding: 14px 10px;
  }
  .cardbuttons .btn {
    font-size: 12px;
  }
  .brandCPU h2,
  .cards.more .brandCPU h2 {
    font-size: 21px;
  }
  th,
  td {
    padding: 10px 6px;
    font-size: 12px;
  }
}
@media print {
  :host {
    background: white;
    print-color-adjust: exact;
    -webkit-print-color-adjust: exact;
  }
  .cards .card {
    min-height: 125px;
    padding: 12px;
  }
  .brandCPU h2 {
    font-size: 27px;
  }
  .actions,
  .presets,
  .toolrow button,
  .toggle,
  .cardbuttons,
  .remove,
  .notes,
  dialog,
  nav {
    display: none !important;
  }
  tr,
  .card,
  .tip {
    break-inside: avoid;
  }
  .wrap {
    height: 54px;
  }
  .logo img {
    width: 90px;
  }
  main,
  .wrap {
    width: 100%;
  }
  .titleblock {
    margin: 12px 0;
  }
  h1 {
    font-size: 29px;
  }
  th,
  td {
    font-size: 12px;
    padding: 6px 10px;
  }
  .tip {
    margin: 10px 0;
  }
  table.multi thead {
    display: table-header-group;
  }
  .specbox {
    margin-top: 12px;
  }
  .specbox > .line {
    padding: 10px;
  }
  .track {
    display: none;
  }
}
@media print {
  @page {
    size: A4;
    margin: 10mm 12mm;
  }
  :host {
    font-size: 12px;
  }
  .cards.more {
    display: grid;
    grid-template-columns: repeat(var(--n), minmax(0, 1fr));
  }
  .cards .card,
  .cards.more .card {
    padding: 12px;
    min-height: 95px;
  }
  .cards .brandCPU,
  .cards.more .brandCPU {
    margin-bottom: 0;
    max-width: 100%;
  }
  .cards .brandCPU h2,
  .cards.more .brandCPU h2,
  .cards .brandCPU h2.long,
  .cards.more .brandCPU h2.long {
    font-size: 22px;
    line-height: 1.1;
    margin: 4px 0;
  }
  .sub,
  .cards.more .sub,
  .titleblock p {
    font-size: 12px;
  }
  .cards .chip {
    opacity: 0.17;
  }
  .cardbuttons,
  .actions,
  .presets,
  footer,
  .toolrow .btn {
    display: none !important;
  }
  .titleblock {
    margin: 7px 0;
  }
  .titleblock p {
    max-width: 100%;
    margin: 5px 0 0;
  }
  .wrap {
    height: 44px;
  }
  th,
  td {
    font-size: 11px;
    line-height: 1.24;
    padding: 5px 8px;
  }
  .val small {
    font-size: 10px;
    margin: 0;
  }
  .num {
    font-size: 12px;
  }
  .tip {
    padding: 7px 10px;
    margin: 9px 0;
  }
  .tip p,
  .caption {
    font-size: 11px;
    margin-top: 1px;
  }
  .toolrow {
    margin: 0;
  }
  .specbox > .line {
    padding: 7px 10px;
  }
  .line h2 {
    font-size: 16px;
  }
  .card:after {
    display: none;
  }
  .refs a svg {
    display: none;
  }
  tr.refs td a {
    font-size: 11px;
  }
  .caption {
    max-width: none;
  }
  .specbox {
    margin-top: 7px;
  }
  .cards .card .sub {
    min-height: 0;
  }
}
/* Benchmarks in the offline comparison */
.bench {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 17px 24px;
  background: #fff;
  border: 1px solid #dfe3e9;
  border-radius: 14px;
  margin: 0 0 16px;
}
.verdict {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}
.verdict .badge {
  display: grid;
  place-items: center;
  width: 43px;
  height: 43px;
  color: #05734e;
  border-radius: 50%;
  background: #e3f7ee;
  flex: none;
}
.verdict .badge svg {
  width: 23px;
  height: 23px;
}
.verdict .badge.muted {
  background: #eef1f6;
  color: #5d6775;
}
.kicker {
  font-size: 11px;
  letter-spacing: 1.3px;
  text-transform: uppercase;
  font-weight: 700;
  color: #586370;
  line-height: 1.4;
  margin: 0 0 3px;
}
#blurb {
  font-size: 18px;
  letter-spacing: -0.35px;
  line-height: 1.35;
  overflow-wrap: anywhere;
  text-wrap: pretty;
  color: #232934;
}
#blurb b {
  color: #046849;
  font-size: 1.1em;
  white-space: nowrap;
}
#blurb .moregaps {
  display: block;
  font-size: 14px;
  font-weight: 400;
  margin-top: 3px;
  letter-spacing: 0;
}
#blurb .moregaps b {
  font-size: 1.06em;
}
.bench-note {
  color: #535f6e;
  font-size: 13px;
  line-height: 1.35;
  margin: 4px 0 0;
  overflow-wrap: anywhere;
}
.bench-note:empty {
  display: none;
}
.bmode {
  display: flex;
  padding: 4px;
  background: #edf0f4;
  border-radius: 10px;
  gap: 3px;
  flex: none;
}
.bmode button {
  background: transparent;
  border-radius: 7px;
  padding: 10px 13px;
  font-size: 13px;
  font-weight: 700;
  color: #414c59;
  line-height: 1.2;
  white-space: nowrap;
}
.bmode button[aria-pressed="true"] {
  background: #181d27;
  color: white;
  box-shadow: 0 1px 3px #14182120;
}
.bmode button:not([aria-pressed="true"]):hover {
  background: white;
}
.benchscore th small,
.benchscore .vpts {
  display: block;
  color: #556172;
  font-size: 12px;
  font-weight: 400;
  margin-top: 3px;
}
.benchscore .vpts {
  display: inline;
}
.benchscore td,
.benchscore th {
  background: #fff;
  vertical-align: middle;
}
.benchscore td a {
  color: inherit;
  font-weight: 700;
  font-size: 18px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  text-decoration: none;
  font-variant-numeric: tabular-nums;
}
.benchscore td a:hover {
  text-decoration: underline;
}
.benchscore a svg {
  width: 13px;
  height: 13px;
  color: #617080;
}
.benchscore .pbar {
  max-width: 245px;
  height: 6px;
  background: #e9edf2;
  border-radius: 4px;
  overflow: hidden;
  margin: 7px 0 2px;
}
.benchscore .pbar i {
  background: #8692a4;
  height: 100%;
  display: block;
  border-radius: inherit;
}
.benchscore td.topscore .pbar i {
  background: #0a9164;
}
.benchscore td.topscore a {
  color: #046849;
}
.benchscore .missing {
  font-size: 13px;
}
#spec tr.group.compute {
  display: none;
}
#spec.multi .benchscore .mobile {
  overflow-wrap: anywhere;
}
.printMode {
  display: none;
}
@media (max-width: 950px) {
  .bench {
    padding: 15px 16px;
    gap: 12px;
  }
  .verdict {
    gap: 10px;
  }
  .bmode button {
    padding: 10px;
  }
  #blurb {
    font-size: 16px;
  }
  .verdict .badge {
    width: 36px;
    height: 36px;
  }
  .verdict .badge svg {
    width: 20px;
    height: 20px;
  }
}
@media (max-width: 730px) {
  .bench {
    flex-direction: column-reverse;
    align-items: stretch;
    gap: 13px;
    padding: 13px 15px 16px;
    margin-bottom: 12px;
  }
  .bmode button {
    flex: 1;
    font-size: 13px;
    padding: 9px;
  }
  .verdict {
    align-items: flex-start;
    gap: 10px;
  }
  .verdict .badge {
    margin-top: 3px;
    width: 32px;
    height: 32px;
  }
  .kicker {
    font-size: 10px;
    letter-spacing: 1.1px;
  }
  .benchscore td a {
    font-size: 16px;
  }
  .benchscore th small {
    font-size: 11px;
  }
  .benchscore .vpts {
    font-size: 11px;
  }
  #blurb .moregaps {
    font-size: 13px;
    line-height: 1.55;
  }
  #spec.multi .benchscore th small {
    display: inline;
    margin-left: 8px;
  }
  #spec.multi tr.benchscore {
    background: #fff;
  }
}
@media (max-width: 515px) {
  .bench {
    padding: 10px 10px 15px;
  }
  .verdict .badge {
    display: none;
  }
  .verdict {
    padding: 0 3px;
  }
  .verdict > div:last-child {
    width: 100%;
  }
  #blurb {
    font-size: 16px;
    line-height: 1.4;
  }
  .benchscore td a {
    font-size: 15px;
  }
  .benchscore .pbar {
    height: 5px;
  }
  .benchscore .missing {
    font-size: 12px;
  }
  .benchscore:not(.multi) th[scope="row"] {
    font-size: 11px;
  }
  #spec.multi tr.benchscore th[scope="row"] {
    font-size: 14px;
  }
  .benchscore th small {
    font-size: 10px;
  }
}
@media (max-width: 365px) {
  .benchscore .vpts {
    display: none;
  }
  .benchscore:not(.multi) th[scope="row"] {
    font-size: 10px;
  }
  #blurb {
    font-size: 15px;
  }
}
@media print {
  .bench {
    display: block;
    padding: 9px 12px;
    margin: 7px 0;
    break-inside: avoid;
  }
  .bmode,
  .verdict .badge {
    display: none;
  }
  .printMode {
    display: inline;
  }
  .kicker {
    font-size: 9px;
  }
  #blurb,
  #blurb .moregaps {
    display: inline;
    font-size: 13px;
    letter-spacing: 0;
  }
  #blurb .moregaps {
    margin-left: 6px;
  }
  .benchscore td a {
    font-size: 12px;
  }
  .benchscore th small,
  .benchscore .vpts,
  .bench-note {
    font-size: 10px;
  }
  .benchscore .pbar {
    height: 3px;
    margin-top: 3px;
  }
  .benchscore a svg {
    display: none;
  }
  .benchscore td {
    padding-top: 6px;
    padding-bottom: 6px;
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

.kicker a,
.caption a {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;
}
.kicker a:hover,
.caption a:hover {
  color: #c60812;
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
<svg aria-hidden="true" style="position:absolute;width:0;height:0" xmlns="http://www.w3.org/2000/svg">
<symbol id="arrow" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"></path></symbol>
<symbol id="swap" viewBox="0 0 24 24"><path d="M3 7h17l-4-4m5 14H4l4 4"></path></symbol>
<symbol id="plus" viewBox="0 0 24 24"><path d="M12 4v16M4 12h16"></path></symbol>
<symbol id="back" viewBox="0 0 24 24"><path d="M4 4v6h6M4 10a8.5 8.5 0 1 1 2 8"></path></symbol>
<symbol id="close" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"></path></symbol>
<symbol id="search" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"></circle><path d="M15 15l6 6"></path></symbol>
<symbol id="info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"></circle><path d="M12 11v6M12 7v.4"></path></symbol>
<symbol id="print" viewBox="0 0 24 24"><path d="M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11.5h1"></path></symbol>
<defs>
<linearGradient id="silver" x1="0" x2=".98" y1="0" y2=".83"><stop stop-color="#aab8c5"></stop><stop offset=".16" stop-color="#ebf0f6"></stop><stop offset=".45" stop-color="#bec8d0"></stop><stop offset=".68" stop-color="#94a2b2"></stop><stop offset=".93" stop-color="#d6dfe6"></stop><stop offset="1" stop-color="#b0bfcd"></stop></linearGradient>
<linearGradient id="base" x2="1" y2="1"><stop stop-color="#347570"></stop><stop offset=".45" stop-color="#124949"></stop><stop offset="1" stop-color="#17625b"></stop></linearGradient>
<linearGradient id="edge" x2="1" y2="0"><stop stop-color="#788695"></stop><stop offset=".55" stop-color="#39485d"></stop><stop offset=".8" stop-color="#b8ccd9"></stop><stop offset="1" stop-color="#63768a"></stop></linearGradient>
<pattern height="6" id="pads" patternUnits="userSpaceOnUse" width="6"><rect fill="#e1b879" height="3.2" rx=".5" width="2.3" x="1.9" y="1.5"></rect></pattern>
<pattern height="2" id="grain" patternUnits="userSpaceOnUse" width="2"><path d="M0 .4h2" stroke="#fff" stroke-opacity=".24" stroke-width=".45"></path></pattern>
<pattern height="7" id="mark" patternUnits="userSpaceOnUse" width="7"><path d="M0 1h2v3H0zM4 2h1v4H4zM2 5h5v1H2z" fill="#394450"></path></pattern>
</defs></svg><main>
<section class="titleblock"><div><h1>Compare CPUs</h1><p>Choose 2 to 4 processors from <strong id="count">456</strong> models by AMD and Intel. <a class="shopLink" href="/category/processors" rel="noopener noreferrer" target="_blank">Buy Processor<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"></path></svg></a> <a class="shopLink back" id="returnProduct">← Back to product</a></p></div>
<div class="actions"><button aria-label="Reset comparison" class="btn quiet" id="reset" title="Reset comparison"><svg><use href="#back"></use></svg>Reset</button><button class="btn primary" id="add"><svg><use href="#plus"></use></svg>Add CPU</button></div></section>
<p hidden class="matchHint" id="matchHint"></p>


<div aria-label="Selected processors" class="cards" id="cards"></div>
<div class="presets"><span>Quick comparisons</span><div class="presetbuttons" id="pairs"></div></div>
<section aria-label="CPU performance" class="bench">
<div class="verdict">
<div aria-hidden="true" class="badge" id="medal"></div>
<div aria-atomic="true" aria-live="polite"><div class="kicker"><span id="testName">Source: FPSHQ · Gaming score</span><span class="printMode" id="printMode"></span></div>
<h2 id="blurb"></h2><p class="bench-note" id="scoreNote"></p></div>
</div>
<div aria-label="Select a performance test" class="bmode" role="group">
<button aria-pressed="true" id="overall" type="button">Gaming score</button>
<button aria-pressed="false" id="thread" type="button">Blender 4.5</button>
</div>
</section>
<section class="specbox">
<div class="line"><h2>Specifications</h2><label class="toggle"><input id="diff" role="switch" type="checkbox"/>Differences only</label></div>
<table aria-label="Side-by-side CPU specifications" id="spec"></table>
</section>
<aside class="tip"><svg><use href="#info"></use></svg><div><strong id="tiptitle">Upgrade check</strong><p id="tipbody"></p></div></aside>
<div class="toolrow"><div class="caption">Source: <a href="https://fpshq.com/en/data/cpu-rating/" rel="noopener noreferrer" target="_blank">FPSHQ</a> · <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener noreferrer" target="_blank">CC BY 4.0</a>. Rendering results from <a href="https://opendata.blender.org/download/" rel="noopener noreferrer" target="_blank">Blender Open Data</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/" rel="noopener noreferrer" target="_blank">CC0 1.0</a>. GameX calculates the percentage gap. Actual gaming FPS can vary.</div><button class="btn outline" id="printBtn"><svg><use href="#print"></use></svg>Print / Save PDF</button></div><p class="printCredits">FPSHQ · CC BY 4.0 · fpshq.com/en/data/cpu-rating/ · creativecommons.org/licenses/by/4.0/<br/>Blender Open Data · CC0 · opendata.blender.org · GameX calculated the gaps and medians. 2 January 2027.</p>
<div aria-live="polite" class="sr" id="status" role="status"></div>
<footer class="notes"><details><summary>Data sources and coverage · 2 January 2027</summary>
<p><strong>Gaming score.</strong> Source: <a href="https://fpshq.com/en/data/cpu-rating/" rel="noopener noreferrer" target="_blank">FPSHQ CPU ranking</a>, version 2026.10.10 · <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener noreferrer" target="_blank">CC BY 4.0</a>. This file covers 456 CPUs. FPSHQ rates gaming performance in points. A percentage here compares scores. The FPS difference in your game may be smaller or larger.</p>
<p>Matched Blender results are available for 193 CPUs. All CPU runs use a single socket.</p>
<p><strong>Blender 4.5.</strong> <a href="https://opendata.blender.org/download/" rel="noopener noreferrer" target="_blank">Blender Open Data</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/" rel="noopener noreferrer" target="_blank">CC0 1.0</a> · 2 January 2027 snapshot. The score is the median of at least five complete runs in Blender 4.5.0. Each run adds the samples per minute for Monster, Junkshop and Classroom on one device. We match model names and keep the most common matching name for each backend. <a href="https://opendata.blender.org/about/#benchmark-score" rel="noopener noreferrer" target="_blank">Blender scoring guide</a>. Rendering speed depends on the renderer and hardware configuration.</p><p><strong>Performance gap.</strong> GameX divides the difference by the lower score, then multiplies by 100. Each gap uses the highest available score and one other selection. We omit missing results. A tie means the displayed scores match. The longest bar represents the best available result.</p><p><strong>Specifications.</strong> GameX has standardised model names and units, selected specification fields, matched products and added store details. We use individual product specifications to check selected details including dates and power ratings. A dash means a field is unavailable. Custom entries are temporary and carry no scores. Open the product link to check the exact version before buying.</p>
<p>GameX has calculated the percentages, added local store links and combined selected fields from these datasets. Model names are for identification. The sources do not endorse GameX.</p><details class="licenses"><summary>Font and icon licences</summary><pre id="notices" data-lenis-prevent=""></pre></details></details></footer>
</main><dialog data-lenis-prevent="" aria-labelledby="pTitle" class="picker" id="picker">
<div class="picktop"><div class="line"><h2 id="pTitle">Choose a CPU</h2><button aria-label="Close search" class="close" id="closeSearch"><svg><use href="#close"></use></svg></button></div>
<div class="query"><svg><use href="#search"></use></svg><input aria-label="Search CPU models" autocomplete="off" autofocus="" id="query" placeholder="Try 5600X, i5 12400F or AM5" spellcheck="false" type="search"/></div>
<div class="filterline"><select aria-label="Manufacturer" id="brand"><option value="">All brands</option><option>AMD</option><option>Intel</option></select><select aria-label="Processor type" id="segment"><option value="">All types</option><option>Desktop</option><option>Laptop</option><option value="custom">My entries</option></select></div>
<div aria-live="polite" class="counter" id="matches"></div></div>
<div class="pane" id="hits"></div>
<div class="pickbottom"><span class="help">Can’t find your model?</span><button class="plain" id="openCustom">Enter specs manually</button></div>
</dialog><dialog data-lenis-prevent="" aria-labelledby="customTitle" class="entry" id="custom">
<div class="line"><h2 id="customTitle">Enter your own CPU</h2><button aria-label="Close entry" class="close" id="closeEntry"><svg><use href="#close"></use></svg></button></div>
<p class="help">For a model missing from the list, enter its name and core count. Other fields are optional. Your entry stays in this session.</p>
<form id="entryForm"><div class="entrygrid">
<label class="wide">CPU name<input maxlength="60" name="model" placeholder="Brand and model" required=""/></label>
<label>Cores<input max="8192" min="1" name="cores" required="" step="1" type="number"/></label><label>Threads<input max="32768" min="1" name="threads" step="1" type="number"/></label>
<label>Base clock (GHz)<input max="25" min="0.001" name="base" step="0.001" type="number"/></label><label>Boost clock (GHz)<input max="25" min="0.001" name="boost" step="0.001" type="number"/></label>
<label>L3 cache (MB)<input max="65536" min="0.001" name="cache" step="0.001" type="number"/></label><label>TDP (W)<input max="10000" min="0.01" name="power" step="0.01" type="number"/></label>
<label>Socket<input maxlength="24" name="socket" placeholder="AM4"/></label><label>Memory<input maxlength="28" name="memory" placeholder="DDR4"/></label></div>
<p class="help" id="formError" role="alert" style="color:#bd0b23"></p>
<div class="entrybtns"><button class="btn quiet" id="backSearch" type="button">Back to search</button><button class="btn primary" type="submit">Use this CPU</button></div>
</form></dialog>
`;
