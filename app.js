(function () {
  "use strict";

  const STORAGE_KEY = "securelearn_daily_v1";
  const DAY_MS = 24 * 60 * 60 * 1000;

  /* ---------- State ---------- */
  const defaultState = () => ({
    streak: 0,
    lastActiveDay: null,   // yyyy-mm-dd
    cpd: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    currentCorrectStreak: 0,
    bestCorrectStreak: 0,
    progress: {},          // moduleId -> { completed: [scenarioIndex], done: bool, introRead: bool }
    unlockedBadges: [],
    weekDays: []           // array of yyyy-mm-dd for days active this week
  });

  let state = load();
  let currentTab = "home";
  let activeScenario = null; // {moduleId, index}

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch (e) {
      return defaultState();
    }
  }
  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  /* ---------- Date helpers ---------- */
  function todayKey(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }
  function daysBetween(a, b) {
    return Math.round((new Date(b) - new Date(a)) / DAY_MS);
  }
  function weekdayLetters() {
    return ["M", "T", "W", "T", "F", "S", "S"];
  }
  function weekDatesStartingMonday(d = new Date()) {
    const day = d.getDay(); // 0 Sun..6 Sat
    const offsetToMonday = day === 0 ? -6 : 1 - day;
    const monday = new Date(d);
    monday.setHours(0, 0, 0, 0);
    monday.setDate(monday.getDate() + offsetToMonday);
    return Array.from({ length: 7 }, (_, i) => {
      const x = new Date(monday);
      x.setDate(monday.getDate() + i);
      return todayKey(x);
    });
  }

  /* ---------- Progression ---------- */
  function getModuleProgress(mod) {
    const p = state.progress[mod.id] || { completed: [], done: false, introRead: false };
    return {
      completed: p.completed || [],
      done: !!p.done,
      introRead: !!p.introRead,
      total: mod.scenarios.length,
      percent: Math.round(((p.completed || []).length / mod.scenarios.length) * 100)
    };
  }
  function markIntroRead(moduleId) {
    const p = state.progress[moduleId] || { completed: [], done: false, introRead: false };
    p.introRead = true;
    state.progress[moduleId] = p;
    save();
  }
  function currentModule() {
    // if an activeScenario is queued from the module list, prefer that module
    if (activeScenario) {
      const m = window.MODULES.find((x) => x.id === activeScenario.moduleId);
      if (m) return m;
    }
    for (const m of window.MODULES) {
      const p = getModuleProgress(m);
      if (!p.done) return m;
    }
    return window.MODULES[0];
  }
  function nextScenarioForModule(mod) {
    const p = getModuleProgress(mod);
    for (let i = 0; i < mod.scenarios.length; i++) {
      if (!p.completed.includes(i)) return i;
    }
    return null;
  }
  function dailyScenario() {
    const mod = currentModule();
    const idx = nextScenarioForModule(mod);
    if (idx == null) {
      // fall back to a random one from the current module
      return { moduleId: mod.id, index: 0, review: true };
    }
    return { moduleId: mod.id, index: idx, review: false };
  }

  function recordAnswer(moduleId, index, correct) {
    const mod = window.MODULES.find((m) => m.id === moduleId);
    if (!mod) return;
    const p = state.progress[moduleId] || { completed: [], done: false };
    state.totalAnswered++;
    if (correct) {
      state.totalCorrect++;
      state.currentCorrectStreak++;
      if (state.currentCorrectStreak > state.bestCorrectStreak) {
        state.bestCorrectStreak = state.currentCorrectStreak;
      }
      state.cpd = Math.round((state.cpd + 0.5) * 10) / 10;
      if (!p.completed.includes(index)) p.completed.push(index);
      if (p.completed.length >= mod.scenarios.length) p.done = true;
    } else {
      state.currentCorrectStreak = 0;
    }
    state.progress[moduleId] = p;

    const today = todayKey();
    if (state.lastActiveDay !== today) {
      if (state.lastActiveDay && daysBetween(state.lastActiveDay, today) === 1) {
        state.streak++;
      } else {
        state.streak = 1;
      }
      state.lastActiveDay = today;
    }
    const wk = weekDatesStartingMonday();
    state.weekDays = (state.weekDays || []).filter((d) => wk.includes(d));
    if (!state.weekDays.includes(today)) state.weekDays.push(today);

    checkBadges();
    save();
  }

  function modulesCompletedCount() {
    return window.MODULES.reduce((acc, m) => acc + (getModuleProgress(m).done ? 1 : 0), 0);
  }

  function checkBadges() {
    const ctx = {
      streak: state.streak,
      cpd: state.cpd,
      totalAnswered: state.totalAnswered,
      totalCorrect: state.totalCorrect,
      bestCorrectStreak: state.bestCorrectStreak,
      modulesCompleted: modulesCompletedCount()
    };
    window.BADGES.forEach((b) => {
      if (b.test(ctx) && !state.unlockedBadges.includes(b.id)) {
        state.unlockedBadges.push(b.id);
        toast(`\u{1F3C5} Badge unlocked: ${b.name}`);
      }
    });
  }

  /* ---------- UI helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const k in attrs) {
        if (k === "class") node.className = attrs[k];
        else if (k === "html") node.innerHTML = attrs[k];
        else if (k.startsWith("on") && typeof attrs[k] === "function") {
          node.addEventListener(k.substring(2), attrs[k]);
        } else if (attrs[k] != null) node.setAttribute(k, attrs[k]);
      }
    }
    (children || []).forEach((c) => {
      if (c == null) return;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }
  let toastTimer = null;
  function toast(msg) {
    let t = $(".toast");
    if (!t) {
      t = el("div", { class: "toast" });
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* ---------- Views ---------- */
  function renderStats() {
    $("#streakCount").textContent = state.streak;
    $("#cpdCount").textContent = state.cpd;
  }

  function renderProgressCard() {
    const mod = currentModule();
    const p = getModuleProgress(mod);
    const wk = weekDatesStartingMonday();
    const letters = weekdayLetters();

    const days = el("div", { class: "days" },
      wk.map((d, i) => el("div", {
        class: "day-dot" + (state.weekDays.includes(d) ? " done" : "")
      }, [letters[i]]))
    );

    const bar = el("div", { class: "progress-bar" }, [el("span", { style: `width:${p.percent}%` })]);
    return el("div", { class: "card progress-card" }, [
      el("div", { class: "row" }, [
        el("div", { class: "title" }, [`Module ${window.MODULES.indexOf(mod) + 1}: ${mod.title}`]),
        el("div", { class: "percent" }, [`${p.completed.length}/${p.total} (${p.percent}%)`])
      ]),
      bar,
      days
    ]);
  }

  function renderScenarioCard(sel) {
    const mod = window.MODULES.find((m) => m.id === sel.moduleId);
    const scenario = mod.scenarios[sel.index];
    let answered = false;
    let selected = null;

    const optionsWrap = el("div", { class: "options" });
    scenario.options.forEach((opt, i) => {
      const btn = el("button", {
        class: "option",
        type: "button",
        onclick: () => {
          if (answered) return;
          answered = true;
          selected = i;
          const correct = i === scenario.correct;
          // mark buttons
          Array.from(optionsWrap.children).forEach((c, idx) => {
            c.disabled = true;
            if (idx === scenario.correct) {
              c.classList.add("correct");
              c.appendChild(el("span", { class: "check" }, ["\u2714"]));
            } else if (idx === i) {
              c.classList.add("wrong");
              c.appendChild(el("span", { class: "cross" }, ["\u2716"]));
            }
          });
          const expl = el("div", { class: "explanation" + (correct ? "" : " bad") }, [
            el("strong", null, [correct ? "Correct!" : "Not quite."]),
            scenario.explain
          ]);
          card.appendChild(expl);

          recordAnswer(sel.moduleId, sel.index, correct);
          renderStats();

          const nextBtn = el("button", {
            class: "primary-btn",
            onclick: () => {
              activeScenario = null;
              const nextIdx = nextScenarioForModule(mod);
              if (nextIdx == null) {
                renderCompletion(mod);
              } else {
                go("home");
              }
            }
          }, [nextScenarioForModule(mod) == null ? "Finish module" : "Continue"]);
          card.appendChild(nextBtn);
        }
      }, [opt]);
      optionsWrap.appendChild(btn);
    });

    const card = el("div", { class: "card scenario" }, [
      el("span", { class: "tag" }, [`SCENARIO: ${scenario.tag}`]),
      el("div", { class: "q" }, [scenario.prompt]),
      optionsWrap
    ]);
    return card;
  }

  function renderCompletion(mod) {
    const view = $("#view");
    view.innerHTML = "";
    view.appendChild(el("div", { class: "complete" }, [
      el("div", { class: "big" }, ["\u{1F389}"]),
      el("h2", null, [`Module complete: ${mod.title}`]),
      el("p", null, ["Great work. Your progress is saved."]),
      el("div", { class: "rewards" }, [
        el("div", { class: "reward-pill" }, [`+${mod.scenarios.length * 0.5} points`]),
        el("div", { class: "reward-pill" }, [`\u{1F525} ${state.streak}-day streak`])
      ]),
      el("button", { class: "primary-btn", onclick: () => go("modules") }, ["See all modules"])
    ]));
  }

  function renderIntroCard(mod) {
    const intro = mod.intro;
    const sections = (intro && intro.sections) || [];
    const minutes = (intro && intro.minutes) || 5;
    const wrap = el("div", { class: "card intro-card" });
    wrap.appendChild(el("span", { class: "tag" }, ["BRIEFING"]));
    wrap.appendChild(el("div", { class: "intro-title" }, [mod.title]));
    wrap.appendChild(el("div", { class: "intro-sub" }, [mod.summary]));
    sections.forEach((s) => {
      wrap.appendChild(el("div", { class: "intro-heading" }, [s.heading]));
      wrap.appendChild(el("div", { class: "intro-body" }, [s.body]));
    });
    if (Array.isArray(mod.sources) && mod.sources.length) {
      wrap.appendChild(el("div", { class: "intro-heading" }, ["Read more"]));
      const list = el("ul", { class: "intro-sources" });
      mod.sources.forEach((src) => {
        const link = el("a", {
          href: src.url, target: "_blank", rel: "noopener noreferrer"
        }, [src.title]);
        list.appendChild(el("li", null, [link]));
      });
      wrap.appendChild(list);
    }
    wrap.appendChild(el("button", {
      class: "primary-btn",
      onclick: () => {
        markIntroRead(mod.id);
        go("home");
      }
    }, ["I've read it \u2014 start today's challenge"]));
    return wrap;
  }

  function viewHome() {
    const view = $("#view");
    view.innerHTML = "";
    view.appendChild(el("div", { class: "section-label" }, ["Current Progress"]));
    view.appendChild(renderProgressCard());

    const mod = currentModule();
    const p = getModuleProgress(mod);
    if (!p.introRead && mod.intro) {
      view.appendChild(el("div", { class: "section-label" }, ["Briefing"]));
      view.appendChild(renderIntroCard(mod));
      return;
    }

    view.appendChild(el("div", { class: "section-label" }, ["Daily Micro-Challenge"]));
    const sel = activeScenario || dailyScenario();
    activeScenario = sel;
    view.appendChild(renderScenarioCard(sel));
  }

  function viewModules() {
    const view = $("#view");
    view.innerHTML = "";
    view.appendChild(el("div", { class: "section-label" }, ["All Modules"]));
    window.MODULES.forEach((mod, i) => {
      const p = getModuleProgress(mod);
      const row = el("div", { class: "module-row", onclick: () => {
          const idx = nextScenarioForModule(mod);
          activeScenario = { moduleId: mod.id, index: idx == null ? 0 : idx };
          // if intro not yet read, force it to appear first
          go("home");
        }
      }, [
        el("div", { class: "icon", html: mod.icon }),
        el("div", { class: "meta" }, [
          el("div", { class: "t" }, [`${i + 1}. ${mod.title}`]),
          el("div", { class: "s" }, [mod.summary]),
          el("div", { class: "progress-bar" }, [el("span", { style: `width:${p.percent}%` })])
        ]),
        el("div", { class: "chev" }, [p.done ? "\u2713" : "\u203A"])
      ]);
      view.appendChild(row);
    });
  }

  function viewAchievements() {
    const view = $("#view");
    view.innerHTML = "";
    view.appendChild(el("div", { class: "section-label" }, ["Your Stats"]));
    view.appendChild(el("div", { class: "card" }, [
      el("div", { class: "row", style: "display:flex;justify-content:space-between;font-size:14px" }, [
        el("div", null, [`\u{1F525} Streak: `, el("strong", null, [String(state.streak)])]),
        el("div", null, [`\u{1F48E} Points: `, el("strong", null, [String(state.cpd)])])
      ]),
      el("div", { style: "margin-top:8px;font-size:13px;color:#667085" }, [
        `Answered: ${state.totalAnswered} \u00b7 Correct: ${state.totalCorrect} \u00b7 Best run: ${state.bestCorrectStreak}`
      ])
    ]));
    view.appendChild(el("div", { class: "section-label" }, ["Badges"]));
    const grid = el("div", { class: "badge-grid" });
    window.BADGES.forEach((b) => {
      const unlocked = state.unlockedBadges.includes(b.id);
      grid.appendChild(el("div", { class: "badge" + (unlocked ? "" : " locked") }, [
        el("div", { class: "emoji" }, [b.emoji]),
        el("div", { class: "name" }, [b.name]),
        el("div", { class: "desc" }, [b.desc])
      ]));
    });
    view.appendChild(grid);
  }

  function viewSettings() {
    const view = $("#view");
    view.innerHTML = "";
    view.appendChild(el("div", { class: "section-label" }, ["Content"]));
    view.appendChild(el("div", { class: "setting-row" }, [
      el("div", null, [
        el("div", { class: "label" }, [`${window.MODULES.length} modules loaded`]),
        el("div", { class: "val" }, [`${window.MODULES.reduce((a,m)=>a+m.scenarios.length,0)} scenarios total`])
      ])
    ]));
    view.appendChild(el("div", { class: "section-label" }, ["Data"]));
    view.appendChild(el("div", { class: "setting-row" }, [
      el("div", null, [
        el("div", { class: "label" }, ["Reset progress"]),
        el("div", { class: "val" }, ["Clears streak, points, badges, progress"])
      ]),
      el("button", { class: "ghost-btn", onclick: () => {
        if (confirm("Reset all progress?")) {
          state = defaultState();
          save();
          renderStats();
          go("home");
        }
      } }, ["Reset"])
    ]));
    view.appendChild(el("div", { style: "text-align:center;margin-top:20px;color:#9aa3b4;font-size:12px" }, [
      "SecureLearn Daily \u00b7 Prototype v0.1"
    ]));
  }

  /* ---------- Router ---------- */
  function go(tab) {
    currentTab = tab;
    document.querySelectorAll(".tab").forEach((t) => {
      t.classList.toggle("active", t.getAttribute("data-tab") === tab);
    });
    if (tab === "home") viewHome();
    else if (tab === "modules") viewModules();
    else if (tab === "achievements") viewAchievements();
    else if (tab === "settings") viewSettings();
    $("#view").scrollTop = 0;
  }

  /* ---------- Init ---------- */
  function init() {
    renderStats();
    document.querySelectorAll(".tab").forEach((t) => {
      t.addEventListener("click", () => go(t.getAttribute("data-tab")));
    });
    // reset correct-streak at midnight transitions handled implicitly by recordAnswer
    // purge old weekDays that are not in this week
    state.weekDays = (state.weekDays || []).filter((d) => weekDatesStartingMonday().includes(d));
    save();
    go("home");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
