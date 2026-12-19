import { defineConfig } from "vite";
import { profile, roles, skills, projects } from "./src/content.js";
// Render reusable sections into semantic HTML so they work without JavaScript.
const esc = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const tags = (items) =>
  '<ul class="tags">' +
  items.map((x) => "<li>" + esc(x) + "</li>").join("") +
  "</ul>";
const icon = (id) => '<svg aria-hidden="true"><use href="#' + id + '"/></svg>';
function link(url, label, id) {
  const u = new URL(url);
  if (u.protocol !== "https:") throw Error("Expected an HTTPS profile");
  return `<a href="${esc(u.href)}" target="_blank" rel="noopener noreferrer">${icon(id)}${esc(label)}</a>`;
}
const social =
  link(profile.github, "GitHub", "git") +
  link(profile.linkedin, "LinkedIn", "linkedin");
function project(p) {
  const preview =
    p.visual === "iris"
      ? '<svg id="wave" viewBox="0 0 540 250" preserveAspectRatio="xMidYMid slice"></svg><strong>IRIS</strong>'
      : '<div class="order"><strong>ChefConnect</strong><div>Pending <i></i> Confirmed <i></i> Completed</div></div>';
  return `<article><div aria-hidden="true" class="cover ${p.visual}">${preview}</div>
 <div class="body"><h3>${esc(p.name)}</h3><p>${esc(p.intro)}</p>${tags(p.stack)}
 <div class="repo">${link(profile.github + "/" + p.repo, "View repository", "git")}</div>
 <details><summary>Read case study</summary>
 ${[
   ["Problem", p.problem],
   ["Implementation", p.solution],
   ["My contribution", p.contribution],
   ["Design trade-off", p.focus],
 ]
   .map(([title, copy]) => "<h4>" + title + "</h4><p>" + esc(copy) + "</p>")
   .join("")}
 </details></div></article>`;
}
const sections = {
  social,
  email: esc(profile.email),
  profiles: [profile.github, profile.linkedin]
    .map(
      (url) =>
        `<p><input readonly aria-label="${url.includes("github") ? "GitHub" : "LinkedIn"} profile URL" value="${esc(url)}"><button type="button" class="copy">Copy URL</button></p>`,
    )
    .join(""),
  roles: roles
    .map(
      ([name, date]) =>
        `<div class="timeline"><h4>${esc(name)}</h4><p>${esc(date)}</p></div>`,
    )
    .join(""),
  skills: skills
    .map(([name, ...items]) => `<div><h3>${esc(name)}</h3>${tags(items)}</div>`)
    .join(""),
  projects: projects.map(project).join(""),
};
export default defineConfig({
  plugins: [
    {
      name: "portfolio-content",
      transformIndexHtml: {
        order: "pre",
        handler(html) {
          return html.replace(
            /\{\{(\w+)\}\}/g,
            (_, key) => sections[key] ?? "",
          );
        },
      },
    },
  ],
});
