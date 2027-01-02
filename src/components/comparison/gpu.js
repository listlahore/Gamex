import data from "./gpu.json";
import { graphicsFor, comparisonPair } from "./selection";
import { view } from "./gpuView";
import { notices } from "./notices";

export function mount(root, listings) {
  // Only the fixed, local template is inserted here. Storefront content
  // is handled as text or escaped before rendering.
  root.innerHTML = view;
  root.getElementById("returnProduct").href = listings[0].url;
  root.getElementById("notices").textContent = notices;
  const hint = root.getElementById("matchHint");
  const $ = (id) => root.getElementById(id),
    qs = (sel, node = root) => node.querySelector(sel);
  const escapeHTML = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
  const e = escapeHTML,
    key = (s) =>
      String(s ?? "")
        .normalize("NFKD")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
  const number = (n, d = 2, min = 0) =>
    n.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: min });
  const gb = (r) =>
    r.memory >= 1
      ? number(r.memory) + " GB"
      : r.memory > 0
        ? r.memory >= 0.001
          ? number(Math.round(r.memory * 1000)) + " MB"
          : number(Math.round(r.memory * 1000000)) + " KB"
        : "";
  const link = (url, label, cl = "") =>
    '<a class="' +
    cl +
    '" href="' +
    e(url) +
    '" target="_blank" rel="noopener noreferrer">' +
    label +
    "</a>";

  const compact = (s) =>
    s.replace(/^(GeForce |Radeon (?=RX |R[579] )|Intel Arc (?=Arc ))/, "").replace(/(\d+) GB/g, "$1GB");
  const display = (r) => (r.custom ? r.name : compact(r.name));
  const brands = {
    NVIDIA:
      '<svg stroke="currentColor" fill="currentColor" stroke-width="0" role="img" viewBox="0 0 24 24" aria-hidden="true" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M8.948 8.798v-1.43a6.7 6.7 0 0 1 .424-.018c3.922-.124 6.493 3.374 6.493 3.374s-2.774 3.851-5.75 3.851c-.398 0-.787-.062-1.158-.185v-4.346c1.528.185 1.837.857 2.747 2.385l2.04-1.714s-1.492-1.952-4-1.952a6.016 6.016 0 0 0-.796.035m0-4.735v2.138l.424-.027c5.45-.185 9.01 4.47 9.01 4.47s-4.08 4.964-8.33 4.964c-.37 0-.733-.035-1.095-.097v1.325c.3.035.61.062.91.062 3.957 0 6.82-2.023 9.593-4.408.459.371 2.34 1.263 2.73 1.652-2.633 2.208-8.772 3.984-12.253 3.984-.335 0-.653-.018-.971-.053v1.864H24V4.063zm0 10.326v1.131c-3.657-.654-4.673-4.46-4.673-4.46s1.758-1.944 4.673-2.262v1.237H8.94c-1.528-.186-2.73 1.245-2.73 1.245s.68 2.412 2.739 3.11M2.456 10.9s2.164-3.197 6.5-3.533V6.201C4.153 6.59 0 10.653 0 10.653s2.35 6.802 8.948 7.42v-1.237c-4.84-.6-6.492-5.936-6.492-5.936z"></path></svg>',
    AMD: '<svg stroke="currentColor" fill="currentColor" stroke-width="0" role="img" viewBox="17.6 8.5 7 7" aria-hidden="true" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M18.324 9.137l1.559 1.56h2.556v2.557L24 14.814V9.137zM2 9.52l-2 4.96h1.309l.37-.982H3.9l.408.982h1.338L3.432 9.52zm4.209 0v4.955h1.238v-3.092l1.338 1.562h.188l1.338-1.556v3.091h1.238V9.52H10.47l-1.592 1.845L7.287 9.52zm6.283 0v4.96h2.057c1.979 0 2.88-1.046 2.88-2.472 0-1.36-.937-2.488-2.747-2.488zm1.237.91h.792c1.17 0 1.63.711 1.63 1.57 0 .728-.372 1.572-1.616 1.572h-.806zm-10.985.273l.791 1.932H2.008zm17.137.307l-1.604 1.603v2.25h2.246l1.604-1.607h-2.246z"></path></svg>',
    Intel:
      '<svg stroke="currentColor" fill="currentColor" stroke-width="0" role="img" viewBox="0 0 24 24" aria-hidden="true" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M20.42 7.345v9.18h1.651v-9.18zM0 7.475v1.737h1.737V7.474zm9.78.352v6.053c0 .513.044.945.13 1.292.087.34.235.618.44.828.203.21.475.359.803.451.334.093.754.136 1.255.136h.216v-1.533c-.24 0-.445-.012-.593-.037a.672.672 0 0 1-.39-.173.693.693 0 0 1-.173-.377 4.002 4.002 0 0 1-.037-.606v-2.182h1.193v-1.416h-1.193V7.827zm-3.505 2.312c-.396 0-.76.08-1.082.241-.327.161-.6.384-.822.668l-.087.117v-.902H2.658v6.256h1.639v-3.214c.018-.588.16-1.02.433-1.299.29-.297.642-.445 1.044-.445.476 0 .841.149 1.082.433.235.284.359.686.359 1.2v3.324h1.663V12.97c.006-.89-.229-1.595-.686-2.09-.458-.495-1.1-.742-1.917-.742zm10.065.006a3.252 3.252 0 0 0-2.306.946c-.29.29-.525.637-.692 1.033a3.145 3.145 0 0 0-.254 1.273c0 .452.08.878.241 1.274.161.395.39.742.674 1.032.284.29.637.526 1.045.693.408.173.86.26 1.342.26 1.397 0 2.262-.637 2.782-1.23l-1.187-.904c-.248.297-.841.699-1.583.699-.464 0-.847-.105-1.138-.321a1.588 1.588 0 0 1-.593-.872l-.019-.056h4.915v-.587c0-.451-.08-.872-.235-1.267a3.393 3.393 0 0 0-.661-1.033 3.013 3.013 0 0 0-1.02-.692 3.345 3.345 0 0 0-1.311-.248zm-16.297.118v6.256h1.651v-6.256zm16.278 1.286c1.132 0 1.664.797 1.664 1.255l-3.32.006c0-.458.525-1.255 1.656-1.261zm7.073 3.814a.606.606 0 0 0-.606.606.606.606 0 0 0 .606.606.606.606 0 0 0 .606-.606.606.606 0 0 0-.606-.606zm-.008.105a.5.5 0 0 1 .002 0 .5.5 0 0 1 .5.501.5.5 0 0 1-.5.5.5.5 0 0 1-.5-.5.5.5 0 0 1 .498-.5zm-.233.155v.699h.13v-.285h.093l.173.285h.136l-.18-.297a.191.191 0 0 0 .118-.056c.03-.03.05-.074.05-.136 0-.068-.02-.117-.063-.154-.037-.038-.105-.056-.185-.056zm.13.099h.154c.019 0 .037.006.056.012a.064.064 0 0 1 .037.031c.013.013.012.031.012.056a.124.124 0 0 1-.012.055.164.164 0 0 1-.037.031c-.019.006-.037.013-.056.013h-.154Z"></path></svg>',
    Apple:
      '<svg stroke="currentColor" fill="currentColor" stroke-width="0" role="img" viewBox="0 0 24 24" aria-hidden="true" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"></path></svg>',
  };
  const palette = ["#83cb23", "#ff4147", "#3796fd", "#d888ff", "#ffbb46", "#13c9bd"];
  const brandColor = (r) => ({ NVIDIA: 0, AMD: 1, Intel: 2, Apple: 5 })[r.brand] ?? 3;
  const dot = '<span class="dot" aria-hidden="true"></span>';
  const mark = (r) =>
    '<span class="brandIcon" data-make="' +
    e(r.brand) +
    '" aria-hidden="true">' +
    (Object.hasOwn(brands, r.brand)
      ? brands[r.brand]
      : '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-gpu" aria-hidden="true"><path d="M2 17h18a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H2"></path><path d="M2 21V3"></path><path d="M7 17v3a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-3"></path><circle cx="16" cy="11" r="2"></circle><circle cx="8" cy="11" r="2"></circle></svg>') +
    "</span>";
  const tags = (r) =>
    [
      r.ram === "System Shared" ? "Shared memory" : [gb(r), r.ram].filter(Boolean).join(" "),
      r.power ? r.power + " W" : null,
    ].filter(Boolean);
  const fps = (r) => Boolean(r.game?.some(Boolean));
  function prep(r, index) {
    r.slot = index;
    r.full = key(r.name).startsWith(key(r.brand)) || r.custom ? r.name : r.brand + " " + r.name;
    r.simple = key(display(r));
    r.alias = key(display(r).replace(/\s+\d+GB\b/i, ""));
    r.info = [r.full, gb(r), r.ram, r.chip, r.arch, r.year].filter(Boolean).join(" ");
    r.words = key(r.info);
    r.product = null;
    r.weight =
      (r.custom ? 9000 : 0) +
      (fps(r) ? 3000 : 0) +
      (r.render ? 600 : 0) +
      (r.form === "Desktop" ? 200 : 0) +
      (r.score || 0) / 100;
    return r;
  }
  const all = data.rows.map((a, i) => prep(Object.fromEntries(data.fields.map((f, n) => [f, a[n]])), i));
  const presets = [
    ["4070 vs 7800 XT", "GeForce RTX 4070", "Radeon RX 7800 XT"],
    ["3060 Ti vs 3070", "GeForce RTX 3060 Ti", "GeForce RTX 3070"],
    ["3060 vs 3060 Ti", "GeForce RTX 3060 12 GB", "GeForce RTX 3060 Ti"],
    ["3070 vs 6700 XT", "GeForce RTX 3070", "Radeon RX 6700 XT"],
    ["5070 Ti vs 9070 XT", "GeForce RTX 5070 Ti", "Radeon RX 9070 XT"],
  ].map(([name, a, b]) => ({ name, cards: [a, b].map((x) => all.find((r) => r.name === x)) }));
  const labels = ["Score", "1080p", "1440p", "4K", "Blender"];
  for (const listing of listings) {
    for (const gpu of graphicsFor(listing.name, all)) {
      if (gpu.product) continue;
      gpu.product = listing;
      gpu.weight += 5000;
    }
  }
  const models = graphicsFor(listings[0].name, all);
  const initial = comparisonPair(models, all, presets[0].cards);
  if (models.length === 2) {
    hint.textContent =
      "This listing offers Super and Ti variants. Both are shown below. Choose the exact model when ordering.";
    hint.hidden = false;
  }
  if (!initial.length) {
    const item = prep({ custom: true, brand: "Custom", name: listings[0].name }, -1);
    item.product = listings[0];
    initial.push(item, presets[0].cards[0]);
    hint.textContent = "There is no verified score for this listing. Use Change to choose the exact GPU.";
    hint.hidden = false;
  }
  let chosen = [...initial],
    mode = 0,
    pickIndex = 0,
    results = [],
    limit = 40,
    active = -1;
  const accent = (r) => r.color || palette[brandColor(r)];
  const style = (r) => 'style="--tone:' + accent(r) + '"';
  function colorize() {
    const used = new Set(),
      reserved = new Set(chosen.map(brandColor));
    for (const r of chosen) {
      let k = brandColor(r);
      if (used.has(k)) k = [2, 1, 0, 3, 5, 4].find((j) => !reserved.has(j) && !used.has(j));
      used.add(k);
      r.color = palette[k];
    }
  }
  function picture(r) {
    if (r.product?.photo && !r.photoFailed) {
      const cdn = "https://res.cloudinary.com/rgwaztmm/image/upload/";
      const optimized = r.product.photo.replace(
        cdn + "v",
        cdn + "e_trim:1/c_limit,w_540,h_440,q_auto:best,f_webp/v",
      );
      return (
        '<img draggable="false" src="' +
        e(optimized) +
        '" alt="' +
        e(r.full + " graphics card") +
        '" class="photo">'
      );
    }
    return (
      '<div class="chip" aria-hidden="true"><div class="contacts"><div class="wafer"><div class="die">' +
      mark(r) +
      "<span>" +
      e((r.chip || r.brand || "GPU").slice(0, 13)) +
      "</span></div></div></div></div>"
    );
  }
  // Fall back to the actual product image, then to the neutral GPU artwork.
  $("cards").addEventListener(
    "error",
    (event) => {
      const img = event.target;
      if (img.tagName !== "IMG") return;
      const index = Array.from($("cards").querySelectorAll("article")).indexOf(img.closest("article"));
      const r = chosen[index];
      if (!r?.product) return;
      if (img.getAttribute("src") !== r.product.photo) img.src = r.product.photo;
      else {
        r.photoFailed = true;
        img.parentElement.innerHTML = picture(r);
      }
    },
    true,
  );
  function card(r, i) {
    const name = display(r),
      parts = tags(r);
    const meta = parts.length
      ? parts.map((t) => e(t).replace(/(\d) (GB|W)\b/g, "$1$2")).join('<span class="sep">·</span>')
      : e(r.arch || r.chip || r.year || "Custom entry");
    const ref = r.product
      ? link(
          r.product.url,
          '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shopping-bag" aria-hidden="true"><path d="M16 10a4 4 0 0 1-8 0"></path><path d="M3.103 6.034h17.794"></path><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"></path></svg> <span>View on GameX</span>',
          "cardlink",
        )
      : r.source
        ? link(
            r.source,
            '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-book-open" aria-hidden="true"><path d="M12 5v16"></path><path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"></path></svg> <span>GPU specs</span>',
            "cardlink",
          )
        : "";
    const remove =
      chosen.length > 2
        ? '<button class="remove" data-remove="' +
          i +
          '" aria-label="Remove ' +
          e(name) +
          '"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>'
        : "";
    return (
      '<article class="gpu" ' +
      style(r) +
      ' aria-label="' +
      e(r.full) +
      '"><div class="gfx">' +
      picture(r) +
      "</div>" +
      '<div class="identity"><div class="brand">' +
      mark(r) +
      (r.brand === "Intel" ? '<span class="sr">Intel</span>' : e(r.brand)) +
      (r.arch ? '<span class="architecture">' + e(r.arch) + "</span>" : "") +
      "</div>" +
      '<h2 class="' +
      (name.length > 20 ? "tiny" : name.length > 12 ? "long" : "") +
      '">' +
      e(name) +
      '</h2><div class="summary">' +
      meta +
      "</div></div>" +
      '<div class="cardtools"><button class="btn change" data-pick="' +
      i +
      '" aria-label="Change ' +
      e(name) +
      '" aria-haspopup="dialog"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-refresh-cw" aria-hidden="true"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path><path d="M21 3v5h-5"></path><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path><path d="M8 16H3v5"></path></svg> Change</button>' +
      ref +
      "</div>" +
      remove +
      "</article>"
    );
  }
  function render() {
    colorize();
    const n = chosen.length;
    $("count").textContent = number(data.rows.length);
    $("cards").dataset.n = n;
    $("cards").innerHTML =
      chosen.map(card).join("") + (n === 2 ? '<span class="vs" aria-hidden="true">VS</span>' : "");
    $("add").disabled = n === 4;
    $("add").title =
      n === 4 ? "You can compare four GPUs at once. Remove one to add another." : "Add a graphics card";
    $("pairs").innerHTML = presets
      .map(
        (t, i) =>
          '<button data-pair="' +
          i +
          '" aria-pressed="' +
          (n === 2 && chosen.every((r) => t.cards.includes(r))) +
          '">' +
          e(t.name) +
          "</button>",
      )
      .join("");
    perf();
    specs();
    advice();
    $("status").textContent = "Comparing " + chosen.map((a) => a.full).join(", ");
  }
  function value(r, m) {
    return m === 0 ? r.score : m === 4 ? r.render : r.game?.[m - 1]?.[0];
  }
  function scoresFor(list, m) {
    return list
      .map((r) => ({ r, v: value(r, m) }))
      .filter((z) => z.v > 0)
      .sort((a, b) => b.v - a.v);
  }
  function gap(high, low) {
    const pct = ((high - low) * 100) / low;
    return pct > 0 && pct < 0.05 ? "&lt;0.1%" : number(pct, 1, 1) + "%";
  }
  const label = (r) => e(display(r));
  function verdict(rows, metric) {
    const leader = rows[0].v,
      leaders = rows.filter((x) => x.v === leader),
      others = rows.slice(leaders.length);
    const what =
      metric === "estimate"
        ? "more estimated FPS"
        : metric === "fps"
          ? "more FPS"
          : metric === "render"
            ? "higher render score"
            : "higher score";
    const topNames = leaders.map((z) => label(z.r)).join(" &amp; ");
    if (!others.length) return topNames + " are tied <b>0% gap</b>";
    if (leaders.length === 1 && rows.length === 2)
      return (
        topNames +
        (metric === "estimate" ? " has " : metric === "fps" ? " averages " : " has a ") +
        "<b>" +
        gap(leader, rows[1].v) +
        " " +
        what +
        "</b> than " +
        label(rows[1].r)
      );
    return (
      topNames +
      (leaders.length > 1 ? " tie for first" : " leads") +
      '<span class="gaps">' +
      others.map(({ r, v }) => "<b>+" + gap(leader, v) + "</b> vs " + label(r)).join(" &nbsp;·&nbsp; ") +
      "</span>"
    );
  }
  const rankSource = link("https://fpshq.com/en/data/gpu-rating/", "FPSHQ");
  const gameSource = link("https://fpshq.com/games/cyberpunk-2077/", "FPSHQ");
  const license = link("https://creativecommons.org/licenses/by/4.0/", "CC BY 4.0");
  const blenderSource = link("https://opendata.blender.org/download/", "Blender Open Data");
  function perf() {
    const rows = scoresFor(chosen, mode),
      enough = rows.length >= 2;
    const missing = chosen.filter((r) => !rows.some((z) => z.r === r));
    const game = mode > 0 && mode < 4,
      rendering = mode === 4;
    const predicted = game && rows.some(({ r }) => r.game[mode - 1][1] === "prediction");
    const measured = game && rows.some(({ r }) => r.game[mode - 1][1] === "benchmark");
    const mixed = predicted && measured;
    const metric = rendering ? "render" : game ? (predicted ? "estimate" : "fps") : "score";
    for (const b of $("modes").children) b.setAttribute("aria-pressed", String(+b.dataset.mode === mode));
    $("kind").textContent = rendering
      ? "Blender 4.5 · Rendering"
      : game
        ? "Cyberpunk 2077 · " +
          labels[mode] +
          " · High" +
          (mixed ? "" : predicted ? " · Estimates" : measured ? " · Measured" : "")
        : "Gaming performance · FPSHQ score";
    $("medal").innerHTML =
      enough && !mixed
        ? '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trophy" aria-hidden="true"><path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"></path><path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"></path><path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"></path><path d="M4 22h16"></path><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"></path><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"></path></svg>'
        : '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-info" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>';
    $("medal").classList.toggle("neutral", !enough || mixed);
    $("winner").innerHTML = !enough
      ? mode === 0
        ? "No shared gaming score"
        : rendering
          ? "No shared Blender result"
          : "No shared FPS result at " + labels[mode]
      : mixed
        ? "Measured and estimated FPS shown separately"
        : verdict(rows, metric);
    if (enough) {
      const best = rows[0].v;
      $("barChart").innerHTML = chosen
        .map((r) => {
          const v = value(r, mode),
            measuredRow = game && r.game?.[mode - 1]?.[1] === "benchmark";
          const amount = v ? number(v, rendering ? 2 : 0) : "";
          const hint = !v
            ? ""
            : rendering
              ? r.runs + " Blender runs · " + r.backend
              : game
                ? measuredRow
                  ? "Measured result"
                  : "Model estimate"
                : "FPSHQ Bench Score";
          const unit = rendering ? "pts" : game ? "FPS" : "pts";
          const extra = game && v ? (measuredRow ? "Measured" : "Estimate") : "";
          return (
            '<div class="chartrow" ' +
            style(r) +
            '><span class="chartname">' +
            dot +
            label(r) +
            '</span><div class="track" aria-hidden="true">' +
            (v ? '<span style="width:' + (100 * v) / best + '%"></span>' : "") +
            "</div>" +
            (v
              ? '<span class="score" title="' +
                e(hint) +
                '">' +
                amount +
                " <small>" +
                unit +
                "</small>" +
                (mixed ? '<small class="sourceFlag">' + extra + "</small>" : "") +
                "</span>"
              : '<small class="unknown">No result</small>') +
            "</div>"
          );
        })
        .join("");
    } else $("barChart").innerHTML = "";
    let source = rendering
      ? "Source: " +
        blenderSource +
        " · CC0 · Median samples/min · " +
        chosen
          .filter((r) => r.render)
          .map((r) => label(r) + " · " + e(r.backend) + " (" + number(r.runs) + " runs)")
          .join(" / ")
      : game
        ? "Source: " + gameSource + " · " + license + " · Ryzen 7 7800X3D · High preset"
        : "Source: " +
          rankSource +
          " · " +
          license +
          " · Relative scores. GameX calculates the percentage gap.";
    const messages = [];
    if (!enough) {
      let alt = [0, 4, 1, 2, 3].find((j) => j !== mode && scoresFor(chosen, j).length >= 2);
      if (alt !== undefined)
        messages.push(
          '<button class="try" data-try="' + alt + '">Compare ' + labels[alt] + " instead</button>",
        );
      else messages.push("Choose another model or compare the specifications below.");
    } else if (missing.length) messages.push("No result for " + missing.map(label).join(", ") + ".");
    if (mixed) messages.push("A direct percentage requires the same type of result.");
    if (game && enough) {
      const ranges = rows.filter(({ r }) => r.game[mode - 1][3]);
      if (ranges.length)
        messages.push(
          "Estimated ranges in FPS: " +
            ranges
              .map(({ r }) => label(r) + " " + r.game[mode - 1][3].map((n) => number(n, 0)).join("–"))
              .join(" · ") +
            ".",
        );
    }
    $("basis").innerHTML =
      "<span>" +
      source +
      "</span>" +
      (messages.length ? '<span class="message">' + messages.join(" ") + "</span>" : "");
  }
  const units =
    (k, u, precision = 2) =>
    (r) =>
      r[k] != null && r[k] > 0 ? number(r[k], precision) + " " + u : "";
  const lists = [
    [
      "Memory",
      [
        [
          "Video memory",
          "MemoryStick",
          (r) => gb(r) || (r.ram === "System Shared" ? "Shared" : r.ram === "Unified" ? "Unified" : ""),
          "memory",
        ],
        ["Memory type", "Layers", (r) => r.ram],
        ["Memory bus", "CircuitBoard", units("bits", "bit")],
        ["Bandwidth", "Activity", units("bandwidth", "GB/s"), "bandwidth"],
      ],
    ],
    [
      "GPU",
      [
        ["Architecture", "Boxes", (r) => r.arch],
        ["Graphics chip", "Microchip", (r) => r.chip],
        ["Shading units", "Gpu", (r) => (r.units ? number(r.units) : "")],
        ["Ray tracing units", "MonitorPlay", (r) => (r.rt ? number(r.rt) : "")],
        ["Base clock", "Gauge", units("base", "MHz")],
        ["Boost clock", "Gauge", units("boost", "MHz")],
        ["FPSHQ Bench Score", "Cpu", units("score", "pts", 0), "score"],
        ["Blender 4.5", "Gauge", units("render", "pts"), "render"],
        ["Form factor", "Gpu", (r) => r.form],
      ],
    ],
    [
      "Power & interface",
      [
        ["Rated power", "Zap", units("power", "W")],
        ["Bus interface", "Cable", (r) => r.pcie],
        ["Release year", "Calendar", (r) => r.year],
      ],
    ],
  ];
  const icons = {
    MemoryStick:
      '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-memory-stick" aria-hidden="true"><path d="M12 12v-2"></path><path d="M12 18v-2"></path><path d="M16 12v-2"></path><path d="M16 18v-2"></path><path d="M2 11h1.5"></path><path d="M20 18v-2"></path><path d="M20.5 11H22"></path><path d="M4 18v-2"></path><path d="M8 12v-2"></path><path d="M8 18v-2"></path><rect x="2" y="6" width="20" height="10" rx="2"></rect></svg>',
    Layers:
      '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layers" aria-hidden="true"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"></path><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"></path><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"></path></svg>',
    CircuitBoard:
      '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circuit-board" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"></rect><path d="M11 9h4a2 2 0 0 0 2-2V3"></path><circle cx="9" cy="9" r="2"></circle><path d="M7 21v-4a2 2 0 0 1 2-2h4"></path><circle cx="15" cy="15" r="2"></circle></svg>',
    Activity:
      '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-activity" aria-hidden="true"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"></path></svg>',
    Boxes:
      '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-boxes" aria-hidden="true"><path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"></path><path d="m7 16.5-4.74-2.85"></path><path d="m7 16.5 5-3"></path><path d="M7 16.5v5.17"></path><path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"></path><path d="m17 16.5-5-3"></path><path d="m17 16.5 4.74-2.85"></path><path d="M17 16.5v5.17"></path><path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"></path><path d="M12 8 7.26 5.15"></path><path d="m12 8 4.74-2.85"></path><path d="M12 13.5V8"></path></svg>',
    Microchip:
      '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-microchip" aria-hidden="true"><path d="M10 12h4"></path><path d="M10 17h4"></path><path d="M10 7h4"></path><path d="M18 12h2"></path><path d="M18 18h2"></path><path d="M18 6h2"></path><path d="M4 12h2"></path><path d="M4 18h2"></path><path d="M4 6h2"></path><rect x="6" y="2" width="12" height="20" rx="2"></rect></svg>',
    Gpu: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-gpu" aria-hidden="true"><path d="M2 17h18a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H2"></path><path d="M2 21V3"></path><path d="M7 17v3a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-3"></path><circle cx="16" cy="11" r="2"></circle><circle cx="8" cy="11" r="2"></circle></svg>',
    MonitorPlay:
      '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-monitor-play" aria-hidden="true"><path d="M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z"></path><path d="M12 17v4"></path><path d="M8 21h8"></path><rect x="2" y="3" width="20" height="14" rx="2"></rect></svg>',
    Gauge:
      '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-gauge" aria-hidden="true"><path d="m12 14 4-4"></path><path d="M3.34 19a10 10 0 1 1 17.32 0"></path></svg>',
    Cpu: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cpu" aria-hidden="true"><path d="M12 20v2"></path><path d="M12 2v2"></path><path d="M17 20v2"></path><path d="M17 2v2"></path><path d="M2 12h2"></path><path d="M2 17h2"></path><path d="M2 7h2"></path><path d="M20 12h2"></path><path d="M20 17h2"></path><path d="M20 7h2"></path><path d="M7 20v2"></path><path d="M7 2v2"></path><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="8" y="8" width="8" height="8" rx="1"></rect></svg>',
    Zap: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-zap" aria-hidden="true"><path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"></path></svg>',
    Cable:
      '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cable" aria-hidden="true"><path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z"></path><path d="M17 21v-2"></path><path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10"></path><path d="M21 21v-2"></path><path d="M3 5V3"></path><path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z"></path><path d="M7 5V3"></path></svg>',
    Calendar:
      '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar" aria-hidden="true"><path d="M8 2v3"></path><path d="M16 2v3"></path><rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="M3 9h18"></path></svg>',
    Database:
      '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-database" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M3 5V19A9 3 0 0 0 21 19V5"></path><path d="M3 12A9 3 0 0 0 21 12"></path></svg>',
  };
  function specs() {
    const n = chosen.length;
    const head = (r) => '<span class="colgpu" ' + style(r) + ">" + dot + label(r) + "</span>";
    const cell = (r, html) =>
      "<td " + style(r) + '><span class="mobname">' + head(r) + "</span>" + html + "</td>";
    let out =
      '<thead><tr><th scope="col">Feature</th>' +
      chosen.map((r) => '<th scope="col">' + head(r) + "</th>").join("") +
      "</tr></thead><tbody>";
    let count = 0;
    for (const [section, fields] of lists) {
      let part = "";
      for (const [name, icon, get, bar] of fields) {
        const vals = chosen.map((r) => String(get(r) ?? ""));
        if (!vals.some(Boolean) || ($("diff").checked && new Set(vals).size === 1)) continue;
        count++;
        const max = bar ? Math.max(...chosen.map((r) => r[bar] || 0)) : 0;
        part +=
          '<tr><th scope="row"><span class="fieldname">' +
          icons[icon] +
          name +
          "</span></th>" +
          chosen
            .map((r, i) =>
              cell(
                r,
                (vals[i]
                  ? '<span class="cellval">' + e(vals[i]) + "</span>"
                  : '<span class="blank" aria-label="Unavailable">—</span>') +
                  (max && r[bar]
                    ? '<div class="meter" aria-hidden="true"><span style="width:' +
                      (r[bar] * 100) / max +
                      '%"></span></div>'
                    : ""),
              ),
            )
            .join("") +
          "</tr>";
      }
      if (part)
        out +=
          (section === "Memory"
            ? ""
            : '<tr class="group"><th colspan="' + (n + 1) + '">' + section + "</th></tr>") + part;
    }
    if (!count)
      out +=
        '<tr class="group"><th colspan="' +
        (n + 1) +
        '">No different specifications to display.</th></tr>';
    out +=
      '<tr class="reference"><th scope="row"><span class="fieldname">' +
      icons.Database +
      "Spec source</span></th>" +
      chosen.map((r) => cell(r, r.source ? link(r.source, "FPSHQ") : "Your entry")).join("") +
      "</tr></tbody>";
    $("spec").classList.toggle("multi", n > 2);
    $("spec").innerHTML = out;
  }
  function advice() {
    const [a, b] = chosen;
    let head = "Before you upgrade",
      copy =
        "Check the exact card’s length, slot width, power connectors and recommended PSU against your build.";
    if (chosen.some((r) => r.custom)) {
      head = "Custom specifications included";
      copy =
        "Review the values you entered against the exact card. Custom entries are only kept while this page is open.";
    } else if (chosen.length === 2 && a.memory && b.memory && a.power && b.power) {
      head = "Memory & power";
      const [big, small] = a.memory > b.memory ? [a, b] : [b, a],
        [low, high] = a.power > b.power ? [b, a] : [a, b];
      copy =
        (a.memory === b.memory
          ? "Both GPUs have " + gb(a) + " of video memory. "
          : display(big) + " has " + gb({ memory: big.memory - small.memory }) + " more video memory. ") +
        (a.power === b.power
          ? "Both have the same power rating."
          : display(low) + " has a " + number(high.power - low.power) + " W lower power rating.");
    } else if (chosen.some((r) => r.ram === "System Shared" || r.ram === "Unified")) {
      head = "Memory allocation";
      copy =
        "Shared and unified graphics memory use system resources. Available memory depends on the device configuration.";
    }
    $("adviceHeading").textContent = head;
    $("advice").textContent = copy;
  }
  const picker = $("picker"),
    query = $("query"),
    custom = $("custom");
  function openPicker(index, keep = false) {
    pickIndex = index;
    if (!keep) {
      query.value = "";
      $("brand").value = "";
      $("scope").value = "";
    }
    $("pickerTitle").textContent =
      index === chosen.length ? "Add a GPU" : "Replace " + display(chosen[index]);
    picker.showModal();
    filter();
    query.focus();
    query.select();
  }
  function filter() {
    const input = query.value
      .toLowerCase()
      .replace(
        /\b(graphics|gpu|card|gaming|graphics card|oc|evga|gigabyte|msi|asus|zotac|sapphire)\b/g,
        " ",
      )
      .trim();
    const q = key(input),
      parts = input.split(/\s+/).map(key).filter(Boolean),
      vendor = $("brand").value,
      scope = $("scope").value;
    const others = chosen.filter((r, i) => i !== pickIndex);
    const filtered = [];
    for (const r of all) {
      if (vendor && r.brand !== vendor) continue;
      if (
        (scope === "fps" && !fps(r)) ||
        (scope === "store" && !r.product) ||
        (scope === "render" && !r.render) ||
        (scope === "custom" && !r.custom)
      )
        continue;
      if (scope === "shared" && scoresFor([...others, r], mode).length !== others.length + 1) continue;
      let w = 0;
      if (q) {
        const model = key(r.name);
        if (
          q === r.simple ||
          q === model ||
          q === key(r.full) ||
          q === r.alias ||
          q === r.simple.replace(/^(rtx|gtx|rx|arc)/, "")
        )
          w = 12;
        else if (q.length >= 3 && (r.simple.startsWith(q) || model.startsWith(q))) w = 10;
        else if (r.simple.endsWith(q) || r.alias.endsWith(q)) w = 9;
        else if (model.includes(q)) w = 8;
        else if (r.words.includes(q) || parts.every((t) => r.words.includes(t))) w = 5;
        else continue;
      }
      filtered.push({ r, n: w * 30000 + r.weight });
    }
    filtered.sort((a, b) => b.n - a.n || a.r.name.localeCompare(b.r.name, undefined, { numeric: true }));
    results = filtered.map((i) => i.r);
    limit = 40;
    active = -1;
    $("hits").scrollTop = 0;
    paint();
  }
  function paint() {
    $("matches").textContent = number(results.length) + (results.length === 1 ? " result" : " results");
    $("clear").disabled = !query.value && !$("brand").value && !$("scope").value;
    $("hits").innerHTML =
      results
        .slice(0, limit)
        .map((r, i) => {
          const selected = chosen.includes(r),
            meta = [...tags(r), r.year].filter(Boolean);
          if (!meta.length) meta.push(r.arch || "Custom entry");
          const tagsHtml = selected
            ? "<small>Selected</small>"
            : (fps(r) ? '<span class="fpstag">FPS</span>' : "") +
              (r.product ? '<span class="gxtag">GameX</span>' : "") +
              '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus" aria-hidden="true"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>';
          return (
            '<button class="hit" id="match-' +
            i +
            '" data-result="' +
            i +
            '" ' +
            (selected ? "disabled" : "") +
            '><span class="hitlogo" style="--tone:' +
            palette[brandColor(r)] +
            '">' +
            mark(r) +
            '</span><span class="hittext"><strong>' +
            e(r.full) +
            "</strong><small>" +
            e(meta.join(" · ")) +
            '</small></span><span class="tags">' +
            tagsHtml +
            "</span></button>"
          );
        })
        .join("") +
      (limit < results.length ? '<button id="more" class="btn white">Show more models</button>' : "") +
      (results.length
        ? ""
        : '<div class="empty"><strong>No matching GPUs</strong><p>Try a model number, clear the filters or enter your own specs.</p></div>');
  }
  function apply(r) {
    if (!r || chosen.includes(r) || pickIndex > 3) return;
    chosen[pickIndex] = r;
    if (picker.open) picker.close();
    if (custom.open) custom.close();
    render();
    qs('[data-pick="' + pickIndex + '"]').focus({ preventScroll: true });
  }
  $("query").oninput = $("brand").onchange = $("scope").onchange = filter;
  $("clear").onclick = () => {
    query.value = "";
    $("brand").value = "";
    $("scope").value = "";
    filter();
    query.focus();
  };
  $("hits").onclick = (ev) => {
    const b = ev.target.closest("button");
    if (!b || b.disabled) return;
    if (b.id === "more") {
      const s = $("hits").scrollTop;
      const at = limit;
      limit += 60;
      paint();
      $("hits").scrollTop = s;
      $("match-" + at)?.focus({ preventScroll: true });
      return;
    }
    apply(results[+b.dataset.result]);
  };
  query.onkeydown = (ev) => {
    if (ev.isComposing) return;
    if (ev.key === "Escape") {
      ev.preventDefault();
      picker.close();
      return;
    }
    if (!["Enter", "ArrowUp", "ArrowDown"].includes(ev.key)) return;
    ev.preventDefault();
    const buttons = Array.from($("hits").querySelectorAll(".hit:not(:disabled)"));
    if (!buttons.length) return;
    if (ev.key === "Enter") {
      if (active >= 0 || (query.value.trim() && buttons[0] === qs(".hit")))
        buttons[Math.max(0, active)].click();
      return;
    }
    buttons[active]?.classList.remove("active");
    active =
      ev.key === "ArrowDown"
        ? (active + 1) % buttons.length
        : active <= 0
          ? buttons.length - 1
          : active - 1;
    buttons[active].classList.add("active");
    buttons[active].scrollIntoView({ block: "nearest" });
  };
  $("cards").onclick = (ev) => {
    let edit = ev.target.closest("[data-pick]"),
      remove = ev.target.closest("[data-remove]");
    if (edit) openPicker(+edit.dataset.pick);
    if (remove && chosen.length > 2) {
      chosen.splice(+remove.dataset.remove, 1);
      render();
      $("add").focus({ preventScroll: true });
    }
  };
  $("pairs").onclick = (ev) => {
    const b = ev.target.closest("[data-pair]");
    if (!b) return;
    const i = +b.dataset.pair;
    chosen = [...presets[i].cards];
    render();
    qs('[data-pair="' + i + '"]').focus({ preventScroll: true });
  };
  $("add").onclick = () => {
    if (chosen.length < 4) openPicker(chosen.length);
  };
  $("reset").onclick = () => {
    chosen = [...initial];
    mode = 0;
    $("diff").checked = false;
    render();
  };
  $("diff").onchange = specs;
  $("printBtn").onclick = () => window.print();
  $("modes").onclick = (ev) => {
    let b = ev.target.closest("button");
    if (b) {
      mode = +b.dataset.mode;
      perf();
    }
  };
  $("basis").onclick = (ev) => {
    const b = ev.target.closest("[data-try]");
    if (b) {
      mode = +b.dataset.try;
      perf();
      $("modes").children[mode].focus({ preventScroll: true });
    }
  };
  $("how").onclick = () => $("method").showModal();
  root.querySelectorAll(".modal").forEach((d) => {
    qs("[data-close]", d).onclick = () => d.close();
    d.addEventListener("click", (ev) => {
      if (ev.target !== d) return;
      const p = d.getBoundingClientRect();
      if (ev.clientX < p.left || ev.clientX > p.right || ev.clientY < p.top || ev.clientY > p.bottom)
        d.close();
    });
  });
  $("enterSpecs").onclick = () => {
    picker.close();
    $("customForm").reset();
    $("error").textContent = "";
    $("customForm").elements.model.value = query.value.trim().slice(0, 60);
    custom.showModal();
    $("customForm").elements.model.focus();
  };
  $("return").onclick = () => {
    custom.close();
    openPicker(pickIndex, true);
  };
  $("customForm").onsubmit = (ev) => {
    ev.preventDefault();
    const form = Object.fromEntries(new FormData(ev.target));
    const name = form.model.trim(),
      err = $("error"),
      n = key(name);
    if (!n) {
      err.textContent = "Enter a GPU name using letters or numbers.";
      return;
    }
    if (all.some((r) => r.simple === n || key(r.name) === n || key(r.full) === n)) {
      err.textContent = "This GPU already exists. Select it in search or enter a distinct name.";
      return;
    }
    if (+form.boost && +form.base && +form.boost < +form.base) {
      err.textContent = "Boost clock must be at least as high as base clock.";
      return;
    }
    const r = { custom: true, name, brand: "Custom", ram: form.ram.trim(), arch: form.arch.trim() };
    for (const k of ["memory", "bits", "bandwidth", "power", "base", "boost"])
      if (+form[k] > 0) r[k] = +form[k];
    if (!r.memory && !r.ram && !r.arch && !r.power && !r.base && !r.boost && !r.bits && !r.bandwidth) {
      err.textContent = "Enter at least one specification.";
      return;
    }
    all.push(prep(r, all.length));
    apply(r);
  };
  render();
}
