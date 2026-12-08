// Génère un PDF pour chaque fichier Markdown à la racine du dépôt, dans le dossier pdf/.
// Utilisation : node scripts/generer-pdfs.mjs
// Prérequis : Node.js et Google Chrome installés. Le paquet « marked » est téléchargé via npx.
import { writeFileSync, readdirSync, mkdirSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";

const racine = join(dirname(fileURLToPath(import.meta.url)), "..");
const sortie = join(racine, "pdf");
const temp = join(tmpdir(), "generer-pdfs");
mkdirSync(sortie, { recursive: true });
mkdirSync(temp, { recursive: true });

const chrome = process.env.CHROME ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const css = `
  @page { size: A4; margin: 18mm 16mm; }
  body { font-family: -apple-system, "Helvetica Neue", Arial, sans-serif; font-size: 10.5pt;
         line-height: 1.55; color: #1f2328; }
  h1 { font-size: 22pt; border-bottom: 2px solid #d0d7de; padding-bottom: 6px; }
  h2 { font-size: 15pt; margin-top: 26px; border-bottom: 1px solid #d0d7de; padding-bottom: 4px;
       break-after: avoid; }
  h3 { font-size: 12pt; margin-top: 18px; break-after: avoid; }
  table { border-collapse: collapse; width: 100%; margin: 10px 0; break-inside: avoid; font-size: 9.5pt; }
  th, td { border: 1px solid #d0d7de; padding: 5px 8px; text-align: left; vertical-align: top; }
  th { background: #f6f8fa; }
  pre { background: #f6f8fa; border-radius: 6px; padding: 10px 12px; font-size: 9pt;
        line-height: 1.35; break-inside: avoid; white-space: pre-wrap; }
  code { font-family: Menlo, Consolas, monospace; background: #f6f8fa; padding: 1px 4px; border-radius: 4px; }
  pre code { background: none; padding: 0; }
  blockquote { border-left: 4px solid #d0d7de; margin: 10px 0; padding: 2px 14px; color: #57606a; }
  hr { border: none; border-top: 1px solid #d0d7de; margin: 22px 0; }
  a { color: #0969da; text-decoration: none; }
  li { margin: 2px 0; }
`;

// Ancres façon GitHub, pour que les liens du sommaire fonctionnent dans le PDF.
const slug = (texte) => texte.replace(/<[^>]+>/g, "").trim().toLowerCase()
  .replace(/&[a-z]+;|&#\d+;/g, "")
  .replace(/[^\p{L}\p{N}\s-]/gu, "").replace(/\s/g, "-");

const fichiers = readdirSync(racine).filter((f) => f.endsWith(".md") && f !== "README.md");

for (const fichier of fichiers) {
  const nom = basename(fichier, ".md");
  const corps = execFileSync("npx", ["-y", "marked@15", "--gfm", "-i", join(racine, fichier)],
    { encoding: "utf8" })
    .replace(/<(h[1-6])>(.*?)<\/\1>/g, (_, h, t) => `<${h} id="${slug(t)}">${t}</${h}>`)
    // Les liens vers d'autres fichiers .md pointent vers leur version PDF.
    .replace(/href="\.?\/?([\w-]+)\.md"/g, 'href="$1.pdf"');
  const html = join(temp, `${nom}.html`);
  writeFileSync(html, `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8">
    <title>${nom}</title><style>${css}</style></head><body>${corps}</body></html>`);
  execFileSync(chrome, ["--headless", "--disable-gpu", "--no-pdf-header-footer",
    `--print-to-pdf=${join(sortie, `${nom}.pdf`)}`, `file://${html}`], { stdio: "ignore" });
  console.log(`✓ pdf/${nom}.pdf`);
}
rmSync(temp, { recursive: true, force: true });
