import { useEffect, useState } from "react";
import ConverterCard from "./components/ConverterCard";
import { getRates } from "./services/api";

export default function App() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] =
    useState("USD");
  const [toCurrency, setToCurrency] =
    useState("INR");
  const [currencies, setCurrencies] = useState([]);
  const [result, setResult] = useState("0");

  useEffect(() => {
    convertCurrency();
  }, [amount, fromCurrency, toCurrency]);

  const convertCurrency = async () => {
    try {
      const data = await getRates(fromCurrency);

      setCurrencies(
        Object.keys(data.rates)
      );

      const rate = data.rates[toCurrency];

      setResult(
        (amount * rate).toFixed(2)
      );
    } catch (error) {
      console.log(error);
    }
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-blue-950 to-indigo-900 flex items-center justify-center p-4 sm:p-6">

      <ConverterCard
        amount={amount}
        setAmount={setAmount}
        fromCurrency={fromCurrency}
        setFromCurrency={setFromCurrency}
        toCurrency={toCurrency}
        setToCurrency={setToCurrency}
        currencies={currencies}
        result={result}
        swapCurrencies={swapCurrencies}
      />

    </div>
  );
}