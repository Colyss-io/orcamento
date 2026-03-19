import { Plus, Wrench } from 'lucide-react';
import ServiceRow from './ServiceRow';
import { formatCurrency, getTotal, createEmptyService } from '../utils/formatters';

export default function ServicesList({ services, onChange }) {
  function addService() {
    onChange([...services, createEmptyService()]);
  }

  function updateService(id, patch) {
    onChange(services.map(s => s.id === id ? { ...s, ...patch } : s));
  }

  function deleteService(id) {
    if (services.length === 1) return;
    onChange(services.filter(s => s.id !== id));
  }

  const total = getTotal(services);

  return (
    <div className="card animate-fade-in-up stagger-2">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 rounded-lg bg-cream-200 flex items-center justify-center">
          <Wrench size={15} className="text-ink-700" />
        </div>
        <div>
          <h2 className="font-display text-ink-900 font-semibold text-lg leading-none">
            Serviços
          </h2>
          <p className="text-ink-300 text-xs mt-0.5">
            {services.length} item{services.length !== 1 ? 'ns' : ''}
          </p>
        </div>
        <button onClick={addService} className="btn-ghost ml-auto text-sm py-2">
          <Plus size={14} />
          Adicionar
        </button>
      </div>

      {/* Rows */}
      <div className="flex flex-col gap-3 ml-3">
        {services.map((service, idx) => (
          <ServiceRow
            key={service.id}
            service={service}
            index={idx}
            onChange={patch => updateService(service.id, patch)}
            onDelete={() => deleteService(service.id)}
            isOnly={services.length === 1}
          />
        ))}
      </div>

      {/* Total bar */}
      <div className="mt-6 pt-5 border-t border-ink-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium tracking-widest uppercase text-ink-300">Total Geral</span>
            <span className="badge bg-cream-200 text-ink-500 font-mono text-[11px]">
              {services.length} serviço{services.length !== 1 ? 's' : ''}
            </span>
          </div>
          <div className="text-right">
            <div className="font-display text-3xl font-bold text-ink-900 leading-none">
              {formatCurrency(total)}
            </div>
          </div>
        </div>
      </div>

      {/* Add more */}
      <button
        onClick={addService}
        className="mt-4 w-full border-2 border-dashed border-ink-100 rounded-xl py-3 text-ink-300 text-sm
                   hover:border-copper-300 hover:text-copper-500 hover:bg-copper-100/30 transition-all duration-200
                   flex items-center justify-center gap-2 font-medium"
      >
        <Plus size={15} />
        Adicionar serviço
      </button>
    </div>
  );
}
