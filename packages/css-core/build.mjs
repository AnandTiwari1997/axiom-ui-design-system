import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import postcss from "postcss";
import postcssImport from "postcss-import";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcFile = path.resolve(__dirname, "src/index.css");
const destDir = path.resolve(__dirname, "dist");
const destFile = path.resolve(destDir, "index.css");

async function build() {
  console.log("🎨 Compiling CSS core library...");
  try {
    const css = fs.readFileSync(srcFile, "utf8");
    const result = await postcss([postcssImport()]).process(css, {
      from: srcFile,
      to: destFile,
    });
    
    fs.mkdirSync(destDir, { recursive: true });
    fs.writeFileSync(destFile, result.css);
    console.log("✅ CSS core compiled successfully to dist/index.css");
  } catch (error) {
    console.error("❌ CSS Compilation failed:", error);
  }
}

const isWatch = process.argv.includes("--watch");

if (isWatch) {
  await build();
  console.log("👀 Watching CSS files in packages/css-core/src for changes...");
  
  const srcDir = path.resolve(__dirname, "src");
  fs.watch(srcDir, { recursive: true }, async (eventType, filename) => {
    if (filename && filename.endsWith(".css")) {
      console.log(`📝 File change detected: ${filename}. Rebuilding...`);
      await build();
    }
  });
} else {
  await build();
}
