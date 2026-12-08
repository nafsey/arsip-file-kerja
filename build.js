// Dijalankan otomatis oleh Netlify setiap deploy.
// Membaca isi folder lalu menulis daftar file ke files.json.
const fs = require("fs");
const path = require("path");

const FOLDERS = ["pdf", "excel", "pptx", "word", "file"];
const hasil = [];

function baca(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      baca(p);
    } else if (e.name !== ".gitkeep") {
      hasil.push({ path: p.split(path.sep).join("/"), size: fs.statSync(p).size });
    }
  }
}

FOLDERS.forEach((f) => {
  if (fs.existsSync(f)) baca(f);
});

fs.writeFileSync("files.json", JSON.stringify(hasil));
console.log("files.json dibuat, jumlah file: " + hasil.length);
