import { resolve } from "node:path";
import "reflect-metadata";
import express, { Express } from "express";
import { CreateApplication, XTaskHttpApplication } from "@xtaskjs/core";
import { ExpressAdapter, ExpressAdapterOptions } from "@xtaskjs/express-http";
import { appConfig } from "./app.config";

export interface CreateStarterAppOptions {
  autoListen?: boolean;
  host?: string;
  port?: number;
  adapterOptions?: ExpressAdapterOptions;
}

export interface StarterApplication {
  expressApp: Express;
  application: XTaskHttpApplication;
}

export async function createStarterApplication(
  options: CreateStarterAppOptions = {},
): Promise<StarterApplication> {
  const expressApp = express();
  const { templateEngine, staticFiles } = options.adapterOptions ?? {};
  const adapter = new ExpressAdapter(expressApp, {
    templateEngine: {
      viewsPath: resolve(__dirname, "../views"),
      ...templateEngine,
      views: { home: "home.html", ...templateEngine?.views },
    },
    staticFiles: {
      publicPath: resolve(__dirname, "../public"),
      urlPrefix: "/assets",
      ...staticFiles,
    },
  });

  const application = await CreateApplication({
    container: appConfig.container,
    hotManifestWatcher: appConfig.hotManifestWatcher,
    prebuiltManifest: appConfig.prebuiltManifest,
    adapter,
    autoListen: options.autoListen ?? false,
    server: {
      host: options.host ?? appConfig.host,
      port: options.port ?? appConfig.port,
    },
  });

  return {
    expressApp,
    application,
  };
}

export async function startStarterApplication(): Promise<StarterApplication> {
  return createStarterApplication({ autoListen: true });
}
