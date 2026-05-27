import fs from "fs";
import path from "path";

const SVG_DIR = "./packages/icons/src/svg";
const OUTPUT_SPRITE = "./packages/icons/src/sprite.svg";
const OUTPUT_CSS = "./packages/icons/src/icons.css";

/**
 * Axiom Icons Build Tool
 * Automatically generates sprite.svg and icons.css from raw SVGs.
 */
async function build() {
  console.log("🚀 Starting Axiom Icons Build...");

  const files = fs.readdirSync(SVG_DIR).filter((f) => f.endsWith(".svg"));
  let spriteContent = '<svg xmlns="http://www.w3.org/2000/svg" style="display: none;"><defs>\n';
  let cssContent = `:root {\n  /* --- RAW ASSETS (Generated) --- */\n`;
  let cssMappings = `\n/* --- ICON MAPPINGS (Generated) --- */\n`;

  files.forEach((file) => {
    const name = path.basename(file, ".svg");
    const content = fs.readFileSync(path.join(SVG_DIR, file), "utf8");

    // 1. Clean SVG for Sprite
    const svgTag = content.match(/<svg([^>]*)>/)?.[1] || "";
    const fill = svgTag.match(/fill="([^"]*)"/)?.[1] || "currentColor";
    const stroke = svgTag.match(/stroke="([^"]*)"/)?.[1] || "none";
    const strokeWidth = svgTag.match(/stroke-width="([^"]*)"/)?.[1] || "0";

    const paths = content
      .replace(/<svg[^>]*>/, "")
      .replace("</svg>", "")
      .trim();
    spriteContent += `    <symbol id="ax-icon-${name}" viewBox="0 0 24 24" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}">\n      ${paths}\n    </symbol>\n`;

    // 2. Generate Data URI for CSS
    const encoded = encodeURIComponent(content).replace(/'/g, "%27").replace(/"/g, "%22");
    const dataUri = `url("data:image/svg+xml,${encoded}")`;

    cssContent += `  --_ax-raw-${name}: ${dataUri};\n`;
    cssMappings += `.ax-icon-${name} { --ax-icon-asset: var(--_ax-raw-${name}); }\n`;
  });

  spriteContent += "  </defs></svg>";
  cssContent += "}\n\n";

  // Add the Logic Gate to the CSS
  const logicGate = `/* --- CORE LOGIC GATE --- */
[class^="ax-icon-"]:empty::after,
[class*=" ax-icon-"]:empty::after {
  content: "";
  display: block;
  width: 100%;
  height: 100%;
  background-color: currentColor;
  mask-image: var(--ax-icon-asset);
  -webkit-mask-image: var(--ax-icon-asset);
  mask-repeat: no-repeat;
  mask-position: center;
  mask-size: contain;
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-position: center;
  -webkit-mask-size: contain;
  transition: all var(--motion-duration-standard) var(--motion-easing-standard);
}\n`;

  // Write Files
  fs.writeFileSync(OUTPUT_SPRITE, spriteContent);
  fs.writeFileSync(OUTPUT_CSS, cssContent + logicGate + cssMappings);

  console.log(`✅ Build Complete!`);
  console.log(`📦 Generated: ${OUTPUT_SPRITE}`);
  console.log(`🎨 Generated: ${OUTPUT_CSS}`);
}

build().catch(console.error);
