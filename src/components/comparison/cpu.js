import source from "./cpu.json";
import { processorFor, comparisonPair } from "./selection";
import { view } from "./cpuView";
import { notices } from "./notices";

export function mount(root, listings) {
  // Only the fixed, local template is inserted here. Storefront content
  // is handled as text or escaped before rendering.
  root.innerHTML = view;
  root.getElementById("returnProduct").href = listings[0].url;
  root.getElementById("notices").textContent = notices;
  const hint = root.getElementById("matchHint");

  const $ = (id) => root.getElementById(id),
    esc = (s) =>
      String(s ?? "").replace(
        /[&<>"']/g,
        (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
      );
  const clean = (s) =>
      String(s)
        .toLowerCase()
        .replace(/[^a-z0-9]/g, ""),
    count = (n) => n.toLocaleString("en-US");
  const art = (r) => {
    const brand = r.vendor === "Custom" ? "CPU" : r.vendor;
    return (
      '<svg class="chip" viewBox="0 0 206 205" aria-hidden="true"><g transform="translate(102 104) rotate(-14) skewX(5) scale(1 .91) translate(-100 -100)"><rect x="21" y="27" width="158" height="158" rx="6" fill="#092923"/><rect x="21" y="22" width="158" height="158" rx="6" fill="url(#base)" stroke="#568991" stroke-width="1.1"/><rect x="25" y="26" width="150" height="150" rx="3" fill="url(#pads)"/><rect x="31" y="32" width="138" height="138" rx="2" fill="#143d40"/><path d="M23 163v14h14z" fill="#e8c672"/><rect x="34" y="38" width="132" height="130" rx="8" fill="url(#edge)"/><rect x="34" y="32" width="132" height="130" rx="7" fill="url(#silver)" stroke="#d2d5dd"/><rect x="39" y="37" width="122" height="120" rx="5" stroke="#37485148" fill="url(#grain)"/><text x="100" y="96" text-anchor="middle" font-family="DM,Arial" font-weight="700" font-size="26" letter-spacing="-1" fill="#374352">' +
      brand +
      '</text><path d="M72 108h56m-49 5h43" stroke="#434f6066" stroke-width="2.5"/><path d="M49 139h29m-29 4h20m-20 4h24" stroke="#434f6080" stroke-width="1.5"/><rect x="132" y="128" width="19" height="19" fill="url(#mark)"/></g></svg>'
    );
  };
  const icon = (id) => '<svg aria-hidden="true"><use href="#' + id + '"/></svg>';
  const hue = { Intel: "45 142 246", AMD: "240 65 53", Ampere: "17 180 147", Custom: "154 114 239" };
  function prep(r) {
    r.id = clean(r.vendor + " " + r.name);
    r.full = r.vendor === "Custom" ? r.name : r.vendor + " " + r.name;
    r.key = clean(r.name);
    r.short = clean(r.name.replace(/^(Ryzen [3579]|Core i[3579]-|Core Ultra [3579] |Core )/i, ""));
    r.str = clean(
      r.full +
        " " +
        (r.socket || "") +
        " " +
        (r.codename || "") +
        " " +
        (r.type || "") +
        " " +
        (r.memory || ""),
    );
    r.color = hue[r.vendor];
    return r;
  }
  const all = source.rows.map((a) => prep(Object.fromEntries(source.fields.map((f, i) => [f, a[i]]))));
  const examples = [
    ["Ryzen 5 5600", "Core i5-12400F"],
    ["Ryzen 5 5600", "Ryzen 5 5600X"],
    ["Ryzen 5 3600", "Ryzen 5 5600"],
    ["Ryzen 7 7800X3D", "Ryzen 7 9800X3D"],
    ["Core i5-12400F", "Core i5-13400F"],
  ];
  const samples = examples.map((g) => g.map((n) => all.find((r) => r.name === n)));
  const shop = Object.create(null);
  for (const listing of listings) {
    const cpu = processorFor(listing.name, all);
    if (cpu) shop[cpu.name] ??= listing.url;
  }
  const preferred = [
    ...new Set([
      ...samples.flat(),
      ...Object.keys(shop).map((n) => all.find((r) => r.name === n)),
      ...[
        "Ryzen 7 5700X3D",
        "Core i7-14700K",
        "Ryzen 5 7500F",
        "Core i9-14900K",
        "Ryzen 5 7600",
        "Core Ultra 9 285K",
        "Ryzen 9 9950X3D",
      ].map((n) => all.find((r) => r.name === n)),
    ]),
  ].filter(Boolean);
  all.forEach((r) => {
    let i = preferred.indexOf(r);
    r.bias =
      i < 0
        ? (r.type === "Desktop" ? 600 : r.type?.startsWith("Laptop") ? 350 : 0) +
          Math.max(0, Number(r.year || 0) - 1990 || 0)
        : 2000 - i;
  });
  const title = (r) => r.name.replace(/^Ryzen [3579] |^Core /, "");
  const productModel = processorFor(listings[0].name, all);
  const initial = comparisonPair([productModel], all, samples[0]);
  if (!initial.length) {
    const item = prep({
      vendor: "Custom",
      name: listings[0].name,
      cores: "",
      threads: "",
      type: "GameX",
    });
    initial.push(item, samples[0][0]);
    hint.textContent = "There is no verified score for this listing. Use Change to choose the exact CPU.";
    hint.hidden = false;
  }
  let selected = [...initial],
    pickAt = 0,
    matched = [],
    limit = 45,
    active = -1;
  $("count").textContent = count(all.length);
  function product(r) {
    return r.vendor !== "Custom" && Object.hasOwn(shop, r.name) ? shop[r.name] : "";
  }
  function render() {
    const n = selected.length,
      cards = $("cards");
    $("add").disabled = n >= 4;
    cards.className = "cards " + (n === 4 ? "more four" : n === 3 ? "more three" : "");
    cards.style.setProperty("--n", n);
    cards.innerHTML =
      selected
        .map((r, i) => {
          const url = product(r),
            second = [
              r.cores ? r.cores + (r.cores === "1" ? " core" : " cores") : "",
              r.threads ? r.threads + (r.threads === "1" ? " thread" : " threads") : "",
              r.socket,
            ]
              .filter(Boolean)
              .join(" · ");
          return (
            '<article class="card" style="--hue:' +
            r.color +
            '">' +
            art(r) +
            (n > 2
              ? '<button data-remove="' +
                i +
                '" aria-label="Remove ' +
                esc(r.name) +
                '" class="remove">' +
                icon("close") +
                "</button>"
              : "") +
            '<div class="brandCPU"><div class="itemcap"><i class="dot"></i>' +
            esc(r.vendor) +
            (r.type ? '<span class="kind">' + esc(r.type) + "</span>" : "") +
            '</div><h2 class="' +
            (r.name.length > 21 ? "long" : "") +
            '">' +
            esc(r.name) +
            '</h2><div class="sub">' +
            esc(second) +
            "</div></div>" +
            '<div class="cardbuttons"><button class="btn change" data-choose="' +
            i +
            '" aria-label="Change ' +
            esc(r.name) +
            '">' +
            icon("swap") +
            " Change</button>" +
            (url
              ? '<a class="store" target="_blank" rel="noopener" href="' +
                esc(url) +
                '">View on GameX ' +
                icon("arrow") +
                "</a>"
              : r.source
                ? '<a class="store" target="_blank" rel="noopener noreferrer" href="' +
                  esc(r.source) +
                  '">FPSHQ specs ' +
                  icon("arrow") +
                  "</a>"
                : "") +
            "</div></article>"
          );
        })
        .join("") + (n === 2 ? '<span class="versus">VS</span>' : "");
    $("pairs").innerHTML = samples
      .map(
        (ls, i) =>
          '<button class="preset" aria-pressed="' +
          (n === 2 && ls.every((r) => selected.includes(r))) +
          '" data-pair="' +
          i +
          '">' +
          ls.map((t) => esc(title(t))).join(" vs ") +
          "</button>",
      )
      .join("");
    fillTable();
    advice();
    $("status").textContent = "Comparing " + selected.map((r) => r.full).join(", ");
  }
  function advice() {
    const socks = selected.map((r) => r.socket),
      s = new Set(socks),
      preset = selected.length === 2 && samples[1].every((r) => selected.includes(r));
    let title = "Check platform support",
      body =
        "Check the exact processor or device model. Some CPUs are soldered to a board and cannot be replaced separately.";
    if (preset) {
      title = "What changes with the 5600X?";
      body =
        "The 5600X adds 200 MHz to both base and maximum boost clocks. Both CPUs have 6 cores, 12 threads and 32 MB of L3 cache. Both need a separate graphics card.";
    } else if (
      selected.every((r) => r.type === "Desktop") &&
      socks.every((s) => /^(AM[1-9]\+?|LGA\d+|FM\d+\+?|sTR\d+)$/.test(s))
    ) {
      if (s.size > 1) {
        title = "Different motherboard sockets";
        body =
          "These CPUs use " +
          [...s].join(" and ") +
          ". One motherboard cannot accept all of them. Include a compatible board and memory in your upgrade budget.";
      } else {
        title = "Same " + socks[0] + " socket";
        body =
          "Check your board manufacturer’s CPU list and required BIOS version. Matching sockets alone do not guarantee compatibility.";
      }
      if (selected.every((r) => r.graphics === "Discrete GPU required"))
        body += " Each needs a separate graphics card.";
    } else if (selected.some((r) => r.vendor === "Custom")) {
      title = "Custom specifications included";
      body =
        "Check your entries against the manufacturer’s specifications before deciding on a platform.";
    }
    $("tiptitle").textContent = title;
    $("tipbody").textContent = body;
  }
  // Each matched record uses the same benchmark snapshot. Missing marks stay null.
  let mode = "gaming";
  function percentage(high, low) {
    const p = ((high - low) / low) * 100;
    if (p === 0) return "0%";
    if (p < 0.1) return "&lt;0.1%";
    return p.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + "%";
  }
  function chooseTest(name) {
    mode = name;
    fillTable();
  }
  $("overall").onclick = () => chooseTest("gaming");
  $("thread").onclick = () => chooseTest("render");
  const cup =
    '<svg viewBox="0 0 24 24"><path d="M6 3h12v5a6 6 0 0 1-12 0V3ZM6 5H2v1a6 6 0 0 0 5 6m11-7h4v1a6 6 0 0 1-5 6m-5 2v4m-5 3h10m-8 0v-1a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1"/></svg>';
  const sortedLabels = (a) => a.map((r) => esc(r.name)).join(" &amp; ");
  function scoreLine(mobile) {
    const heading = mode === "gaming" ? "Gaming score" : "Blender 4.5";
    $("overall").setAttribute("aria-pressed", String(mode === "gaming"));
    $("thread").setAttribute("aria-pressed", String(mode === "render"));
    $("printMode").textContent = "";
    $("testName").innerHTML =
      mode === "gaming"
        ? 'Source: <a href="https://fpshq.com/en/data/cpu-rating/" target="_blank" rel="noopener noreferrer">FPSHQ</a> · Gaming score'
        : '<a href="https://opendata.blender.org/download/" target="_blank" rel="noopener noreferrer">Blender 4.5</a> · Rendering';
    const valid = (r) => Number.isFinite(r[mode]) && r[mode] > 0;
    const ranked = selected.filter(valid).sort((a, b) => b[mode] - a[mode]);
    const missing = selected.filter((r) => !valid(r));
    const best = ranked[0]?.[mode] || 0;
    const winners = ranked.filter((r) => r[mode] === best),
      others = ranked.filter((r) => r[mode] < best);
    const enough = ranked.length >= 2;
    const names = sortedLabels(winners);
    let sentence = "",
      detail = "";
    if (!enough) {
      sentence = "No " + (mode === "gaming" ? "Gaming score" : "Blender") + " comparison available";
      detail =
        missing.length === selected.length
          ? "No verified scores for these CPUs."
          : "No score for " + missing.map((r) => r.name).join(", ") + ".";
      if (mode === "render" && selected.filter((r) => r.gaming > 0).length >= 2)
        detail += " Try Gaming score.";
    } else {
      if (winners.length > 1)
        sentence =
          (others.length ? "Tied for first" : "Equal scores") + " · " + names + " <b>(0% gap)</b>";
      else if (others.length === 1)
        sentence =
          names +
          " scores <b>" +
          percentage(best, others[0][mode]) +
          " higher</b> than " +
          esc(others[0].name);
      else sentence = names + " has the highest score";
      if (others.length > 1 || (winners.length > 1 && others.length)) {
        sentence +=
          '<span class="moregaps">' +
          others
            .map((r) => "<b>" + percentage(best, r[mode]) + " higher</b> than " + esc(r.name))
            .join(" &nbsp;·&nbsp; ") +
          "</span>";
      }
      if (missing.length)
        detail =
          "Comparing " +
          ranked.length +
          " of " +
          selected.length +
          " CPUs. No score for " +
          missing.map((r) => r.name).join(", ") +
          ".";
    }
    $("medal").classList.toggle("muted", !enough);
    $("medal").innerHTML = enough ? cup : icon("info");
    $("blurb").innerHTML = sentence;
    if (mode === "render" && enough && !detail)
      detail =
        "Median samples/min · " +
        selected.map((r) => title(r) + " (" + count(r.runs) + " runs)").join(" · ");
    $("scoreNote").textContent = detail;
    const allEqual = ranked.length === selected.length && winners.length === selected.length;
    if ($("diff").checked && (allEqual || ranked.length === 0)) return "";
    return (
      '<tr class="benchscore"><th scope="row">Performance<small>' +
      heading +
      "</small></th>" +
      selected
        .map((r) => {
          const top = enough && r[mode] === best;
          let html =
            '<td class="' + (top ? "topscore" : "") + '" style="--hue:' + r.color + '">' + mobile(r);
          if (valid(r)) {
            const label = count(r[mode]);
            const u = mode === "gaming" ? r.source : "https://opendata.blender.org/download/";
            const tip =
              mode === "gaming"
                ? "FPSHQ Gaming Score"
                : "Median Blender score from " + count(r.runs) + " runs";
            html +=
              '<a href="' +
              esc(u) +
              '" target="_blank" rel="noopener noreferrer" aria-label="' +
              esc(r.name) +
              " " +
              heading +
              " " +
              label +
              ' points" title="' +
              esc(tip) +
              '">' +
              label +
              " " +
              icon("arrow") +
              '</a> <span class="vpts">pts</span>';
            if (enough)
              html +=
                '<div class="pbar" aria-hidden="true"><i style="width:' +
                (100 * r[mode]) / best +
                '%"></i></div>';
          } else html += '<span class="missing">No score</span>';
          return html + "</td>";
        })
        .join("") +
      "</tr>"
    );
  }

  function fillTable() {
    const table = $("spec"),
      n = selected.length;
    table.className = n > 2 ? "multi" : "";
    let raw =
      '<thead><tr><th scope="col">Feature</th>' +
      selected
        .map(
          (r) =>
            '<th scope="col"><div class="namehead" style="--hue:' +
            r.color +
            '"><i class="dot"></i>' +
            esc(r.name) +
            "</div></th>",
        )
        .join("") +
      "</tr></thead><tbody>";
    const specs = [
      [
        "Compute",
        [
          ["Cores", "cores", "coreNotes", true],
          ["Threads", "threads", "", true],
          ["Base clock", "base", "baseLabel"],
          ["Max boost / burst", "boost"],
          ["Cache", "cache", "cacheLabel"],
          ["Rated power", "power", "powerLabel"],
        ],
      ],
      [
        "Platform",
        [
          ["Socket / package", "socket"],
          ["Memory type", "memory"],
          ["Graphics", "graphics"],
          ["PCIe version", "pcie"],
          ["Type", "type"],
          ["Code name", "codename"],
          ["Launch year", "year"],
        ],
      ],
    ];
    const value = (r, k) =>
      k === "coreNotes"
        ? +r.e > 0
          ? [r.p !== "" ? r.p + "P" : "", r.e + "E", +r.lpe > 0 ? r.lpe + " LP-E" : ""]
              .filter(Boolean)
              .join(" + ")
          : ""
        : r[k] || "";
    const mobile = (r) => '<span class="mobile"><i class="dot"></i>' + esc(r.name) + "</span>";
    const performanceRow = scoreLine(mobile);
    raw += performanceRow;
    let nRows = performanceRow ? 1 : 0;
    for (const [category, items] of specs) {
      let section = "";
      for (const [label, k, note, bar] of items) {
        const vals = selected.map((r) => [value(r, k), value(r, note)]);
        if (
          vals.every((v) => !v[0]) ||
          ($("diff").checked && new Set(vals.map((v) => v.join("|"))).size === 1)
        )
          continue;
        nRows++;
        const max = bar ? Math.max(...vals.map(([v]) => Number(v) || 0)) : 0;
        section +=
          '<tr data-key="' +
          k +
          '"><th scope="row">' +
          label +
          "</th>" +
          selected
            .map((r, i) => {
              const [v, sub] = vals[i];
              return (
                '<td style="--hue:' +
                r.color +
                '">' +
                mobile(r) +
                '<div class="val ' +
                (bar ? "num" : "") +
                '">' +
                (v
                  ? esc(v) + (sub ? "<small>" + esc(sub) + "</small>" : "")
                  : '<span class="missing" title="No reliable value">—</span>') +
                "</div>" +
                (v && max
                  ? '<div class="track" aria-hidden="true"><i style="width:' +
                    (Number(v) * 100) / max +
                    '%"></i></div>'
                  : "") +
                "</td>"
              );
            })
            .join("") +
          "</tr>";
      }
      if (section)
        raw +=
          '<tr class="group ' +
          (category === "Compute" ? "compute" : "") +
          '"><th colspan="' +
          (n + 1) +
          '">' +
          category +
          "</th></tr>" +
          section;
    }
    if (!nRows)
      raw +=
        '<tr><th colspan="' +
        (n + 1) +
        '">The listed values match. Switch off Differences only to see all specifications.</th></tr>';
    raw +=
      '<tr class="refs"><th scope="row">Source</th>' +
      selected
        .map(
          (r) =>
            '<td style="--hue:' +
            r.color +
            '">' +
            mobile(r) +
            (r.source
              ? '<a href="' +
                esc(r.source) +
                '" target="_blank" rel="noopener noreferrer">FPSHQ ' +
                icon("arrow") +
                "</a>"
              : "Your entry") +
            "</td>",
        )
        .join("") +
      "</tr></tbody>";
    table.innerHTML = raw;
  }
  function openPick(index, retain = false) {
    pickAt = index;
    const q = $("query");
    if (!retain) {
      q.value = "";
      $("brand").value = "";
      $("segment").value = "";
    }
    $("pTitle").textContent =
      index === selected.length ? "Add a processor" : "Replace " + selected[index].name;
    $("picker").showModal();
    filter();
    q.focus();
    q.select();
  }
  function filter() {
    const txt = $("query")
      .value.trim()
      .toLowerCase()
      .replace(/\br([3579])(?=[\s\-0-9]|$)/g, "ryzen $1 ")
      .replace(/\bprocessors?\b/g, " ")
      .replace(/\bcpu\b/g, " ");
    const q = clean(txt),
      words = txt.split(/\s+/).map(clean).filter(Boolean),
      brand = $("brand").value,
      seg = $("segment").value;
    const out = [];
    for (const r of all) {
      if (brand && r.vendor !== brand) continue;
      if (
        seg &&
        (seg === "custom"
          ? r.vendor !== "Custom"
          : !(r.type || "").toLowerCase().includes(seg.toLowerCase()))
      )
        continue;
      let rank = 0;
      if (q) {
        if (q === r.short || q === r.id || q === r.key) rank = 10;
        else if (r.short.startsWith(q) && q.length > 2) rank = 9;
        else if (r.key.endsWith(q)) rank = 8;
        else if (r.id.includes(q)) rank = 7;
        else if (r.str.includes(q)) rank = 5;
        else if (words.every((w) => r.str.includes(w))) rank = 3;
        else continue;
      }
      out.push({ r, weight: rank * 10000 + r.bias });
    }
    out.sort(
      (a, b) => b.weight - a.weight || a.r.name.localeCompare(b.r.name, undefined, { numeric: true }),
    );
    matched = out.map((t) => t.r);
    limit = 45;
    active = -1;
    $("hits").scrollTop = 0;
    paint();
  }
  function paint() {
    $("matches").textContent = count(matched.length) + (matched.length === 1 ? " result" : " results");
    $("hits").innerHTML =
      matched
        .slice(0, limit)
        .map((r, i) => {
          const disabled = selected.includes(r),
            meta = [
              r.type,
              r.socket,
              r.cores ? r.cores + (r.cores === "1" ? " core" : " cores") : "",
              r.year,
              !r[mode] ? "No score" : "",
            ]
              .filter(Boolean)
              .join(" · ");
          return (
            '<button class="hit" style="--hue:' +
            r.color +
            '" data-pos="' +
            i +
            '" ' +
            (disabled ? "disabled" : "") +
            '><i class="dot"></i><div><strong>' +
            esc(r.full) +
            "</strong><small>" +
            esc(meta) +
            "</small></div>" +
            (disabled
              ? '<span class="help">Selected</span>'
              : (product(r) ? '<span class="tag">GameX</span>' : "") + icon("plus")) +
            "</button>"
          );
        })
        .join("") +
      (limit < matched.length
        ? '<button id="more" class="btn outline showmore">Show more models</button>'
        : "") +
      (matched.length
        ? ""
        : '<div class="noresults"><b>No matching CPU found</b><p>Try the model number alone, clear the filters or enter your own specs.</p></div>');
  }
  function commitCPU(r) {
    if (!r || selected.includes(r) || pickAt > 3) return;
    selected[pickAt] = r;
    for (const d of [$("picker"), $("custom")]) if (d.open) d.close();
    render();
    $("cards")
      .querySelector('[data-choose="' + pickAt + '"]')
      .focus({ preventScroll: true });
  }
  $("hits").onclick = (event) => {
    const b = event.target.closest("button");
    if (!b || b.disabled) return;
    if (b.id === "more") {
      let scroll = $("hits").scrollTop;
      limit += 60;
      paint();
      $("hits").scrollTop = scroll;
      return;
    }
    commitCPU(matched[Number(b.dataset.pos)]);
  };
  $("query").oninput = $("brand").onchange = $("segment").onchange = filter;
  $("query").addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !e.isComposing) {
      e.preventDefault();
      $("picker").close();
      return;
    }
    if (e.isComposing || !["ArrowDown", "ArrowUp", "Enter"].includes(e.key)) return;
    e.preventDefault();
    const buttons = [...$("hits").querySelectorAll(".hit:not(:disabled)")];
    if (!buttons.length) return;
    if (e.key === "Enter") {
      if (
        active >= 0 ||
        matched.length === 1 ||
        ($("query").value.trim() && buttons[0] === root.querySelector(".hit"))
      )
        buttons[Math.max(active, 0)]?.click();
      return;
    }
    buttons[active]?.classList.remove("active");
    active =
      e.key === "ArrowDown"
        ? (active + 1) % buttons.length
        : active <= 0
          ? buttons.length - 1
          : active - 1;
    const b = buttons[active];
    b.classList.add("active");
    b.scrollIntoView({ block: "nearest" });
  });
  $("cards").onclick = (e) => {
    const choose = e.target.closest("[data-choose]"),
      remove = e.target.closest("[data-remove]");
    if (choose) openPick(+choose.dataset.choose);
    if (remove && selected.length > 2) {
      selected.splice(+remove.dataset.remove, 1);
      render();
      $("add").focus({ preventScroll: true });
    }
  };
  $("pairs").onclick = (e) => {
    const b = e.target.closest("[data-pair]");
    if (!b) return;
    selected = [...samples[+b.dataset.pair]];
    render();
  };
  $("diff").onchange = fillTable;
  $("reset").onclick = () => {
    selected = [...initial];
    mode = "gaming";
    $("diff").checked = false;
    render();
  };
  $("add").onclick = () => {
    if (selected.length < 4) openPick(selected.length);
  };
  $("printBtn").onclick = () => window.print();
  $("closeSearch").onclick = () => $("picker").close();
  $("openCustom").onclick = () => {
    $("picker").close();
    $("entryForm").reset();
    $("formError").textContent = "";
    $("entryForm").elements.model.value = $("query").value.trim().slice(0, 60);
    $("custom").showModal();
    $("entryForm").elements.model.focus();
  };
  $("closeEntry").onclick = () => $("custom").close();
  $("backSearch").onclick = () => {
    $("custom").close();
    openPick(pickAt, true);
  };
  $("entryForm").onsubmit = (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    const name = d.model.trim(),
      err = $("formError");
    if (!name || !clean(name)) {
      err.textContent = "Enter a CPU model name.";
      return;
    }
    if (all.some((r) => r.key === clean(name) || r.id === clean(name))) {
      err.textContent = "This name is in the list. Choose it in search or enter a distinct model name.";
      return;
    }
    if (d.threads && Number(d.threads) < Number(d.cores)) {
      err.textContent = "Please check the thread count against the core count.";
      return;
    }
    if (d.base && d.boost && Number(d.boost) < Number(d.base)) {
      err.textContent = "Boost clock must be at least as high as base clock.";
      return;
    }
    const withUnit = (v, u) => (v ? Number(v) + " " + u : "");
    const r = prep({
      vendor: "Custom",
      name,
      cores: String(+d.cores),
      threads: d.threads ? String(+d.threads) : "",
      base: withUnit(d.base, "GHz"),
      boost: withUnit(d.boost, "GHz"),
      socket: d.socket.trim(),
      memory: d.memory.trim(),
      cache: withUnit(d.cache, "MB"),
      cacheLabel: d.cache ? "L3" : "",
      power: withUnit(d.power, "W"),
      powerLabel: d.power ? "TDP" : "",
      bias: 2200,
    });
    all.push(r);
    commitCPU(r);
  };
  render();
}
