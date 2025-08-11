import axios from "axios";


export async function fetchCurrencies() {
  const BASE_URL = process.env.CURRENCY_API_BASE_URL;
  const API_KEY = process.env.CURRENCY_API_KEY;
  
  const res = await axios.get(`${BASE_URL}/currencies`, {
    params: { apikey: API_KEY }
  });
  console.log(res, 'data')
  return res.data.data;
}

export async function fetchConversion(from: string, to: string, amount: number) {
  const BASE_URL = process.env.CURRENCY_API_BASE_URL;
  const API_KEY = process.env.CURRENCY_API_KEY;

  const res = await axios.get(`${BASE_URL}/latest`, {
    params: { apikey: API_KEY, base_currency: from, currencies: to }
  });
  const rate = res.data.data[to];
  return { from, to, amount, rate, result: amount * rate };
}
