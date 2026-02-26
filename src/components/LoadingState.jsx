export default function LoadingState({ label = "Loading..." }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center">
      <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-brand-500" />
      <p className="text-sm font-bold text-slate-500">{label}</p>
    </div>
  );
}
