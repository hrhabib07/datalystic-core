import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const design = "C:/Users/HABIB/Downloads/Datalystic-Core-Cursor-Handoff/datalystic-core-cursor-handoff/02-design-html";

const links = {
  "index.html": "/",
  "about.html": "/about",
  "history.html": "/history",
  "governance.html": "/governance",
  "teams.html": "/teams",
  "team-coordination-information.html": "/teams/coordination-information",
  "team-website-management.html": "/teams/website-management",
  "team-content.html": "/teams/content",
  "team-social-media.html": "/teams/social-media",
  "team-community-growth.html": "/teams/community-growth",
  "team-research.html": "/teams/research",
  "team-design.html": "/teams/design",
  "team-documentation.html": "/teams/documentation",
  "programmes.html": "/programmes",
  "literature-review.html": "/programmes/literature-review",
  "paper-2.html": "/programmes/literature-review/paper-2",
  "research-sessions.html": "/programmes/research-sessions",
  "points.html": "/points",
  "recognition.html": "/recognition",
  "updates.html": "/updates",
  "resources.html": "/resources",
  "join.html": "/join",
  "contact.html": "/contact",
  "members.html": "/members",
  "privacy.html": "/privacy",
  "portal-login.html": "/portal/login",
  "portal.html": "/portal",
  "portal-tasks.html": "/portal/tasks",
  "portal-points.html": "/portal/points",
  "portal-team.html": "/portal/team",
};

const pages = [
  ["index.html", "src/pages/index.astro", "/"],
  ["about.html", "src/pages/about.astro", "/about"],
  ["history.html", "src/pages/history.astro", "/history"],
  ["governance.html", "src/pages/governance.astro", "/governance"],
  ["teams.html", "src/pages/teams.astro", "/teams"],
  ["team-coordination-information.html", "src/pages/teams/coordination-information.astro", "/teams/coordination-information"],
  ["team-website-management.html", "src/pages/teams/website-management.astro", "/teams/website-management"],
  ["team-content.html", "src/pages/teams/content.astro", "/teams/content"],
  ["team-social-media.html", "src/pages/teams/social-media.astro", "/teams/social-media"],
  ["team-community-growth.html", "src/pages/teams/community-growth.astro", "/teams/community-growth"],
  ["team-research.html", "src/pages/teams/research.astro", "/teams/research"],
  ["team-design.html", "src/pages/teams/design.astro", "/teams/design"],
  ["team-documentation.html", "src/pages/teams/documentation.astro", "/teams/documentation"],
  ["programmes.html", "src/pages/programmes/index.astro", "/programmes"],
  ["literature-review.html", "src/pages/programmes/literature-review/index.astro", "/programmes/literature-review"],
  ["paper-2.html", "src/pages/programmes/literature-review/paper-2.astro", "/programmes/literature-review/paper-2"],
  ["research-sessions.html", "src/pages/programmes/research-sessions.astro", "/programmes/research-sessions"],
  ["points.html", "src/pages/points.astro", "/points"],
  ["recognition.html", "src/pages/recognition.astro", "/recognition"],
  ["updates.html", "src/pages/updates.astro", "/updates"],
  ["resources.html", "src/pages/resources.astro", "/resources"],
  ["join.html", "src/pages/join.astro", "/join"],
  ["contact.html", "src/pages/contact.astro", "/contact"],
  ["members.html", "src/pages/members.astro", "/members"],
  ["privacy.html", "src/pages/privacy.astro", "/privacy"],
  ["portal-login.html", "src/pages/portal/login.astro", "/portal/login"],
  ["portal.html", "src/pages/portal/index.astro", "/portal"],
  ["portal-tasks.html", "src/pages/portal/tasks.astro", "/portal/tasks"],
  ["portal-points.html", "src/pages/portal/points.astro", "/portal/points"],
  ["portal-team.html", "src/pages/portal/team.astro", "/portal/team"],
];

const teamOptions = [
  ["coordination-information", "Coordination &amp; Information"],
  ["website-management", "Website Management"],
  ["content", "Content"],
  ["social-media", "Social Media"],
  ["community-growth", "Community Growth"],
  ["research", "Research"],
  ["design", "Design"],
  ["documentation", "Documentation"],
];

function squash(html) {
  return html.replace(/>\s+</g, "><").trim();
}

function rewrite(html) {
  html = html.replace(/href="([^"]+)"/g, (full, href) => {
    if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("#")) return full;
    const hashAt = href.indexOf("#");
    const file = hashAt === -1 ? href : href.slice(0, hashAt);
    const hash = hashAt === -1 ? "" : href.slice(hashAt);
    if (links[file]) return `href="${links[file]}${hash}"`;
    if (file.startsWith("assets/")) return `href="/brand/${file.slice("assets/".length)}${hash}"`;
    return full;
  });
  html = html.replace(/src="assets\//g, 'src="/brand/');
  return html;
}

function must(html, from, to, label) {
  if (!html.includes(from)) {
    console.warn("MISSING:", label);
    return html;
  }
  return html.replace(from, to);
}

function swapButton(html, labelText, className, submitKind) {
  const pattern = new RegExp(`<a href="#" class="${className}">${labelText}([\\s\\S]*?)</a>`);
  if (!pattern.test(html)) {
    console.warn("MISSING button:", labelText);
    return html;
  }
  return html.replace(pattern, `<button type="button" class="${className}" data-submit="${submitKind}">${labelText}$1</button>`);
}

function input(html, label, id, name, type, placeholder, required) {
  const from = `<label>${label}</label><input class="input" placeholder="${placeholder}">`;
  const req = required ? " required" : "";
  const to = `<label for="${id}">${label}</label><input class="input" id="${id}" name="${name}" type="${type}" autocomplete="${type === "email" ? "email" : "name"}" placeholder="${placeholder}"${req}>`;
  return must(html, from, to, label);
}

function selectBox(html, label, id, name, options, required, placeholder) {
  const from = `<div class="field"><label>${label}</label><div class="select">${placeholder}</div></div>`;
  const req = required ? " required" : "";
  const opts = options.map((option) => `<option value="${option[0]}">${option[1]}</option>`).join("");
  const empty = required ? `<option value="">Select</option>` : `<option value="">${placeholder}</option>`;
  const to = `<div class="field"><label for="${id}">${label}</label><select class="select" id="${id}" name="${name}"${req}>${empty}${opts}</select></div>`;
  return must(html, from, to, `select ${label}`);
}

function insertAnswer(html, question, answer) {
  const at = html.indexOf(question);
  if (at < 0) {
    console.warn("MISSING question:", question);
    return html;
  }
  const close = html.indexOf("</div></div>", at);
  if (close < 0) return html;
  const split = close + "</div>".length;
  return `${html.slice(0, split)}<div class="a">${answer}</div>${html.slice(split)}`;
}

const programmeForm = `<section class="section" id="programme-form"><div class="container" style="max-width:760px"><div class="card" style="padding:36px"><div class="row" style="justify-content:space-between;gap:10px;flex-wrap:wrap"><h3>Programme application</h3><span class="badge b-proposed">Separate from membership</span></div><p style="font-size:14.5px;margin:8px 0 22px">Use this form for a programme such as Literature Review. The next intake is TBA.</p><div class="grid g2" style="gap:16px"><div class="field"><label for="prog-name">Full name *</label><input class="input" id="prog-name" name="fullName" required placeholder="Your full name"></div><div class="field"><label for="prog-email">Email *</label><input class="input" id="prog-email" name="email" type="email" required placeholder="you@example.com"></div></div><div style="display:grid;gap:16px;margin-top:16px"><div class="field"><label for="prog-institution">Institution *</label><input class="input" id="prog-institution" name="institution" required placeholder="University or institution"></div><div class="field"><label for="prog-programme">Programme *</label><select class="select" id="prog-programme" name="programme" required><option value="">Select</option><option value="literature-review">Literature Review</option><option value="research-sessions">Research Sessions</option></select></div><div class="field"><label for="prog-why">Why this programme? *</label><textarea class="textarea" id="prog-why" name="reason" required placeholder="A few sentences"></textarea></div></div><label class="check" style="margin-top:18px"><input type="checkbox" name="consent" required>I agree to follow the community guidelines and Code of Conduct.</label><div style="margin-top:22px"><button type="button" class="btn btn-primary btn-block" data-submit="programme">Submit programme application</button></div><p style="font-size:12.5px;color:var(--subtle);margin-top:10px;text-align:center">Stays in the browser until a form endpoint is set in the site config.</p></div></div></section>`;

function enhanceJoin(html) {
  html = html.replace('href="#" class="btn btn-outline">Apply for a programme', 'href="#programme-form" class="btn btn-outline">Apply for a programme');
  if (!html.includes('href="#programme-form"')) console.warn("MISSING programme link");
  html = input(html, "Full name *", "join-name", "fullName", "text", "Your full name", true);
  html = input(html, "Email *", "join-email", "email", "email", "you@example.com", true);
  html = input(html, "WhatsApp number *", "join-phone", "whatsapp", "tel", "+880", true);
  html = input(html, "Institution *", "join-institution", "institution", "text", "University or institution", true);
  html = input(html, "Department *", "join-department", "department", "text", "e.g. Statistics, Public Health", true);
  html = selectBox(
    html,
    "Academic year *",
    "join-year",
    "academicYear",
    [["1st year", "1st year"], ["2nd year", "2nd year"], ["3rd year", "3rd year"], ["4th year", "4th year"], ["masters", "Master's"], ["phd", "PhD"], ["other", "Other"]],
    true,
    "Select",
  );
  html = selectBox(
    html,
    "Which activities interest you?",
    "join-activity",
    "activity",
    ["Literature Review", "Research Sessions", "Working Teams", "Not sure yet"].map((value) => [value, value]),
    false,
    "Select",
  );
  html = must(
    html,
    '<div class="field"><label>Weekly availability</label><div class="select">Select</div><small style=font-size:13px;color:var(--subtle)>An estimate is fine.</small></div>',
    '<div class="field"><label for="join-availability">Weekly availability</label><select class="select" id="join-availability" name="availability"><option value="">Select</option><option>Under 2 hours</option><option>2–5 hours</option><option>More than 5 hours</option><option>It varies</option></select><small style="font-size:13px;color:var(--subtle)">An estimate is fine.</small></div>',
    "weekly availability",
  );
  html = html.replace(
    /<label>Why do you want to join\? \*<\/label><textarea class="textarea" placeholder="A few sentences">\s*<\/textarea>/,
    '<label for="join-why">Why do you want to join? *</label><textarea class="textarea" id="join-why" name="reason" required placeholder="A few sentences"></textarea>',
  );
  html = html.replace(
    /<div class="field" style="margin-top:16px"><label>Interests<\/label><div class="pill-cloud">([\s\S]*?)<\/div><\/div>/,
    (_, inner) => {
      const chips = inner
        .replace(/ style="[^"]*"/g, "")
        .replaceAll('class="chip on"', 'class="chip on" aria-pressed="true"')
        .replaceAll('class="chip"', 'class="chip" aria-pressed="false"');
      return `<div class="field" style="margin-top:16px"><label id="join-interests">Interests</label><div class="pill-cloud" data-chip-group="interests" aria-labelledby="join-interests">${chips}</div></div>`;
    },
  );
  html = must(
    html,
    '<label class="check" style="margin-top:20px;display:flex;gap:10px;font-size:14.5px;align-items:flex-start"><span style="width:20px;height:20px;border:1.5px solid var(--line-2);border-radius:6px;flex:none;margin-top:2px"></span>I agree to follow the community guidelines and Code of Conduct.</label>',
    '<label class="check" style="margin-top:20px"><input type="checkbox" name="consent" required>I agree to follow the community guidelines and Code of Conduct.</label>',
    "join consent",
  );
  html = swapButton(html, "Submit application", "btn btn-primary btn-block", "membership");
  html = must(
    html,
    "Opens the official Google Form in the live site.",
    "Stays in the browser until a form endpoint is set in the site config.",
    "join note",
  );
  html = insertAnswer(html, "How much time does it take?", "It depends on what you join. A fixed weekly time for general membership is not set yet.");
  html = insertAnswer(html, "Who reviews applications?", "Applications stay private. Who reviews them will be confirmed before recruitment opens.");
  html = insertAnswer(html, "What happens to my data?", "Applications and contact details are not shown publicly. You can ask for a correction or removal on the Contact page.");
  const faq = html.indexOf('<span class="eyebrow">FAQ</span>');
  const sectionAt = faq === -1 ? -1 : html.lastIndexOf("<section", faq);
  if (sectionAt === -1) console.warn("MISSING join FAQ");
  else html = `${html.slice(0, sectionAt)}${programmeForm}${html.slice(sectionAt)}`;
  return html;
}

function enhanceContact(html) {
  html = input(html, "Name *", "contact-name", "name", "text", "Your name", true);
  html = input(html, "Email *", "contact-email", "email", "email", "you@example.com", true);
  html = selectBox(html, "Team (optional)", "contact-team", "team", teamOptions, false, "Any team");
  html = html.replace(
    /<label>Message \*<\/label><textarea class="textarea" placeholder="How can we help\?">\s*<\/textarea>/,
    '<label for="contact-message">Message *</label><textarea class="textarea" id="contact-message" name="message" required placeholder="How can we help?"></textarea>',
  );
  html = must(
    html,
    '<label class="check" style="margin-top:18px;display:flex;gap:10px;font-size:14.5px;align-items:flex-start"><span style="width:20px;height:20px;border:1.5px solid var(--line-2);border-radius:6px;flex:none;margin-top:2px"></span>I agree that Datalystic Core may store my message to reply.</label>',
    '<label class="check" style="margin-top:18px"><input type="checkbox" name="consent" required>I agree that Datalystic Core may store this message so the community can reply.</label>',
    "contact consent",
  );
  html = swapButton(html, "Send message", "btn btn-primary", "contact");
  return html;
}

function prepareHeader(html) {
  const pairs = [
    ["/about", "about"],
    ["/teams", "teams"],
    ["/programmes", "programmes"],
    ["/points", "recognition"],
    ["/updates", "updates"],
  ];
  for (const [href, key] of pairs) {
    html = must(
      html,
      `<a href="${href}" class="">`,
      `<a href="${href}" data-nav="${key}" data-dd="${key}" aria-haspopup="true" aria-expanded="false">`,
      `nav ${key}`,
    );
  }
  html = must(html, '<a href="/contact" class="">Contact</a>', '<a href="/contact" data-nav="contact">Contact</a>', "nav contact");
  html = must(
    html,
    '<a class="icon-btn hide-m" href="#" aria-label="Search">',
    '<button type="button" class="icon-btn hide-m" data-search-open aria-label="Search">',
    "search open",
  );
  html = must(
    html,
    '<path d="m21 21-4.3-4.3"/></svg></a>',
    '<path d="m21 21-4.3-4.3"/></svg></button>',
    "search close",
  );
  html = must(
    html,
    `<button class="icon-btn burger" aria-label="Open menu" onclick="document.body.classList.add('nav-open')">`,
    '<button type="button" class="icon-btn burger" id="menu-open" aria-label="Open menu" aria-expanded="false" aria-controls="site-drawer">',
    "burger",
  );
  return html;
}

function prepareDrawer(html) {
  html = must(
    html,
    '<div class="drawer" role="dialog" aria-label="Menu">',
    '<div class="drawer" id="site-drawer" role="dialog" aria-modal="true" aria-label="Menu" aria-hidden="true">',
    "drawer",
  );
  html = must(
    html,
    `<button class="icon-btn" aria-label="Close menu" onclick="document.body.classList.remove('nav-open')">`,
    '<button type="button" class="icon-btn" id="menu-close" aria-label="Close menu">',
    "close menu",
  );
  html = must(
    html,
    '<input class="input" placeholder="Search the site">',
    '<input class="input" id="drawer-search" type="search" autocomplete="off" placeholder="Search the site" aria-label="Search the site">',
    "drawer search",
  );
  return html;
}

function rel(fromFile, toFile) {
  let value = path.relative(path.dirname(fromFile), toFile).split(path.sep).join("/");
  if (!value.startsWith(".")) value = `./${value}`;
  return value;
}

function writePage(out, route, generatedName, portal) {
  const layout = portal ? "src/layouts/Portal.astro" : "src/layouts/Site.astro";
  const source = `---
import Layout from "${rel(out, layout)}";
import body from "${rel(out, `src/generated/${generatedName}`)}?raw";
import { getPage } from "${rel(out, "src/content/pages")}";
const page = getPage(${JSON.stringify(route)});
---
<Layout title={page.title} description={page.description}>
  <Fragment set:html={body} />
</Layout>
`;
  fs.mkdirSync(path.dirname(path.join(root, out)), { recursive: true });
  fs.writeFileSync(path.join(root, out), source);
}

const index = fs.readFileSync(path.join(design, "index.html"), "utf8");
const headerEnd = index.indexOf("</header>") + "</header>".length;
const mainStart = index.indexOf("<main>");
const footerStart = index.indexOf("<footer");
const scriptStart = index.indexOf("<script>");
let header = prepareHeader(rewrite(squash(index.slice(index.indexOf("<body>") + 6, headerEnd))));
let drawer = prepareDrawer(rewrite(squash(index.slice(headerEnd, mainStart))));
let footer = rewrite(squash(index.slice(footerStart, scriptStart)));

const generated = path.join(root, "src/generated");
fs.mkdirSync(generated, { recursive: true });
fs.writeFileSync(path.join(generated, "header.html"), header);
fs.writeFileSync(path.join(generated, "drawer.html"), drawer);
fs.writeFileSync(path.join(generated, "footer.html"), footer);
fs.copyFileSync(path.join(design, "assets/styles.css"), path.join(root, "src/styles/global.css"));

const brand = path.join(root, "public/brand");
fs.mkdirSync(brand, { recursive: true });
for (const file of ["logo-mark.png", "logo-mark-light.png", "logo-full.png", "logo-full-light.png"]) {
  fs.copyFileSync(path.join(design, "assets", file), path.join(brand, file));
}
fs.copyFileSync(path.join(design, "assets/logo-mark.png"), path.join(root, "public/favicon.png"));

for (const [file, out, route] of pages) {
  const raw = fs.readFileSync(path.join(design, file), "utf8");
  const portal = route.startsWith("/portal");
  let body;
  if (portal) {
    body = rewrite(squash(raw.slice(raw.indexOf("<body>") + 6, raw.indexOf("<script>"))));
  } else {
    const start = raw.indexOf("<main>");
    const end = raw.indexOf("</main>") + "</main>".length;
    body = rewrite(squash(raw.slice(start, end))).replace("<main>", '<main id="content">');
    if (file === "join.html") body = enhanceJoin(body);
    if (file === "contact.html") body = enhanceContact(body);
    if (file === "privacy.html") {
      body = body.replace(/<h3([^>]*)>Code of Conduct<\/h3>/, '<h3 id="conduct"$1>Code of Conduct</h3>');
    }
    if (file.startsWith("team-")) {
      const slug = file.replace("team-", "").replace(".html", "");
      body = body.replace('href="/contact" class="btn btn-light btn-block"', `href="/contact?team=${slug}" class="btn btn-light btn-block"`);
    }
  }
  const generatedName = file.replace(".html", ".html");
  fs.writeFileSync(path.join(generated, generatedName), body);
  writePage(out, route, generatedName, portal);
}

console.log("ported", pages.length, "pages");
