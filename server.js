// Small web server for the advent calendar. No extra packages needed.
//
//   Start it with:   node server.js
//   Then open:       http://localhost:8080
//
// It shows the website and remembers which numbers have been found, in the
// file opened.json next to this file, so every visitor sees the same pictures.
// It checks the date in Israel itself, so nobody can open a number early by
// changing the clock on their own computer. Delete opened.json to start over.

const http = require("http");
const fs = require("fs");
const path = require("path");
const CONFIG = require("./config.js");

const PORT = Number(process.env.PORT) || 8080;
const ROOT = __dirname;
const DATA_FILE = process.env.DATA_FILE || path.join(ROOT, "opened.json");
const DAYS = new Set(CONFIG.days.map((d) => d.day));

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".gif": "image/gif", ".webp": "image/webp", ".apng": "image/apng", ".avif": "image/avif", ".ico": "image/x-icon",
  ".mp4": "video/mp4", ".webm": "video/webm", ".woff2": "font/woff2",
};
const PRIVATE = new Set(["server.js", "opened.json", "package.json"]);

let opened = new Set();
try { opened = new Set(JSON.parse(fs.readFileSync(DATA_FILE, "utf8")).filter((d) => DAYS.has(d))); } catch (e) {}

function save() {
  const tmp = DATA_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify([...opened].sort((a, b) => a - b)));
  fs.renameSync(tmp, DATA_FILE);
}

function israelToday() {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: CONFIG.timeZone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(new Date());
  const get = (t) => Number(parts.find((p) => p.type === t).value);
  return { y: get("year"), m: get("month"), d: get("day") };
}
function isUnlocked(day) {
  const t = israelToday();
  return Date.UTC(t.y, t.m - 1, t.d) >= Date.UTC(CONFIG.year, 11, day);
}

function sendJson(res, status, obj) {
  res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
  res.end(JSON.stringify(obj));
}
const state = () => ({ opened: [...opened].sort((a, b) => a - b), now: Date.now() });

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  const route = url.pathname.replace(/^.*\/api\//, "/api/");

  if (route === "/api/opened" && req.method === "GET") return sendJson(res, 200, state());

  if (route === "/api/open" && req.method === "POST") {
    let body = "";
    req.on("data", (c) => { body += c; if (body.length > 1000) req.destroy(); });
    req.on("end", () => {
      let day;
      try { day = Number(JSON.parse(body).day); } catch (e) {}
      if (!DAYS.has(day)) return sendJson(res, 400, { ...state(), error: "unknown day" });
      if (!isUnlocked(day)) return sendJson(res, 403, { ...state(), error: "locked" });
      if (!opened.has(day)) {
        opened.add(day);
        try { save(); } catch (e) { opened.delete(day); return sendJson(res, 500, { ...state(), error: "could not save" }); }
        console.log(new Date().toISOString(), "number", day, "found");
      }
      return sendJson(res, 200, state());
    });
    return;
  }

  if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405); return res.end(); }

  // static files
  let rel = decodeURIComponent(url.pathname);
  if (rel.endsWith("/")) rel += "index.html";
  const file = path.normalize(path.join(ROOT, rel));
  if (!file.startsWith(ROOT + path.sep) || PRIVATE.has(path.basename(file)) || path.basename(file).startsWith(".")) {
    res.writeHead(404); return res.end("Not found");
  }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream", "Content-Length": st.size, "Cache-Control": "no-cache" });
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(file).pipe(res);
  });
});

server.listen(PORT, () => {
  console.log("Advent calendar running at http://localhost:" + PORT);
  console.log("Numbers found so far:", [...opened].sort((a, b) => a - b).join(", ") || "none");
});
