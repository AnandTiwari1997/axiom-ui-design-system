import fs from "fs";
import path from "path";

const SVG_DIR = "./packages/icons/src/svg";
const OUTPUT_REACT = "./packages/icons-react/src/Icons.tsx";

/**
 * Axiom React Icon Generator
 * Automatically generates tree-shakable React components from raw SVGs.
 */
async function build() {
  console.log("⚛️ Starting Axiom React Icon Generation...");

  const files = fs.readdirSync(SVG_DIR).filter((f) => f.endsWith(".svg"));

  // Group icons by their base name (e.g. "home" and "home-outline")
  const iconGroups = {};
  files.forEach((file) => {
    const isOutline = file.endsWith("-outline.svg");
    const baseName = isOutline ? file.replace("-outline.svg", "") : file.replace(".svg", "");

    if (!iconGroups[baseName]) iconGroups[baseName] = { default: null, outline: null };

    const content = fs.readFileSync(path.join(SVG_DIR, file), "utf8");
    // Extract only the internal path/children from the SVG
    const payload = content
      .replace(/<svg[^>]*>/, "")
      .replace("</svg>", "")
      .trim();

    if (isOutline) {
      iconGroups[baseName].outline = payload;
    } else {
      iconGroups[baseName].default = payload;
    }
  });

  let fileContent = `import React from 'react';
import { Icon, IconProps } from './Icon';

/**
 * Dedicated Icon Components (@axiom-ui/icons-react)
 * GENERATED CODE - DO NOT EDIT MANUALLY
 */

export interface AxiomIconProps extends IconProps {
  variant?: 'default' | 'outline';
}

`;

  const componentNames = [];

  Object.entries(iconGroups).forEach(([name, variants]) => {
    const componentName = name.charAt(0).toUpperCase() + name.slice(1) + "Icon";
    componentNames.push({ id: name, component: componentName });

    fileContent += `export const ${componentName} = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <>${variants.default || variants.outline}</>
    ) : (
      <>${variants.outline || variants.default}</>
    )}
  </Icon>
);\n\n`;
  });

  // Generate NamedIcon Registry
  fileContent += `/**
 * NamedIcon Component (@axiom-ui/icons-react)
 * For dynamic runtime lookup.
 */
export const icons = {
${componentNames.map((c) => `  ${c.id}: ${c.component},`).join("\n")}
} as const;

export type IconName = keyof typeof icons;

interface NamedIconProps extends AxiomIconProps {
  name: IconName;
}

export function NamedIcon({ name, ...props }: NamedIconProps) {
  const IconComponent = icons[name];
  if (!IconComponent) return null;
  return <IconComponent {...props} />;
}
`;

  fs.writeFileSync(OUTPUT_REACT, fileContent);
  console.log(`✅ React Generation Complete!`);
  console.log(`⚛️ Generated: ${OUTPUT_REACT}`);
}

build().catch(console.error);
