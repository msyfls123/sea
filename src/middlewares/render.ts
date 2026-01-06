import Koa from "koa";
import type { IAppContext } from "../consts/type.js";
import { renderFile, render } from "pug";
import path from "path";
import { getAsset, isSea } from "node:sea";

const renderTmpl: Koa.Middleware<Koa.DefaultState, IAppContext> = async (
  ctx,
  next
) => {
  ctx.render = (template, data) => {
    ctx.type = "text/html";
    if (isSea()) {
      const templateContent = getAsset(`templates/${template}`, "utf8");
      ctx.body = render(templateContent, data);
    } else {
      const templatePath = path.join(
        path.resolve(),
        "dist/templates",
        template
      );
      ctx.body = renderFile(templatePath, data);
    }
  };
  await next();
};

export default renderTmpl;
