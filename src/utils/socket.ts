import os from "os";

export function getSocketPath(socketName: string) {
  if (os.platform() === "win32") {
    return `\\\\.\\pipe\\${socketName}`;
  }
  return `/tmp/${socketName}.sock`;
}
