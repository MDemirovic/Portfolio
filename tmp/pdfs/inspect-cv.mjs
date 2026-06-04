import fs from "node:fs/promises";
import path from "node:path";
import { createCanvas } from "@napi-rs/canvas";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

const input = path.resolve(process.argv[2] ?? "marko/cv na hrv (1).pdf");
const renderName = process.argv[3] ?? "rendered-old";
const outDir = path.resolve("tmp/pdfs", renderName);
await fs.mkdir(outDir, { recursive: true });

const data = new Uint8Array(await fs.readFile(input));
const pdf = await pdfjsLib.getDocument({
  data,
  disableWorker: true,
  useSystemFonts: true,
}).promise;

const pages = [];
for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
  const page = await pdf.getPage(pageNumber);
  const viewport = page.getViewport({ scale: 2 });
  const canvas = createCanvas(viewport.width, viewport.height);
  const context = canvas.getContext("2d");
  await page.render({ canvasContext: context, viewport }).promise;
  const imagePath = path.join(outDir, `page-${pageNumber}.png`);
  await fs.writeFile(imagePath, canvas.toBuffer("image/png"));

  const content = await page.getTextContent();
  pages.push({
    pageNumber,
    width: viewport.width / 2,
    height: viewport.height / 2,
    text: content.items.map((item) => item.str).join("\n"),
  });
}

await fs.writeFile(
  path.resolve("tmp/pdfs/old-cv-text.json"),
  JSON.stringify({ pageCount: pdf.numPages, pages }, null, 2),
);

console.log(JSON.stringify({ pageCount: pdf.numPages, outDir }, null, 2));
