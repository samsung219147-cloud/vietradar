// VietRadar v2 — 34개 성·시, 출처 기반 데이터
(function () {
  "use strict";

  const $ = (s, el) => (el || document).querySelector(s);
  const NS = "http://www.w3.org/2000/svg";
  const COLORS = ["#e3f1ef", "#b3dcd7", "#6dbbb2", "#2c8d85", "#0b5d57"];
  const NONE = "#d9dfde";

  const METRICS = [
    { id: "proxy", label: "분류별 대리 지표" },
    { id: "pop", label: "인구" },
    { id: "density", label: "인구밀도" },
    { id: "growth", label: "GRDP 성장률(2025)" },
    { id: "contrib", label: "경제 기여도(2025)" }
  ];
  const PROXY_NOTE = {
    consumer: "소비 시장 규모를 가늠하는 대리 지표입니다. 인구 순위와 경제 기여도 순위를 반반 섞어 0~100으로 환산했습니다. 이 분류의 실제 판매량이 아닙니다.",
    industry: "산업 활동을 가늠하는 대리 지표입니다. 경제 기여도 순위 60%, GRDP 성장률 순위 40%를 섞어 0~100으로 환산했습니다. 이 분류의 실제 산업 규모가 아닙니다."
  };

  const state = { industry: "agri", product: "ecoagri", item: null, metric: "proxy", sel: null };
  const byId = {}, byMember = {};
  UNITS.forEach((u) => { u.density = u.pop / u.area; byId[u.id] = u; u.members.forEach((m) => (byMember[m] = u)); });

  // ---------- 지표 계산 ----------
  function pct(getter) {            // 오름차순 순위 백분위(0~1)
    const arr = UNITS.map((u) => ({ id: u.id, v: getter(u) })).sort((a, b) => a.v - b.v);
    const out = {};
    arr.forEach((x, i) => (out[x.id] = i / (arr.length - 1)));
    return out;
  }
  const P = { pop: pct((u) => u.pop), contrib: pct((u) => u.c), growth: pct((u) => u.g) };

  function proxyOf(u, kind) {
    if (kind === "consumer") return Math.round(100 * (0.5 * P.pop[u.id] + 0.5 * P.contrib[u.id]));
    if (kind === "industry") return Math.round(100 * (0.6 * P.contrib[u.id] + 0.4 * P.growth[u.id]));
    return null;
  }
  // 선택한 산업·제품에 해당하는 분류. 제품이 '전체'이면 산업 안의 제품 자료를 합친다.
  function mergeMarket(ids) {
    const facts = [], sellers = [], gaps = [], seenF = new Set(), seenS = new Set();
    ids.forEach((id) => {
      const m = MARKET[id]; if (!m) return;
      m.facts.forEach((f) => { if (!seenF.has(f.t)) { seenF.add(f.t); facts.push(f); } });
      m.sellers.forEach((s) => { if (!seenS.has(s.n)) { seenS.add(s.n); sellers.push(s); } });
      if (m.gap) gaps.push(m.gap);
    });
    return { facts, sellers, gap: sellers.length ? "" : gaps.join(" ") };
  }
  function current() {
    const ind = INDUSTRIES.find((i) => i.id === state.industry);
    if (state.product === "all" && ind.products.length > 1) {
      const cs = ind.products.map((id) => CATEGORIES.find((c) => c.id === id));
      return { id: ind.id + ":all", label: ind.label + " 전체", proxy: cs[0].proxy, group: ind.group, ids: ind.products, market: mergeMarket(ind.products) };
    }
    const id = ind.products.includes(state.product) ? state.product : ind.products[0];
    const c = CATEGORIES.find((x) => x.id === id);
    const base = Object.assign({}, c, { ids: [c.id], market: MARKET[c.id] });
    if (state.item) {
      base.label = state.item;
      base.itemNote = "'" + state.item + "' 품목만의 판매사·시장 자료는 아직 없어, '" + c.label + "' 분류 전체 자료를 보여줍니다.";
    }
    return base;
  }
  const cat = current;
  function valueOf(u, metric) {
    switch (metric) {
      case "pop": return u.pop;
      case "density": return u.density;
      case "growth": return u.g;
      case "contrib": return u.c;
      default: return proxyOf(u, cat().proxy);
    }
  }
  function fmt(u, metric) {
    const v = valueOf(u, metric);
    if (v === null) return "자료 없음";
    switch (metric) {
      case "pop": return (v / 10000).toLocaleString("ko-KR", { maximumFractionDigits: 0 }) + "만 명";
      case "density": return Math.round(v).toLocaleString("ko-KR") + "명/km²";
      case "growth": return v.toFixed(2) + "%";
      case "contrib": return v.toFixed(2) + "%";
      default: return v + " / 100";
    }
  }
  function levels(metric) {          // 상위 20% 단위 5단계 (0=하위 … 4=상위)
    const arr = UNITS.map((u) => ({ id: u.id, v: valueOf(u, metric) }));
    if (arr.some((x) => x.v === null)) return null;
    arr.sort((a, b) => a.v - b.v);
    const out = {}; arr.forEach((x, i) => (out[x.id] = Math.min(4, Math.floor((i / arr.length) * 5))));
    return out;
  }
  function ranking(metric) {
    return UNITS.slice().sort((a, b) => valueOf(b, metric) - valueOf(a, metric));
  }
  const activeMetric = () => state.metric;

  // ---------- 출처 ----------
  const host = (url) => { try { return new URL(url).hostname.replace(/^www\./, ""); } catch (e) { return "출처"; } };
  const esc = (s) => String(s).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  function srcLink(key) {
    const s = SRC[key]; if (!s) return "";
    return ' <a class="src" href="' + esc(s.url) + '" target="_blank" rel="noopener" title="' + esc(s.label) + '">' + esc(host(s.url)) + "</a>";
  }

  // ---------- 지도 ----------
  const LON0 = 102.0, LAT0 = 23.6, K = 100, COSL = Math.cos(16 * Math.PI / 180);
  const px = (lon) => ((lon - LON0) * COSL * K).toFixed(1);
  const py = (lat) => ((LAT0 - lat) * K).toFixed(1);
  const groups = {};

  function pathD(code) {
    let d = "";
    (GEO[code] || []).forEach((r) => {
      for (let i = 0; i < r.length; i += 2) d += (i ? "L" : "M") + px(r[i]) + " " + py(r[i + 1]);
      d += "Z";
    });
    return d;
  }
  function buildMap() {
    const svg = $("#map");
    svg.setAttribute("viewBox", "0 0 " + Math.ceil(7.7 * COSL * K) + " " + Math.ceil(15.4 * K));
    UNITS.forEach((u) => {
      const g = document.createElementNS(NS, "g");
      g.setAttribute("class", "unit");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.dataset.id = u.id;
      const edge = document.createElementNS(NS, "g"); edge.setAttribute("class", "edge");
      const fill = document.createElementNS(NS, "g"); fill.setAttribute("class", "fill");
      u.members.forEach((m) => {
        const d = pathD(m);
        const a = document.createElementNS(NS, "path"); a.setAttribute("d", d); edge.appendChild(a);
        const b = document.createElementNS(NS, "path"); b.setAttribute("d", d); fill.appendChild(b);
      });
      g.appendChild(edge); g.appendChild(fill);
      g.addEventListener("click", () => select(u.id));
      g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(u.id); } });
      g.addEventListener("mousemove", (e) => showTip(e, u));
      g.addEventListener("mouseleave", hideTip);
      svg.appendChild(g);
      groups[u.id] = g;
    });
  }
  function paint() {
    const m = activeMetric(), lv = levels(m);
    UNITS.forEach((u) => {
      const g = groups[u.id];
      const color = lv ? COLORS[lv[u.id]] : NONE;
      g.querySelector(".fill").style.fill = color;
      g.classList.toggle("sel", u.id === state.sel);
      g.setAttribute("aria-label", u.ko + " " + fmt(u, m));
    });
    if (state.sel && groups[state.sel]) groups[state.sel].parentNode.appendChild(groups[state.sel]);
  }
  const tip = () => $("#tip");
  function showTip(e, u) {
    const t = tip();
    t.innerHTML = "<b>" + u.ko + "</b> <span>" + u.vi + "</span><br>" + (METRICS.find((x) => x.id === activeMetric()).label) + ": " + fmt(u, activeMetric());
    const box = $("#mapwrap").getBoundingClientRect();
    t.style.left = Math.min(e.clientX - box.left + 14, box.width - 200) + "px";
    t.style.top = (e.clientY - box.top + 14) + "px";
    t.hidden = false;
  }
  function hideTip() { tip().hidden = true; }

  // ---------- 선택 UI ----------
  function buildPicker() {
    const si = $("#selIndustry"), sp = $("#selProduct");
    si.textContent = "";
    GROUPS.forEach((g) => {
      const og = document.createElement("optgroup"); og.label = g.label;
      INDUSTRIES.filter((i) => i.group === g.id).forEach((i) => {
        const o = document.createElement("option"); o.value = i.id; o.textContent = i.label; o.selected = i.id === state.industry;
        og.appendChild(o);
      });
      si.appendChild(og);
    });
    const ind = INDUSTRIES.find((i) => i.id === state.industry);
    sp.textContent = "";
    const cur = state.item ? state.product + "::" + state.item : state.product;
    const add = (parent, v, t) => { const o = document.createElement("option"); o.value = v; o.textContent = t; o.selected = cur === v; parent.appendChild(o); };
    const multi = ind.products.length > 1;
    if (multi) add(sp, "all", "전체");
    else add(sp, ind.products[0], "전체");
    ind.products.forEach((id) => {
      const c = CATEGORIES.find((x) => x.id === id);
      const og = document.createElement("optgroup");
      og.label = multi ? c.label : "세부 품목";
      if (multi) add(og, id, c.label + " 전체");
      (ITEMS[id] || []).forEach((it) => add(og, id + "::" + it, it));
      sp.appendChild(og);
    });
    sp.disabled = false;
    const ms = $("#metrics"); ms.innerHTML = "";
    METRICS.forEach((m) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "chip small"; b.textContent = m.label;
      b.setAttribute("aria-pressed", m.id === state.metric);
      b.addEventListener("click", () => { state.metric = m.id; buildPicker(); render(); });
      ms.appendChild(b);
    });
  }

  // ---------- 패널 ----------
  function listFacts(m) {
    if (!m || !m.facts.length) return "";
    return '<ul class="facts-list">' + m.facts.map((f) => "<li>" + esc(f.t) + srcLink(f.src) + "</li>").join("") + "</ul>";
  }
  function listSellers(m) {
    if (!m) return "<p class=\"hint\">자료 없음</p>";
    let html = "";
    if (m.sellers.length) {
      html += '<ul class="sellers">' + m.sellers.map((x) => "<li><b>" + esc(x.n) + "</b><small>" + esc(x.d) + srcLink(x.src) + "</small></li>").join("") + "</ul>";
    }
    if (m.gap || !m.sellers.length) html += '<p class="gap">' + esc(m.gap || "확인된 판매사 자료가 없습니다.") + "</p>";
    return html;
  }
  // 선택한 산업의 KOTRA·무역협회 보고서 링크와 베트남 전시회
  function listReports(ind) {
    const rs = REPORTS[ind] || [];
    if (!rs.length) return '<p class="gap">이 산업에서 확인된 KOTRA·무역협회 보고서 링크가 없습니다.</p>';
    return '<ul class="facts-list">' + rs.map((r) => '<li><a class="rp" href="' + esc(r.u) + '" target="_blank" rel="noopener">' + esc(r.t) + "</a>" + (r.y ? " <small>(" + r.y + ")</small>" : "") + "</li>").join("") +
      '</ul><p class="srcline">검색으로 찾은 일부 목록이며 전체가 아닙니다. 수치는 옮기지 않았으니 원문으로 확인하세요.</p>';
  }
  function listExpos(ind) {
    const es = EXPOS[ind] || [];
    if (!es.length) return '<p class="gap">이 산업에서 확인된 베트남 전시회가 없습니다.</p>';
    return '<ul class="sellers">' + es.map((e) => "<li><b>" + esc(e.n) + "</b><small>" + esc(e.w) + " · " + esc(e.note) + ' <a class="src" href="' + esc(EXPO_SRC[e.s].url) + '" target="_blank" rel="noopener" title="' + esc(EXPO_SRC[e.s].label) + '">' + esc(host(EXPO_SRC[e.s].url)) + "</a></small></li>").join("") +
      '</ul><p class="srcline">목록 사이트 기준이며 일정이 확정이 아닌 것이 많습니다. 참가 전 주최 측 공식 사이트로 확인하세요.</p>';
  }
  function sitesFor(u) {
    const c = cat();
    return (SITES[u.id] || []).filter((s) => c.ids.includes(s.cat) || s.cat === c.group);
  }

  function renderPanel() {
    const el = $("#panel"), c = cat(), m = c.market, met = activeMetric();
    let html = "";
    if (!state.sel) {
      const top = ranking(met).slice(0, 5);
      const lvOk = valueOf(UNITS[0], met) !== null;
      html += "<h2>전국 개요 · " + esc(c.label) + "</h2>";
      html += '<p class="hint">지도에서 성·시를 눌러 상세를 확인하세요.</p>';
      if (lvOk) {
        html += "<h3>" + esc(METRICS.find((x) => x.id === met).label) + " 상위 5곳</h3><ol class=\"top\">" +
          top.map((u, i) => '<li><button type="button" data-id="' + u.id + '"><span class="n">' + (i + 1) + '</span><span class="nm">' + u.ko + " <small>" + u.sub + "</small></span><b>" + fmt(u, met) + "</b></button></li>").join("") + "</ol>";
      } else {
        html += '<p class="gap">이 분류는 지역별 지표(경작지·농약 사용량 등)를 확보하지 못해 지도에 분류별 색을 칠하지 않았습니다. 위 "인구", "경제 기여도" 같은 기준은 선택할 수 있습니다.</p>';
      }
    } else {
      const u = byId[state.sel];
      html += '<button type="button" class="back" id="back">← 전국 개요</button>';
      html += "<h2>" + u.ko + " <small>" + u.vi + "</small></h2>";
      if (u.old) html += '<p class="hint">2025년 통합: ' + esc(u.old) + "</p>";
      const rkG = u.rg, rkC = u.rc;
      html += '<dl class="facts">' +
        "<div><dt>인구(2024년 말 추정)</dt><dd>" + fmt(u, "pop") + "</dd></div>" +
        "<div><dt>면적</dt><dd>" + u.area.toLocaleString("ko-KR") + " km²</dd></div>" +
        "<div><dt>인구밀도</dt><dd>" + fmt(u, "density") + "</dd></div>" +
        "<div><dt>권역</dt><dd>" + u.sub + "</dd></div>" +
        '<div><dt>GRDP 성장률 2025</dt><dd>' + u.g.toFixed(2) + '% <small>' + rkG + "위 / 34</small></dd></div>" +
        '<div><dt>경제 기여도 2025</dt><dd>' + u.c.toFixed(2) + '% <small>' + rkC + "위 / 34</small></dd></div>" +
        "</dl>";
      html += '<p class="srcline">인구·면적' + srcLink("wiki") + " · 성장률·기여도" + srcLink("nso") + "</p>";
      if (valueOf(u, "proxy") !== null) {
        const r = ranking("proxy").findIndex((x) => x.id === u.id) + 1;
        html += '<p class="proxy">' + esc(c.label) + " 대리 지표: <b>" + fmt(u, "proxy") + "</b> (" + r + "위 / 34)</p>";
      }
      const sites = sitesFor(u);
      html += "<h3>이 지역과 연결된 자료 · " + esc(c.label) + "</h3>";
      html += sites.length
        ? '<ul class="facts-list">' + sites.map((s) => "<li>" + esc(s.t) + srcLink(s.src) + "</li>").join("") + "</ul>"
        : '<p class="gap">이 지역과 이 분류를 직접 연결하는 확인된 자료가 없습니다.</p>';
    }
    if (c.itemNote) html += '<p class="gap">' + esc(c.itemNote) + "</p>";
    html += "<h3>시장 현황 (전국)</h3>" + (listFacts(m) || '<p class="gap">확인된 시장 자료가 없습니다.</p>');
    html += "<h3>주요 판매사·기업 (전국)</h3>" + listSellers(m);
    html += "<h3>해외시장정보 (KOTRA·무역협회)</h3>" + listReports(state.industry);
    html += "<h3>베트남 전시회</h3>" + listExpos(state.industry);
    if (state.sel) html += '<button type="button" class="primary" id="mkreport">보고서 만들기</button>';
    el.innerHTML = html;
    el.querySelectorAll("button[data-id]").forEach((b) => b.addEventListener("click", () => select(b.dataset.id)));
    const back = $("#back"); if (back) back.addEventListener("click", () => select(null));
    const mk = $("#mkreport"); if (mk) mk.addEventListener("click", openReport);
  }

  function renderLegend() {
    const m = activeMetric(), ok = valueOf(UNITS[0], m) !== null;
    $("#legend").innerHTML = ok
      ? "<span>하위 20%</span>" + COLORS.map((c) => '<i style="background:' + c + '"></i>').join("") + "<span>상위 20%</span>"
      : '<i style="background:' + NONE + '"></i><span>지표 없음</span>';
    const c = cat();
    let note = "";
    if (m === "proxy") note = c.proxy ? PROXY_NOTE[c.proxy] : "이 분류의 지역별 지표가 없어 색을 칠하지 않았습니다.";
    else note = "실제 통계 값입니다. 출처는 지역 상세에 표시됩니다.";
    $("#metricnote").textContent = note;
  }

  function render() {
    $("#curcat").textContent = cat().label;
    paint(); renderPanel(); renderLegend();
  }
  function select(id) {
    state.sel = id; render();
    if (id && window.matchMedia("(max-width: 860px)").matches) $("#panel").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // ---------- 보고서 ----------
  function reportHTML() {
    const c = cat(), m = c.market, met = activeMetric();
    const today = new Date().toISOString().slice(0, 10);
    const used = new Set(["wiki", "nso"]);
    const note = (k) => { used.add(k); return ""; };
    let h = '<div class="rp-head"><div class="rp-brand">VietRadar</div><div class="rp-date">' + today + "</div></div>";
    if (state.sel) {
      const u = byId[state.sel], sites = sitesFor(u);
      h += "<h1>" + u.ko + " (" + u.vi + ") · " + esc(c.label) + "</h1>" + (u.old ? "<p>2025년 통합: " + esc(u.old) + "</p>" : "") +
        "<table><tr><th>인구(2024년 말 추정)</th><td>" + fmt(u, "pop") + "</td><th>면적</th><td>" + u.area.toLocaleString("ko-KR") + " km²</td></tr>" +
        "<tr><th>인구밀도</th><td>" + fmt(u, "density") + "</td><th>권역</th><td>" + u.sub + "</td></tr>" +
        "<tr><th>GRDP 성장률 2025</th><td>" + u.g.toFixed(2) + "% (" + u.rg + "위/34)</td><th>경제 기여도 2025</th><td>" + u.c.toFixed(2) + "% (" + u.rc + "위/34)</td></tr></table>";
      if (valueOf(u, "proxy") !== null) h += "<p>" + esc(c.label) + " 대리 지표: <b>" + fmt(u, "proxy") + "</b></p>";
      h += "<h2>이 지역과 연결된 자료</h2>" + (sites.length ? "<ul>" + sites.map((s) => (note(s.src), "<li>" + esc(s.t) + "</li>")).join("") + "</ul>" : "<p>확인된 자료 없음</p>");
    } else {
      h += "<h1>베트남 전국 · " + esc(c.label) + "</h1>";
    }
    if (c.itemNote) h += "<p><i>" + esc(c.itemNote) + "</i></p>";
    h += "<h2>시장 현황 (전국)</h2>" + (m && m.facts.length ? "<ul>" + m.facts.map((f) => (note(f.src), "<li>" + esc(f.t) + "</li>")).join("") + "</ul>" : "<p>확인된 자료 없음</p>");
    h += "<h2>주요 판매사·기업 (전국)</h2>";
    if (m && m.sellers.length) h += "<ul>" + m.sellers.map((x) => (note(x.src), "<li><b>" + esc(x.n) + "</b> — " + esc(x.d) + "</li>")).join("") + "</ul>";
    else h += "<p>" + esc((m && m.gap) || "확인된 자료 없음") + "</p>";
    const rs = REPORTS[state.industry] || [], es = EXPOS[state.industry] || [];
    h += "<h2>해외시장정보 (KOTRA·무역협회)</h2>" + (rs.length ? "<ul>" + rs.map((r) => "<li>" + esc(r.t) + (r.y ? " (" + r.y + ")" : "") + " — " + esc(r.u) + "</li>").join("") + "</ul>" : "<p>확인된 자료 없음</p>");
    h += "<h2>베트남 전시회</h2>" + (es.length ? "<ul>" + es.map((e) => "<li><b>" + esc(e.n) + "</b> — " + esc(e.w) + " (" + esc(e.note) + ")</li>").join("") + "</ul><p>일정이 확정이 아닌 것이 많으므로 주최 측 공식 사이트로 확인하세요.</p>" : "<p>확인된 자료 없음</p>");
    if (valueOf(UNITS[0], met) !== null) {
      h += "<h2>상위 지역 ("+ esc(METRICS.find((x) => x.id === met).label) + ")</h2><table><tr><th>순위</th><th>지역</th><th>권역</th><th>값</th></tr>" +
        ranking(met).slice(0, 8).map((u, i) => "<tr><td>" + (i + 1) + "</td><td>" + u.ko + "</td><td>" + u.sub + "</td><td>" + fmt(u, met) + "</td></tr>").join("") + "</table>";
    }
    h += "<h2>출처</h2><ol class=\"srcs\">" + [...used].filter((k) => SRC[k]).map((k) => "<li>" + esc(SRC[k].label) + " — " + esc(SRC[k].url) + "</li>").join("") + "</ol>";
    h += '<p class="rp-note">※ "대리 지표"는 인구·경제 기여도·성장률 같은 실제 통계로 계산한 추정치이며, 해당 분류의 실제 판매량·점유율이 아닙니다. 성·시별 분류 판매 데이터와 기업별 지역 점유율은 공개 자료에서 확보하지 못했습니다. 판매사는 전국 단위 보도·보고서에 근거한 목록이며 순위나 점유율이 아닌 항목이 포함됩니다. 한국 제품의 진출 여부(Go/Stop) 판단은 컨설턴트가 합니다.</p>';
    return h;
  }
  function openReport() { $("#reportbody").innerHTML = reportHTML(); $("#modal").hidden = false; document.body.classList.add("modal-open"); $("#closeReport").focus(); }
  function closeReport() { $("#modal").hidden = true; document.body.classList.remove("modal-open"); }

  function downloadCSV() {
    const rows = [["지역(한국어)", "지역(베트남어)", "권역", "통합 전 지역", "인구(명, 2024말 추정)", "면적(km2)", "인구밀도(명/km2)", "GRDP성장률2025(%)", "경제기여도2025(%)", cat().label + " 대리지표(0-100)"]];
    UNITS.forEach((u) => rows.push([u.ko, u.vi, u.sub, u.old, u.pop, u.area, Math.round(u.density), u.g, u.c, valueOf(u, "proxy") === null ? "" : valueOf(u, "proxy")]));
    rows.push([]); rows.push(["출처", "인구·면적: " + SRC.wiki.url, "성장률·기여도: " + SRC.nso.url]);
    const csv = "﻿" + rows.map((r) => r.map((x) => '"' + String(x == null ? "" : x).replace(/"/g, '""') + '"').join(",")).join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.download = "VietRadar_34개성시.csv";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  // ---------- 시작 ----------
  try {
    const q = new URLSearchParams(location.hash.slice(1));
    const c = CATEGORIES.find((x) => x.id === q.get("cat"));
    if (c) { state.industry = INDUSTRIES.find((i) => i.products.includes(c.id)).id; state.product = c.id; }
    const iq = INDUSTRIES.find((i) => i.id === q.get("industry"));
    if (iq) { state.industry = iq.id; state.product = iq.products.length > 1 ? "all" : iq.products[0]; }
    if (byId[q.get("sel")]) state.sel = q.get("sel");
    if (METRICS.some((m) => m.id === q.get("metric"))) state.metric = q.get("metric");
  } catch (e) { /* 무시 */ }
  if (new URLSearchParams(location.hash.slice(1)).get("theme") === "light") document.documentElement.dataset.theme = "light";
  $("#selIndustry").addEventListener("change", (e) => {
    state.industry = e.target.value;
    const ind = INDUSTRIES.find((i) => i.id === state.industry);
    state.product = ind.products.length > 1 ? "all" : ind.products[0];
    state.item = null;
    buildPicker(); render();
  });
  $("#selProduct").addEventListener("change", (e) => {
    const v = e.target.value;
    if (v.includes("::")) { const k = v.indexOf("::"); state.product = v.slice(0, k); state.item = v.slice(k + 2); }
    else { state.product = v; state.item = null; }
    render();
  });
  buildMap(); buildPicker(); render();
  if (new URLSearchParams(location.hash.slice(1)).get("report")) openReport();
  $("#openReport").addEventListener("click", openReport);
  $("#closeReport").addEventListener("click", closeReport);
  $("#printReport").addEventListener("click", () => window.print());
  $("#csvReport").addEventListener("click", downloadCSV);
  $("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeReport(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#modal").hidden) closeReport(); });
})();
