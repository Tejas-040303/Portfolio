import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
export function start() {
  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ duration: 0.85 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  for (const section of document.querySelectorAll("section:not(#home)")) {
    gsap.from(section, {
      y: 24,
      opacity: 0.4,
      duration: 0.55,
      scrollTrigger: { trigger: section, start: "top 99%", once: true },
    });
  }
  if (!matchMedia("(pointer:fine) and (min-width:900px)").matches) return;
  const cursor = document.querySelector("#cursor");
  addEventListener(
    "pointermove",
    (e) =>
      (cursor.style.transform =
        "translate(" + e.clientX + "px," + e.clientY + "px)"),
  );
  for (const card of document.querySelectorAll("article")) {
    card.querySelector("details").ontoggle = () => {
      card.removeAttribute("style");
      ScrollTrigger.refresh();
    };
    card.onpointermove = (e) => {
      if (card.querySelector("details").open) return;
      const { left, top, width, height } = card.getBoundingClientRect();
      const x = e.clientX - left,
        y = e.clientY - top;
      card.style.setProperty("--x", x + "px");
      card.style.setProperty("--y", y + "px");
      card.style.transform =
        "rotateX(" +
        (0.5 - y / height) * 6 +
        "deg) rotateY(" +
        (x / width - 0.5) * 6 +
        "deg)";
    };
    card.onpointerleave = () => card.removeAttribute("style");
  }
}
