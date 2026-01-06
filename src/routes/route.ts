import Router from "@koa/router";
import path from "path";
import Koa from "koa";
import type { IAppContext } from "../consts/type.js";

export const createRouter = () => {
  const router = new Router<Koa.DefaultState, IAppContext>();

  router.get("/", (ctx) => {
    ctx.render("index.pug", {
      execPath: process.execPath,
      cwd: path.resolve(),
    });
  });

  return router;
};
