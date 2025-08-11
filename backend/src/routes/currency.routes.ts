import { Router } from "express";
import { getCurrencies, convertCurrency } from "../controllers/currency.controller.js";

const router = Router();

router.get("/list", getCurrencies);
router.get("/convert", convertCurrency);

export default router;
