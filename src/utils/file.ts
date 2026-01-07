import { isSea } from "node:sea";
import path from "path";

export const getTrayCopyDir = () => {
  if (isSea()) {
    return path.resolve("traybin");
  } else {
    return path.join(path.resolve(), "build/traybin");
  }
};
