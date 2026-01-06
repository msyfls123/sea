import Koa from "koa";
import open from "open";
import path from "path";
import { createRouter } from "./routes/route.js";
import type { IAppContext } from "./consts/type.js";
import render from "./middlewares/render.js";

export function startServer() {
  const app = new Koa<Koa.DefaultState, IAppContext>();
  const router = createRouter();

  app.use(render);
  app.use(router.routes());

  app.listen(3000, () => {
    console.log("Listening to 3000");
  });
}

startServer();

console.log(process.execPath, path.resolve());

open(`http://localhost:3000`);
