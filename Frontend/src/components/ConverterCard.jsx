import { ArrowLeftRight } from "lucide-react";
import CurrencySelect from "./CurrencySelect";

export default function ConverterCard({
  amount,
  setAmount,
  fromCurrency,
  setFromCurrency,
  toCurrency,
  setToCurrency,
  currencies,
  result,
  swapCurrencies,
}) {
  return (
    <div className="w-full max-w-lg rounded-3xl border border-white/20 bg-white/90 p-4 shadow-xl backdrop-blur-xl sm:p-5">
        {/* Header */}
        <div className="mb-4 text-center">
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
            💱
            </div>

            <h1 className="text-xl font-bold text-slate-900">
            Currency Converter
            </h1>

            <p className="mt-1 text-xs text-slate-500">
            Live exchange rates
            </p>
        </div>

        {/* Amount */}
        <div className="mb-4">
            <label className="mb-1 block text-xs font-medium text-slate-600">
            Amount
            </label>

            <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-lg font-semibold outline-none focus:border-blue-500"
            />
        </div>

        {/* Currency Selects */}
        <div className="relative grid gap-3 md:grid-cols-2">
            <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
                From
            </label>

            <CurrencySelect
                value={fromCurrency}
                currencies={currencies}
                onChange={setFromCurrency}
            />
            </div>

            <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
                To
            </label>

            <CurrencySelect
                value={toCurrency}
                currencies={currencies}
                onChange={setToCurrency}
            />
            </div>

            <button
            onClick={swapCurrencies}
            className="
                absolute left-1/2 top-1/2 z-10
                hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2
                items-center justify-center rounded-full bg-white
                shadow-md md:flex
            "
            >
            <ArrowLeftRight size={18} />
            </button>

            {/* Mobile Swap */}
            <button
            onClick={swapCurrencies}
            className="flex h-10 w-full items-center justify-center rounded-xl bg-slate-100 md:hidden"
            >
            <ArrowLeftRight size={18} />
            </button>
        </div>

        {/* Result */}
        <div className="mt-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-center text-white">
            <p className="text-xs text-blue-100">
            Converted Amount
            </p>

            <h2 className="mt-1 break-words text-2xl font-bold">
            {result}
            </h2>
        </div>
    </div>
  );
}