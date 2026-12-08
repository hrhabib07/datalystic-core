import { pages } from "../content/pages";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function meta(name: string): string {
  return document.querySelector(`meta[name="${name}"]`)?.getAttribute("content")?.trim() ?? "";
}

function setActiveNav(): void {
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const match = pages.find((page) => page.route === path);
  document.querySelectorAll<HTMLAnchorElement>(".nav a[data-nav]").forEach((link) => {
    link.classList.toggle("active", Boolean(match?.nav && link.dataset.nav === match.nav));
  });
  document.querySelectorAll<HTMLAnchorElement>(".drawer a.d-link").forEach((link) => {
    const href = link.getAttribute("href") ?? "";
    link.classList.toggle("on", href === path);
  });
}

function focusable(root: ParentNode): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => !el.hasAttribute("disabled") && el.tabIndex !== -1);
}

function openMenu(): void {
  const drawer = document.getElementById("site-drawer");
  document.body.classList.add("nav-open");
  drawer?.setAttribute("aria-hidden", "false");
  document.getElementById("menu-open")?.setAttribute("aria-expanded", "true");
  window.setTimeout(() => {
    drawer?.querySelector<HTMLElement>("input, button, a")?.focus();
  }, 0);
}

function closeMenu(): void {
  const drawer = document.getElementById("site-drawer");
  document.body.classList.remove("nav-open");
  drawer?.setAttribute("aria-hidden", "true");
  document.getElementById("menu-open")?.setAttribute("aria-expanded", "false");
  document.getElementById("menu-open")?.focus();
}

function trapMenu(event: KeyboardEvent): void {
  if (!document.body.classList.contains("nav-open")) return;
  if (event.key === "Escape") {
    event.preventDefault();
    closeMenu();
    return;
  }
  if (event.key !== "Tab") return;
  const drawer = document.getElementById("site-drawer");
  if (!drawer) return;
  const items = focusable(drawer);
  if (items.length === 0) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (!first || !last) return;
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function previewState(): void {
  const params = new URLSearchParams(window.location.search);
  if (params.get("nav") === "open") openMenu();
  const menu = params.get("menu");
  if (menu) document.querySelector(".header")?.classList.add(`open-${menu}`);
}

function bindMenu(): void {
  document.getElementById("menu-open")?.addEventListener("click", () => {
    if (document.body.classList.contains("nav-open")) closeMenu();
    else openMenu();
  });
  document.getElementById("menu-close")?.addEventListener("click", closeMenu);
  document.addEventListener("keydown", trapMenu);
  document.querySelectorAll(".drawer a").forEach((link) => {
    link.addEventListener("click", () => closeMenu());
  });
}

type Hit = { href: string; title: string; description: string };

function searchHits(query: string): Hit[] {
  const q = query.trim().toLowerCase();
  const pool = pages.filter((page) => !page.route.startsWith("/portal"));
  if (!q) return pool.slice(0, 8).map(toHit);
  return pool
    .filter((page) => `${page.title} ${page.description} ${page.route}`.toLowerCase().includes(q))
    .slice(0, 8)
    .map(toHit);
}

function toHit(page: { route: string; title: string; description: string }): Hit {
  return { href: page.route, title: page.title.replace(" · Datalystic Core", ""), description: page.description };
}

function renderHits(list: HTMLElement, hits: Hit[]): void {
  list.replaceChildren();
  if (hits.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No matching pages.";
    list.append(li);
    return;
  }
  for (const hit of hits) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = hit.href;
    const strong = document.createElement("b");
    strong.textContent = hit.title;
    const small = document.createElement("small");
    small.textContent = hit.description;
    a.append(strong, small);
    li.append(a);
    list.append(li);
  }
}

function bindSearch(): void {
  const pop = document.getElementById("search-pop");
  const input = document.getElementById("search-input") as HTMLInputElement | null;
  const results = document.getElementById("search-results");
  document.querySelector("[data-search-open]")?.addEventListener("click", () => {
    if (!pop || !input || !results) return;
    pop.hidden = false;
    renderHits(results, searchHits(""));
    input.value = "";
    input.focus();
  });
  pop?.addEventListener("click", (event) => {
    if (event.target === pop) pop.hidden = true;
  });
  input?.addEventListener("input", () => {
    if (results) renderHits(results, searchHits(input.value));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && pop && !pop.hidden) {
      pop.hidden = true;
      document.querySelector<HTMLElement>("[data-search-open]")?.focus();
    }
  });

  const drawerInput = document.getElementById("drawer-search") as HTMLInputElement | null;
  if (drawerInput) {
    const hits = document.createElement("ul");
    hits.className = "search-hits";
    hits.hidden = true;
    drawerInput.parentElement?.insertAdjacentElement("afterend", hits);
    drawerInput.addEventListener("input", () => {
      const found = searchHits(drawerInput.value);
      hits.hidden = drawerInput.value.trim().length === 0;
      renderHits(hits, drawerInput.value.trim() ? found : []);
    });
  }
}

function fieldError(field: Element, message: string): void {
  field.classList.add("error");
  const wrap = field.closest(".field") ?? field.parentElement;
  if (!wrap || wrap.querySelector(".err-msg")) return;
  const msg = document.createElement("span");
  msg.className = "err-msg";
  msg.textContent = message;
  wrap.append(msg);
}

function clearErrors(root: ParentNode): void {
  root.querySelectorAll(".error").forEach((el) => el.classList.remove("error"));
  root.querySelectorAll(".err-msg").forEach((el) => el.remove());
}

function endpointFor(kind: string): string {
  if (kind === "contact") return meta("contact-endpoint");
  return meta("join-endpoint");
}

function collect(root: ParentNode): Record<string, string> {
  const data: Record<string, string> = {};
  root.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>("input[name], textarea[name], select[name]").forEach((field) => {
    if (field instanceof HTMLInputElement && field.type === "checkbox") {
      data[field.name] = field.checked ? "yes" : "";
      return;
    }
    data[field.name] = field.value.trim();
  });
  const chips = [...root.querySelectorAll<HTMLElement>("[data-chip-group] .chip.on, [data-chip-group] .chip[aria-pressed='true']")];
  if (chips.length) data.interests = chips.map((chip) => chip.textContent?.trim() ?? "").filter(Boolean).join(", ");
  return data;
}

function validate(root: ParentNode): boolean {
  clearErrors(root);
  let ok = true;
  root.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>("input, textarea, select").forEach((field) => {
    if (field instanceof HTMLInputElement && field.type === "checkbox") {
      if (field.required && !field.checked) {
        ok = false;
        fieldError(field, "Please confirm this to continue.");
      }
      return;
    }
    const value = field.value.trim();
    if (field.required && !value) {
      ok = false;
      fieldError(field, "This field is required.");
      return;
    }
    if (field instanceof HTMLInputElement && field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      ok = false;
      fieldError(field, "Enter a valid email address.");
    }
  });
  return ok;
}

function showSuccess(root: HTMLElement, sent: boolean): void {
  let box = root.querySelector<HTMLElement>(".form-success");
  if (!box) {
    box = document.createElement("div");
    box.className = "form-success";
    box.setAttribute("role", "status");
    root.prepend(box);
  }
  box.hidden = false;
  const title = document.createElement("b");
  title.textContent = sent ? "Sent" : "Saved on this page";
  const text = document.createElement("p");
  text.textContent = sent
    ? "The form service accepted this submission."
    : "The form checked out. It is not connected to a mailbox yet, so nothing was sent. Add a form endpoint in src/content/site.ts when you are ready.";
  box.replaceChildren(title, text);
  root.querySelectorAll<HTMLElement>("[data-submit]").forEach((button) => {
    button.setAttribute("hidden", "");
  });
}

async function submitCard(button: HTMLElement): Promise<void> {
  const root = button.closest<HTMLElement>(".card, form, section") ?? button.parentElement;
  if (!root) return;
  if (!validate(root)) return;
  const kind = button.dataset.submit ?? "contact";
  const endpoint = endpointFor(kind);
  const payload = collect(root);
  payload.form = kind;
  if (!endpoint) {
    showSuccess(root, false);
    return;
  }
  button.setAttribute("aria-busy", "true");
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error(String(response.status));
    showSuccess(root, true);
  } catch {
    fieldError(button, "The form service did not accept this. Nothing was sent.");
  } finally {
    button.removeAttribute("aria-busy");
  }
}

function bindForms(): void {
  document.querySelectorAll<HTMLElement>("[data-submit]").forEach((button) => {
    button.addEventListener("click", () => {
      void submitCard(button);
    });
  });
  document.querySelectorAll<HTMLElement>("[data-chip-group] .chip").forEach((chip) => {
    chip.setAttribute("role", "button");
    chip.tabIndex = 0;
    if (!chip.hasAttribute("aria-pressed")) chip.setAttribute("aria-pressed", chip.classList.contains("on") ? "true" : "false");
    const toggle = () => {
      const pressed = chip.getAttribute("aria-pressed") !== "true";
      chip.setAttribute("aria-pressed", pressed ? "true" : "false");
      chip.classList.toggle("on", pressed);
    };
    chip.addEventListener("click", toggle);
    chip.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle();
      }
    });
  });

  const team = new URLSearchParams(window.location.search).get("team");
  if (team) {
    const select = document.querySelector<HTMLSelectElement>('select[name="team"]');
    if (select) {
      const option = [...select.options].find((item) => item.value === team);
      if (option) select.value = team;
    }
  }
}

function bindFilters(): void {
  document.querySelectorAll<HTMLElement>(".tabs").forEach((tabs) => {
    const links = [...tabs.querySelectorAll<HTMLAnchorElement>("a")];
    if (links.some((link) => link.getAttribute("href")?.startsWith("#") && link.getAttribute("href") !== "#")) return;
    links.forEach((link) => {
      if (!link.getAttribute("href")) link.setAttribute("href", "#");
      link.addEventListener("click", (event) => {
        const label = link.textContent?.trim() ?? "";
        if (!label) return;
        event.preventDefault();
        links.forEach((item) => item.classList.toggle("on", item === link));
        if (isFilter(label)) applyFilter(tabs, label);
        else scrollToLabel(label);
      });
    });
  });
}

function isFilter(label: string): boolean {
  return ["All", "Ongoing", "Planned", "Completed", "Programme", "Recruitment", "Deadline", "Notice"].includes(label);
}

function applyFilter(tabs: HTMLElement, label: string): void {
  const section = tabs.closest("section") ?? tabs.parentElement ?? document.body;
  const wider = section.parentElement ?? section;
  const cards = [...wider.querySelectorAll<HTMLElement>(".grid > a.card, a.list-item")];
  const filter = label.toLowerCase();
  let shown = 0;
  for (const card of cards) {
    const badge = card.querySelector(".badge, .status")?.textContent?.toLowerCase() ?? "";
    const match =
      filter === "all" ||
      (filter === "planned" && (badge.includes("planned") || badge.includes("proposed"))) ||
      badge.includes(filter);
    card.classList.toggle("is-hidden", !match);
    card.toggleAttribute("hidden", !match);
    if (match) shown += 1;
  }
  const count = [...section.querySelectorAll("span")].find((node) => /\d+\s+items/.test(node.textContent ?? ""));
  if (count) count.textContent = `${shown} items`;
}

function scrollToLabel(label: string): void {
  const map: Record<string, string> = {
    "Paper 2": "Paper 2",
    "Paper 1": "Paper 1",
    "How it works": "Submission",
  };
  const needle = (map[label] ?? label).toLowerCase();
  const heading = [...document.querySelectorAll("h2, h3")].find((node) => node.textContent?.toLowerCase().includes(needle));
  heading?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function bindAnchors(): void {
  document.querySelectorAll<HTMLAnchorElement>(".anchors a").forEach((link) => {
    link.addEventListener("click", () => {
      link.parentElement?.querySelectorAll("a").forEach((item) => item.classList.remove("on"));
      link.classList.add("on");
    });
  });
}

function bindPageSearch(): void {
  document.querySelectorAll<HTMLInputElement>("main .search-box input").forEach((input) => {
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      document.querySelectorAll<HTMLElement>("main .list-item, main tbody tr, main .card.hover").forEach((row) => {
        const match = !q || (row.textContent?.toLowerCase().includes(q) ?? false);
        row.toggleAttribute("hidden", !match);
      });
    });
  });
}

function bindAccordions(): void {
  document.querySelectorAll<HTMLElement>(".acc").forEach((group) => {
    const questions = [...group.querySelectorAll<HTMLElement>(":scope > div > .q")];
    questions.forEach((question, index) => {
      const item = question.parentElement;
      const answer = item?.querySelector<HTMLElement>(".a");
      if (!item || !answer) return;
      const openFirst = index === 0;
      question.setAttribute("role", "button");
      question.tabIndex = 0;
      question.setAttribute("aria-expanded", openFirst ? "true" : "false");
      answer.hidden = !openFirst;
      const toggle = () => {
        const open = question.getAttribute("aria-expanded") !== "true";
        question.setAttribute("aria-expanded", open ? "true" : "false");
        answer.hidden = !open;
      };
      question.addEventListener("click", toggle);
      question.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggle();
        }
      });
    });
  });
}

function bindPortalLogin(): void {
  const link = document.querySelector<HTMLAnchorElement>('a.btn[href="/portal"]');
  if (!link || !window.location.pathname.endsWith("/portal/login")) return;
  link.addEventListener("click", () => {
    sessionStorage.setItem("dc-portal-prototype", "1");
  });
}

setActiveNav();
bindMenu();
previewState();
bindSearch();
bindForms();
bindFilters();
bindAnchors();
bindPageSearch();
bindAccordions();
bindPortalLogin();
