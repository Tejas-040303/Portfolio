import { drawWave } from "./covers";
drawWave();
const menu = document.querySelector(".menu"),
  nav = document.querySelector("nav");
function toggle(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.querySelector("span").textContent = open ? "Close" : "Menu";
  nav.classList.toggle("open", open);
}
document.documentElement.classList.add("js");
for (const section of document.querySelectorAll("section"))
  section.tabIndex = -1;
for (const btn of document.querySelectorAll(".copy")) {
  btn.onclick = async () => {
    const input = btn.previousElementSibling;
    const status = document.querySelector("[role=status]");
    input.select();
    try {
      await navigator.clipboard.writeText(input.value);
      status.textContent = input.getAttribute("aria-label") + " copied.";
    } catch {
      input.focus();
      input.select();
      status.textContent = "Address selected. Use your device’s Copy command.";
    }
  };
}
menu.onclick = () => toggle(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggle(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});
document.addEventListener("focusin", (e) => {
  if (!e.target.closest("header")) toggle(false);
});
const links = [...nav.querySelectorAll("a")];
function active() {
  let current = links
    .filter(
      (a) =>
        document.querySelector(a.hash).getBoundingClientRect().top <
        innerHeight * 0.4,
    )
    .pop();
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 3)
    current = links.at(-1);
  for (const a of links)
    if (a === current) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
}
active();
addEventListener("resize", active);
addEventListener("scroll", active, { passive: true });
// Motion is optional. Links and navigation stay native.
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
if (!reduced.matches && "IntersectionObserver" in window) {
  import("./motion")
    .then((m) => m.start())
    .catch(() => document.documentElement.classList.add("static"));
  const art = document.querySelector(".art");
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      observer.disconnect();
      if (navigator.connection?.saveData || !window.WebGL2RenderingContext)
        return;
      import("./scene")
        .then((m) => m.mount(art))
        .catch(() => (art.querySelector("img").hidden = false));
    }
  });
  observer.observe(art);
}
reduced.onchange = () => location.reload();
