import Koa from "koa";
import open from "open";
import path from "path";
import { createRouter } from "./routes/route.js";
import type { IAppContext } from "./consts/type.js";
import render from "./middlewares/render.js";
import { SysTray } from "node-systray-v2";
import { icoIconBase64 } from "./consts/image.js";
import { getTrayCopyDir } from "./utils/file.js";

export function startServer() {
  const app = new Koa<Koa.DefaultState, IAppContext>();
  const router = createRouter();

  app.use(render);
  app.use(router.routes());

  app.listen(3000, () => {
    console.log("Listening to 3000");
  });

  const systray = new SysTray({
    menu: {
      // you should using .png icon in macOS/Linux, but .ico format in windows
      icon: icoIconBase64,
      title: "标题",
      tooltip: "Tips",
      items: [
        {
          title: "aa",
          tooltip: "bb",
          // checked is implement by plain text in linux
          checked: true,
          enabled: true,
        },
        {
          title: "aa2",
          tooltip: "bb",
          checked: false,
          enabled: true,
        },
        {
          title: "Exit",
          tooltip: "bb",
          checked: false,
          enabled: true,
        },
      ],
    },
    debug: false,
    copyDir: getTrayCopyDir(), // copy go tray binary to outside directory, useful for packing tool like pkg.
  });

  systray.onClick((action: any) => {
    if (action.seq_id === 2) {
      systray.kill();
      process.exit(0);
    }
  });
}

startServer();

console.log(process.execPath, path.resolve());

open(`http://localhost:3000`);
