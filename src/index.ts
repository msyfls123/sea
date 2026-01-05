import Koa from "koa";
import Router from "@koa/router";
import open from "open";
import path from "path";

export function startServer() {
  const app = new Koa();
  const router = new Router();

  router.get("/", (ctx) => {
    ctx.body = "hello";
  });

  app.use(router.routes());

  app.listen(3000, () => {
    console.log("Listening to 3000");
  });
}

startServer();

console.log(process.execPath, path.resolve());

open(`http://localhost:3000`);
