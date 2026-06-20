import axios from "axios";

const BASE_URL =
  "https://api.exchangerate-api.com/v4/latest";

export const getRates = async (currency) => {
  const response = await axios.get(
    `${BASE_URL}/${currency}`
  );
  return response.data;
};