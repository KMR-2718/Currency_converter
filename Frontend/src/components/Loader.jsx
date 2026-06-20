export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-6">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

      <p className="text-sm font-medium text-slate-500">
        Fetching exchange rates...
      </p>
    </div>
  );
}