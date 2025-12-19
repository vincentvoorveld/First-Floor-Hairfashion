import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import express from "express";
import path from "path";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Serve the static website folder for First Floor Hairfashion
  const staticPath = path.resolve(process.cwd(), "static");
  app.use("/static", express.static(staticPath));
  
  // Redirect root to static site for easy testing
  app.get("/", (_req, res) => {
    res.redirect("/static/");
  });

  return httpServer;
}
