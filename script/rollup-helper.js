import fs from "fs";
import path from "path";

const srcDir = "src";
const templateDir = path.join(srcDir, "templates");
const outDir = "dist";
const templateOutDir = path.join(outDir, "templates");

if (!fs.existsSync(templateOutDir)) {
  fs.mkdirSync(templateOutDir, { recursive: true });
}

export const getTemplates = () => {
  const templates = fs
    .readdirSync(templateDir)
    .filter((seg) => seg.endsWith(".pug"));

  const copyTargets = templates.map((fileName) => ({
    src: path.join(templateDir, fileName).replace(/\\/g, "/"),
    dest: templateOutDir.replace(/\\/g, "/"),
  }));

  return {
    copyTargets,
    templates,
  };
};

export const setupSEAConfig = () => {
  const { templates } = getTemplates();
  const config = {
    main: "dist/index.cjs",
    output: "build/sea-prep.blob",
    assets: {
      ...Object.fromEntries(
        templates.map((fileName) => [
          `templates/${fileName}`,
          path.join(templateOutDir, fileName).replace(/\\/g, "/"),
        ])
      ),
    },
  };

  return {
    name: "rollup-plugin-setup-sea-config",
    buildEnd() {
      fs.writeFileSync("sea-config.json", JSON.stringify(config, null, 2));
    },
  };
};
