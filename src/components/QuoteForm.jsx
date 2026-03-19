import { useState, useEffect } from 'react';
import { User, Phone, AlignLeft, Calendar } from 'lucide-react';
import { maskPhone, formatDate } from '../utils/formatters';

export default function QuoteForm({ data, onChange }) {
  const [localPhone, setLocalPhone] = useState(data.clientPhone || '');

  useEffect(() => {
    setLocalPhone(data.clientPhone || '');
  }, [data.clientPhone]);

  function handlePhone(e) {
    const masked = maskPhone(e.target.value);
    setLocalPhone(masked);
    onChange({ clientPhone: masked });
  }

  return (
    <div className="card animate-fade-in-up stagger-1">
      {/* Section header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 rounded-lg bg-cream-200 flex items-center justify-center">
          <User size={15} className="text-ink-700" />
        </div>
        <div>
          <h2 className="font-display text-ink-900 font-semibold text-lg leading-none">
            Dados do Cliente
          </h2>
          <p className="text-ink-300 text-xs mt-0.5">Informações básicas do orçamento</p>
        </div>

        {/* Auto date badge */}
        <div className="ml-auto flex items-center gap-1.5 text-xs text-ink-500 bg-cream-200 rounded-lg px-3 py-1.5">
          <Calendar size={12} />
          <span className="font-mono">{formatDate(new Date(data.date))}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Client Name */}
        <div className="sm:col-span-2">
          <label className="label-elegant">
            Nome do Cliente <span className="text-copper-500">*</span>
          </label>
          <div className="relative">
            <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300" />
            <input
              type="text"
              className="input-elegant pl-9"
              placeholder="Ex: João Silva / Empresa ABC"
              value={data.clientName}
              onChange={e => onChange({ clientName: e.target.value })}
              required
            />
          </div>
        </div>

        {/* Phone */}
        <div>
          <label className="label-elegant">Telefone</label>
          <div className="relative">
            <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300" />
            <input
              type="text"
              className="input-elegant pl-9"
              placeholder="(00) 00000-0000"
              value={localPhone}
              onChange={handlePhone}
              inputMode="numeric"
            />
          </div>
        </div>

        {/* Quote number (read-only) */}
        <div>
          <label className="label-elegant">Nº do Orçamento</label>
          <input
            type="text"
            className="input-elegant font-mono bg-cream-200 cursor-default text-ink-500"
            value={data.quoteNumber || '—'}
            readOnly
          />
        </div>

        {/* Description */}
        <div className="sm:col-span-2">
          <label className="label-elegant">Descrição Geral</label>
          <div className="relative">
            <AlignLeft size={14} className="absolute left-3.5 top-3.5 text-ink-300" />
            <textarea
              className="input-elegant pl-9 resize-none min-h-[80px]"
              placeholder="Descreva brevemente o escopo deste orçamento..."
              value={data.description}
              onChange={e => onChange({ description: e.target.value })}
              rows={3}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
