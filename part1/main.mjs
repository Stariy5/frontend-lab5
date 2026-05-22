import * as PIXI from "./node_modules/pixi.js/dist/pixi.mjs";

const axios = window.axios;

const pixiStart = document.getElementById("pixiStart");
const pixiStop = document.getElementById("pixiStop");
const pixiMount = document.getElementById("pixiMount");

const vkBtn = document.getElementById("vkBrowser");
const vkOut = document.getElementById("vkOut");

const geoBtn = document.getElementById("geoBrowser");
const geoOut = document.getElementById("geoOut");

let app = null;
let rect = null;

const startPixi = async () => {
  if (app) return;

  app = new PIXI.Application();
  await app.init({ width: 640, height: 360, background: "#ffffff" });

  pixiMount.innerHTML = "";
  pixiMount.appendChild(app.canvas);

  rect = new PIXI.Graphics();
  rect.rect(-120, -60, 240, 120);
  rect.fill(0x3366ff);
  rect.x = app.screen.width / 2;
  rect.y = app.screen.height / 2;
  app.stage.addChild(rect);

  app.ticker.add(() => {
    rect.rotation += 0.03;
  });
};

const stopPixi = () => {
  if (!app) return;
  app.destroy(true, { children: true, texture: true });
  app = null;
  rect = null;
  pixiMount.innerHTML = "";
};

pixiStart.addEventListener("click", startPixi);
pixiStop.addEventListener("click", stopPixi);

vkBtn.addEventListener("click", async () => {
  vkOut.textContent = "Loading...";
  try {
    const res = await axios.get("https://vk.com");
    vkOut.textContent = `status=${res.status}\n\n${String(res.data).slice(0, 600)}`;
  } catch (e) {
    vkOut.textContent = String(e);
  }
});

geoBtn.addEventListener("click", async () => {
  geoOut.textContent = "Loading...";
  try {
    const res = await axios.get("https://json.geoiplookup.io/");
    geoOut.textContent = JSON.stringify(res.data, null, 2);
  } catch (e) {
    geoOut.textContent = String(e);
  }
});