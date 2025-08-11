import { Request, Response } from "express";
import { fetchCurrencies, fetchConversion } from "../services/currency.service.js";

export const getCurrencies = async (_: Request, res: Response) => {
  try {
    const currencies = await fetchCurrencies();
    res.json(currencies);
  } catch (err) {
    console.log(err)
    res.status(500).json({ error: "Failed to fetch currencies" });
  }
};

export const convertCurrency = async (req: Request, res: Response) => {
  try {
    const { from, to, amount } = req.query;
    const result = await fetchConversion(from as string, to as string, Number(amount));
    res.json(result);
  } catch {
    res.status(500).json({ error: "Failed to convert currency" });
  }
};
