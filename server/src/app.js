import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import propertyRoutes from "./routes/propertyRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
const app = express();

import { fileURLToPath } from "node:url";
const dist = fileURLToPath(new URL("../../client/dist/", import.meta.url));
app.use(helmet({ contentSecurityPolicy: { directives: {
  "img-src": ["'self'", "https:", "data:"],
  "upgrade-insecure-requests": null
}}, strictTransportSecurity: false }));
app.use((req,res,next)=>{
  if (req.method !== "GET" && req.headers["sec-fetch-site"] === "cross-site") return res.sendStatus(403);
  next();
});

app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174"],
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/api/v1/properties", propertyRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/admin", adminRoutes);
app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Real Estate API is running"
  });

});

app.use("/api", (req,res)=>res.sendStatus(404));
app.use(express.static(dist));
app.get("/{*path}", (req,res)=>res.sendFile("index.html",{root:dist}));
export default app;