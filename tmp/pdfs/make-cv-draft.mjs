import fs from "node:fs/promises";
import path from "node:path";
import { createCanvas, loadImage } from "@napi-rs/canvas";

const PAGE = { w: 595, h: 842 };
const SCALE = 4;
const BLUE = "#0b5394";
const LIGHT_BLUE = "#86b0d8";
const TEXT = "#555555";
const MUTED = "#777777";
const RULE = "#a8a8a8";
const PURPLE = "#6b2c8f";

const outDir = path.resolve("tmp/pdfs/cv-draft-pages");
await fs.mkdir(outDir, { recursive: true });

function font(size, weight = 400, italic = false) {
  const style = italic ? "italic " : "";
  return `${style}${weight} ${size}px Segoe UI, Arial, sans-serif`;
}

function drawText(ctx, text, x, y, opts = {}) {
  ctx.fillStyle = opts.color ?? TEXT;
  ctx.font = font(opts.size ?? 11, opts.weight ?? 400, opts.italic ?? false);
  ctx.textBaseline = "top";
  ctx.fillText(text, x, y);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, opts = {}) {
  ctx.fillStyle = opts.color ?? TEXT;
  ctx.font = font(opts.size ?? 11, opts.weight ?? 400, opts.italic ?? false);
  ctx.textBaseline = "top";

  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width <= maxWidth || !line) {
      line = next;
    } else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);

  lines.forEach((value, index) => {
    ctx.fillText(value, x, y + index * lineHeight);
  });
  return y + lines.length * lineHeight;
}

function heading(ctx, title, y) {
  drawText(ctx, title.toUpperCase(), 26, y, { size: 13, weight: 800, color: BLUE });
  ctx.strokeStyle = RULE;
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(26, y + 22);
  ctx.lineTo(PAGE.w - 26, y + 22);
  ctx.stroke();
  return y + 36;
}

function bullet(ctx, text, x, y, width) {
  drawText(ctx, "-", x, y, { size: 10, weight: 700, color: BLUE });
  return wrapText(ctx, text, x + 10, y, width - 10, 14, { size: 10.5 });
}

function projectBlock(ctx, title, meta, bullets, y) {
  drawText(ctx, title, 26, y, { size: 12, weight: 800, color: BLUE });
  y += 16;
  if (meta) {
    y = wrapText(ctx, meta, 26, y, PAGE.w - 52, 13, {
      size: 9.8,
      weight: 700,
      color: MUTED,
      italic: true,
    });
    y += 4;
  }
  for (const item of bullets) {
    y = bullet(ctx, item, 28, y, PAGE.w - 56) + 3;
  }
  return y + 8;
}

function sectionItem(ctx, title, subtitle, dates, lines, y) {
  drawText(ctx, title, 26, y, { size: 12, weight: 800, color: BLUE });
  if (dates) {
    const dateWidth = ctx.measureText(dates).width;
    drawText(ctx, dates, PAGE.w - 26 - dateWidth, y + 1, {
      size: 9.8,
      color: "#9a9a9a",
    });
  }
  y += 16;
  if (subtitle) {
    y = wrapText(ctx, subtitle, 26, y, PAGE.w - 52, 13, {
      size: 10,
      weight: 700,
      italic: true,
      color: MUTED,
    });
    y += 5;
  }
  for (const line of lines) {
    y = bullet(ctx, line, 28, y, PAGE.w - 56) + 3;
  }
  return y + 8;
}

async function drawFrame(ctx) {
  ctx.fillStyle = LIGHT_BLUE;
  ctx.fillRect(0, 0, PAGE.w, PAGE.h);

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(17, 17, PAGE.w - 34, PAGE.h - 34);

  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 0.4;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(17, 17);
  ctx.moveTo(PAGE.w, 0);
  ctx.lineTo(PAGE.w - 17, 17);
  ctx.moveTo(0, PAGE.h);
  ctx.lineTo(17, PAGE.h - 17);
  ctx.moveTo(PAGE.w, PAGE.h);
  ctx.lineTo(PAGE.w - 17, PAGE.h - 17);
  ctx.stroke();
}

function drawEuropass(ctx) {
  const x = PAGE.w - 202;
  const y = 30;
  ctx.fillStyle = "#0d47a1";
  ctx.fillRect(x, y, 46, 31);
  ctx.fillStyle = "#ffdd33";
  for (let i = 0; i < 12; i += 1) {
    const angle = (Math.PI * 2 * i) / 12;
    ctx.beginPath();
    ctx.arc(x + 23 + Math.cos(angle) * 10, y + 15.5 + Math.sin(angle) * 10, 1.2, 0, Math.PI * 2);
    ctx.fill();
  }
  drawText(ctx, "europass", x + 58, y + 4, { size: 25, weight: 800, color: PURPLE });
}

async function drawHeader(ctx) {
  drawEuropass(ctx);
  const image = await loadImage(path.resolve("marko/profile photo.jpg"));
  const cx = 76;
  const cy = 112;
  const r = 53;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(image, cx - r, cy - r, r * 2, r * 2);
  ctx.restore();
  ctx.strokeStyle = "#d8d8d8";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  drawText(ctx, "Marko Demirović", 150, 69, { size: 18, weight: 800, color: BLUE });
  drawText(ctx, "Rijeka, Hrvatska", 150, 96, { size: 11.5, weight: 700 });
  drawText(ctx, "demirovicmarko10@gmail.com", 150, 116, { size: 11.5, color: "#005eb8" });
  drawText(ctx, "github.com/MDemirovic", 150, 136, { size: 11.5, color: "#005eb8" });
  drawText(ctx, "Datum rođenja: 21.01.2006.  |  Državljanstvo: hrvatsko", 150, 156, {
    size: 10.3,
    color: MUTED,
  });
}

async function createPage(drawBody, name) {
  const canvas = createCanvas(PAGE.w * SCALE, PAGE.h * SCALE);
  const ctx = canvas.getContext("2d");
  ctx.scale(SCALE, SCALE);
  await drawFrame(ctx);
  await drawBody(ctx);
  const jpg = canvas.toBuffer("image/jpeg", 0.98);
  const file = path.join(outDir, `${name}.jpg`);
  await fs.writeFile(file, jpg);
  return { file, jpg, width: PAGE.w * SCALE, height: PAGE.h * SCALE };
}

function escapePdfName(value) {
  return value.replace(/[^\w]/g, "");
}

async function writeImagePdf(pages, output) {
  const objects = [];
  const addObject = (body) => {
    objects.push(Buffer.isBuffer(body) ? body : Buffer.from(String(body), "binary"));
    return objects.length;
  };

  const catalogId = addObject("<< /Type /Catalog /Pages 2 0 R >>");
  const pagesId = addObject("");
  const pageIds = [];

  pages.forEach((page, index) => {
    const imageName = `Im${index + 1}`;
    const imageId = addObject(
      Buffer.concat([
        Buffer.from(
          `<< /Type /XObject /Subtype /Image /Width ${page.width} /Height ${page.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${page.jpg.length} >>\nstream\n`,
          "binary",
        ),
        page.jpg,
        Buffer.from("\nendstream", "binary"),
      ]),
    );
    const content = `q\n${PAGE.w} 0 0 ${PAGE.h} 0 0 cm\n/${imageName} Do\nQ`;
    const contentId = addObject(
      `<< /Length ${Buffer.byteLength(content, "binary")} >>\nstream\n${content}\nendstream`,
    );
    const pageId = addObject(
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${PAGE.w} ${PAGE.h}] /Resources << /XObject << /${escapePdfName(imageName)} ${imageId} 0 R >> >> /Contents ${contentId} 0 R >>`,
    );
    pageIds.push(pageId);
  });

  objects[pagesId - 1] = Buffer.from(
    `<< /Type /Pages /Count ${pageIds.length} /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] >>`,
    "binary",
  );

  const buffers = [Buffer.from("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n", "binary")];
  const offsets = [0];
  objects.forEach((body, index) => {
    offsets.push(Buffer.concat(buffers).length);
    buffers.push(Buffer.from(`${index + 1} 0 obj\n`, "binary"));
    buffers.push(body);
    buffers.push(Buffer.from("\nendobj\n", "binary"));
  });
  const xrefOffset = Buffer.concat(buffers).length;
  buffers.push(Buffer.from(`xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`, "binary"));
  for (let i = 1; i <= objects.length; i += 1) {
    buffers.push(Buffer.from(`${String(offsets[i]).padStart(10, "0")} 00000 n \n`, "binary"));
  }
  buffers.push(
    Buffer.from(
      `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`,
      "binary",
    ),
  );
  await fs.writeFile(output, Buffer.concat(buffers));
}

const page1 = await createPage(async (ctx) => {
  await drawHeader(ctx);

  let y = heading(ctx, "Profil", 188);
  y = wrapText(
    ctx,
    "Junior developer i student računarstva s fokusom na praktična IT rješenja, full-stack web aplikacije, AI integracije i automatizirane podatkovne procese. Najviše me motiviraju projekti koji imaju stvarnu upotrebu: zdravstveni alati, interni portali i poslovne web aplikacije.",
    26,
    y,
    PAGE.w - 52,
    14.5,
    { size: 10.6 },
  ) + 15;

  y = heading(ctx, "Obrazovanje", y);
  y = sectionItem(
    ctx,
    "Sveučilišni prijediplomski studij računarstva",
    "Tehnički fakultet Sveučilišta u Rijeci",
    "10/2024 - trenutno",
    [
      "Trenutno druga godina studija; prvu godinu položio iz prvog pokušaja.",
      "Usmjerenje na programiranje, razvoj softvera, računalne sustave i praktičnu primjenu tehnologije.",
    ],
    y,
  );
  y = sectionItem(
    ctx,
    "Tehničar za računalstvo",
    "Srednja škola za elektrotehniku i računalstvo, Rijeka",
    "09/2020 - 05/2024",
    ["Završeno s odličnim uspjehom i uzornim vladanjem."],
    y,
  );

  y = heading(ctx, "Radno iskustvo", y);
  y = sectionItem(
    ctx,
    "Junior Developer",
    "Adricom d.o.o.",
    "02/2026 - danas",
    [
      "Rad na razvoju i održavanju web rješenja, internih alata i korisničkih sučelja.",
      "Primjena Reacta, TypeScripta, Tailwinda, Laravela, Gita i modernih razvojnih procesa.",
      "Sudjelovanje u prezentaciji i podršci inovacijskim projektima, uključujući VR sustave predstavljene na RIExpo 2026.",
    ],
    y,
  );

  y = heading(ctx, "Odabrani projekti", y);
  y = projectBlock(
    ctx,
    "SIBOlytics",
    "React, TypeScript, Vite, Tailwind, Node.js, Express, MongoDB, Docker, Render, AI/RAG, OCR",
    [
      "Samostalno razvijena full-stack aplikacija za praćenje SIBO simptoma, dnevnika zdravlja i breath test rezultata.",
      "Integriran NIH-only retrieval s LLM API podrškom radi pouzdanijeg pristupa medicinskim informacijama.",
      "Dodana OCR ekstrakcija breath test podataka iz JPG/PNG slika te autentifikacija i korisnički dashboardi.",
      "Live: sibolytics-yjvb.onrender.com | GitHub: github.com/MDemirovic/SIBOlytics",
    ],
    y,
  );
}, "page-1");

const page2 = await createPage(async (ctx) => {
  let y = 32;
  y = heading(ctx, "Odabrani projekti - nastavak", y);
  y = projectBlock(
    ctx,
    "Korporativni portal za Klett",
    "Laravel, PHP, Filament, Vue, PostgreSQL, Docker, OpenClaw automatizacija, Telegram integracija",
    [
      "Samostalno izrađen interni portal za pregled, obradu i prikaz članaka prema korisničkim ulogama.",
      "Korisnici se registriraju i prijavljuju, a admin dodjeljuje uloge poput admin, uprava i zaposlenik.",
      "Automatizacija prolazi kroz 85 linkova dva puta dnevno, sprema relevantne podatke u lokalnu PostgreSQL bazu i šalje Telegram sažetak nakon svakog runa.",
    ],
    y,
  );
  y = projectBlock(
    ctx,
    "Hidrokop-HP Auto web stranica",
    "React 19, TypeScript, Vite, Tailwind CSS 4, GSAP, Motion, GitHub Pages",
    [
      "Moderna responzivna landing stranica za autoservis i trgovinu autodijelovima iz Rijeke.",
      "Uključuje usluge, vučnu službu, galeriju, recenzije, SEO meta podatke i klikabilne kontakt akcije.",
      "Live: mdemirovic.github.io/Hidrokop-/",
    ],
    y,
  );

  y = heading(ctx, "Postignuća i sudjelovanja", y);
  y = sectionItem(
    ctx,
    "RIExpo 2026 - VR inovacije za razvoj PGŽ",
    "Predstavnik i staff uz Prigodu i Adricom",
    "2026",
    [
      "Sudjelovanje u predstavljanju VR inovacijskog sustava i podrška prezentaciji rješenja posjetiteljima.",
      "Komunikacija s publikom, tehnička pomoć i predstavljanje projekta u profesionalnom okruženju.",
    ],
    y,
  );
  y = sectionItem(
    ctx,
    "Studentska razmjena u Njemačkoj",
    "Waldshut-Tiengen, Njemačka",
    "",
    [
      "Prezentacije i komunikacija na engleskom, njemačkom i hrvatskom jeziku.",
      "Razvoj samopouzdanja u javnom nastupu i prilagodbe sadržaja različitoj publici.",
    ],
    y,
  );

  y = heading(ctx, "Tehničke vještine", y);
  const skills = [
    ["Frontend", "React, JavaScript, TypeScript, HTML, CSS, Tailwind CSS, responsive UI"],
    ["Backend i baze", "Node.js, Express, Laravel, PHP, MongoDB, PostgreSQL"],
    ["AI i automatizacija", "LLM API integracije, RAG pipelines, OCR, automatizirano prikupljanje podataka"],
    ["Alati", "Git, GitHub, Docker, Docker Compose, Render, Vite, npm"],
  ];
  for (const [label, value] of skills) {
    drawText(ctx, `${label}:`, 26, y, { size: 10.4, weight: 800 });
    y = wrapText(ctx, value, 150, y, PAGE.w - 176, 13.5, { size: 10.4 }) + 4;
  }

  y = heading(ctx, "Jezici", y + 4);
  drawText(ctx, "Hrvatski: materinski", 26, y, { size: 10.6, weight: 700 });
  drawText(ctx, "Engleski: napredno / profesionalno korištenje", 210, y, { size: 10.6, weight: 700 });
  y += 19;
  drawText(ctx, "Španjolski: osnovno do srednje poznavanje", 26, y, { size: 10.6, weight: 700 });

  y = heading(ctx, "Interesi i dodatno", y + 31);
  y = bullet(ctx, "Programiranje, fitness, učenje jezika i razvoj praktičnih IT proizvoda.", 28, y, PAGE.w - 56) + 5;
  y = bullet(ctx, "Vozačka dozvola: AM, B.", 28, y, PAGE.w - 56) + 5;
}, "page-2");

await writeImagePdf([page1, page2], path.resolve("output/pdf/Marko-Demirovic-CV-draft.pdf"));
console.log("Created output/pdf/Marko-Demirovic-CV-draft.pdf");
