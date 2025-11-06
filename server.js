import express from "express";
import dotenv, { config } from "dotenv";
import connectDB from "./src/config/configdb.js";
import configViewEngine from "./src/config/viewEngine.js";
import bodyParser from "body-parser";
import initWebRoutes from "./src/route/web.js";

dotenv.config();

const PORT = process.env.PORT || 8080;
let app = express();
configViewEngine(app);

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

initWebRoutes(app);

app.listen(PORT, () => {
  console.log(`✓ Server running on http://localhost:${PORT}`);
});

export default app;
