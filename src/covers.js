export function drawWave() {
  const wave = document.querySelector("#wave");
  if (!wave) return;
  for (let i = 0; i < 32; i++) {
    let d = "";
    for (let x = 0; x <= 540; x += 5) {
      let y =
        125 +
        Math.sin(x / 62 + i * 0.058) *
          Math.exp(-((x - 270) ** 2) / 26000) *
          100 +
        Math.sin(x / 42 + i * 0.1) * 19;
      d += (x ? "L" : "M") + x + " " + y.toFixed(1);
    }
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    path.setAttribute("stroke", "hsl(" + (153 + i * 0.32) + " 95% 70%)");
    wave.append(path);
  }
}
