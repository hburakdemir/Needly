export default function ProductItem({ product, onToggle, isLight }) {
  return (
    <label
      className={`flex items-center justify-between rounded-xl border px-3 py-2 transition ${
        isLight
          ? 'border-slate-300 bg-white hover:border-violet-400'
          : 'border-white/10 bg-slate-900/70 hover:border-violet-300/50'
      }`}
    >
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={Boolean(product.isDone)}
          onChange={onToggle}
          className="h-4 w-4 accent-violet-500"
        />
        <span
          className={`text-sm ${
            product.isDone
              ? 'text-slate-400 line-through'
              : isLight
                ? 'text-slate-800'
                : 'text-slate-100'
          }`}
        >
          {product.name}
        </span>
      </div>
      <span className={`text-xs ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
        {product.checkedBy ? `Isaretleyen: ${product.checkedBy.name}` : 'Isaretlenmedi'}
      </span>
    </label>
  );
}
