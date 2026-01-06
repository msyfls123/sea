import Koa from "koa";

export interface IAppContext extends Koa.DefaultContext {
  render(template: string, data: Record<string, unknown>): void;
}
