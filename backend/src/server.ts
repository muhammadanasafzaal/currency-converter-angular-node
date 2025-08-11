import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import currencyRoutes from "./routes/currency.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/currency", currencyRoutes);

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Server running on port ${port}`));
