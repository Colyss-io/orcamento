import { Trash2 } from 'lucide-react';
import { maskCurrency, getSubtotal, formatCurrency } from '../utils/formatters';

export default function ServiceRow({ service, index, onChange, onDelete, isOnly }) {
  function handlePrice(e) {
    const masked = maskCurrency(e.target.value);
    onChange({ unitPrice: masked });
  }

  function handleQty(e) {
    const val = e.target.value.replace(/[^0-9.]/g, '');
    onChange({ quantity: val });
  }

  const subtotal = getSubtotal(service);

  return (
    <div className="group relative bg-cream-50 border border-ink-100 rounded-xl p-4 transition-all duration-200 hover:border-ink-300 hover:shadow-elegant">
      {/* Row index badge */}
      <div className="absolute -left-2.5 top-4 w-5 h-5 bg-ink-900 text-cream-50 rounded-full flex items-center justify-center text-[10px] font-mono font-bold">
        {index + 1}
      </div>

      <div className="grid grid-cols-12 gap-3 items-end">
        {/* Service Name */}
        <div className="col-span-12 sm:col-span-5">
          {index === 0 && <label className="label-elegant">Serviço / Descrição</label>}
          <input
            type="text"
            className="input-elegant"
            placeholder="Ex: Instalação elétrica"
            value={service.name}
            onChange={e => onChange({ name: e.target.value })}
          />
        </div>

        {/* Quantity */}
        <div className="col-span-4 sm:col-span-2">
          {index === 0 && <label className="label-elegant">Qtd.</label>}
          <input
            type="text"
            inputMode="decimal"
            className="input-elegant text-center font-mono"
            placeholder="1"
            value={service.quantity}
            onChange={handleQty}
          />
        </div>

        {/* Unit price */}
        <div className="col-span-8 sm:col-span-3">
          {index === 0 && <label className="label-elegant">Valor Unitário</label>}
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-300 text-xs font-mono">R$</span>
            <input
              type="text"
              inputMode="numeric"
              className="input-elegant pl-8 font-mono"
              placeholder="0,00"
              value={service.unitPrice}
              onChange={handlePrice}
            />
          </div>
        </div>

        {/* Subtotal */}
        <div className="col-span-10 sm:col-span-2">
          {index === 0 && <label className="label-elegant">Subtotal</label>}
          <div className="input-elegant bg-cream-200 text-right font-mono text-ink-700 cursor-default select-none">
            {formatCurrency(subtotal)}
          </div>
        </div>

        {/* Delete */}
        <div className="col-span-2 sm:col-span-1 flex items-end justify-end">
          {index === 0 && <div className="label-elegant opacity-0">—</div>}
          <button
            onClick={onDelete}
            disabled={isOnly}
            className={`w-10 h-[42px] rounded-lg flex items-center justify-center transition-all duration-200
              ${isOnly
                ? 'text-ink-100 cursor-not-allowed'
                : 'text-ink-300 hover:text-red-500 hover:bg-red-50'
              }`}
            title="Remover serviço"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
