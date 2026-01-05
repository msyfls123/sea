import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import json from "@rollup/plugin-json";
import typescript from "@rollup/plugin-typescript";

export default {
  input: "src/index.ts", // 或 index.ts
  output: {
    file: "dist/index.cjs",
    format: "cjs",
    exports: "named",
    sourcemap: true,
  },
  external: [
    // 只 external Node 内置模块
    "fs",
    "path",
    "net",
    "http",
    "https",
    "stream",
    "os",
  ],
  plugins: [
    typescript(),
    resolve({
      preferBuiltins: true,
    }),
    commonjs({
      transformMixedEsModules: true,
    }),
    json(),
  ],
};
