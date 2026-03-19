import { FolderOpen, Trash2, ChevronRight, Clock, FileText } from 'lucide-react';
import { formatCurrency, formatDateShort, getTotal } from '../utils/formatters';

export default function SavedQuotes({ quotes, onLoad, onDelete }) {
  if (quotes.length === 0) {
    return (
      <div className="card animate-fade-in-up stagger-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-cream-200 flex items-center justify-center">
            <FolderOpen size={15} className="text-ink-700" />
          </div>
          <h2 className="font-display text-ink-900 font-semibold text-lg leading-none">
            Orçamentos Salvos
          </h2>
        </div>
        <div className="text-center py-10">
          <div className="w-12 h-12 bg-cream-200 rounded-full flex items-center justify-center mx-auto mb-3">
            <FileText size={20} className="text-ink-300" />
          </div>
          <p className="text-ink-300 text-sm">Nenhum orçamento salvo ainda.</p>
          <p className="text-ink-100 text-xs mt-1">Clique em "Salvar" para guardar o orçamento atual.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card animate-fade-in-up stagger-4">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-8 h-8 rounded-lg bg-cream-200 flex items-center justify-center">
          <FolderOpen size={15} className="text-ink-700" />
        </div>
        <div>
          <h2 className="font-display text-ink-900 font-semibold text-lg leading-none">
            Orçamentos Salvos
          </h2>
          <p className="text-ink-300 text-xs mt-0.5">{quotes.length} orçamento{quotes.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {quotes.map(quote => {
          const total = getTotal(quote.services || []);
          const savedAt = quote.savedAt ? new Date(quote.savedAt) : null;

          return (
            <div
              key={quote.id}
              className="group flex items-center gap-3 p-3.5 rounded-xl border border-ink-100 bg-cream-50
                         hover:border-ink-300 hover:shadow-elegant transition-all duration-200"
            >
              {/* Icon */}
              <div className="w-9 h-9 bg-ink-900 rounded-lg flex items-center justify-center flex-shrink-0">
                <FileText size={14} className="text-cream-50" />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="font-medium text-ink-900 text-sm truncate">
                  {quote.clientName || 'Sem nome'}
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="font-mono text-xs text-ink-300">
                    {quote.quoteNumber}
                  </span>
                  {savedAt && (
                    <>
                      <span className="text-ink-100">·</span>
                      <span className="text-xs text-ink-300 flex items-center gap-1">
                        <Clock size={10} />
                        {formatDateShort(savedAt)}
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Total */}
              <div className="text-right flex-shrink-0">
                <div className="font-mono font-semibold text-sm text-ink-900">
                  {formatCurrency(total)}
                </div>
                <div className="text-xs text-ink-300">
                  {(quote.services || []).length} item{(quote.services || []).length !== 1 ? 'ns' : ''}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <button
                  onClick={() => onLoad(quote)}
                  className="p-1.5 rounded-lg hover:bg-cream-200 text-ink-500 hover:text-ink-900 transition-colors"
                  title="Carregar orçamento"
                >
                  <ChevronRight size={14} />
                </button>
                <button
                  onClick={() => onDelete(quote.id)}
                  className="p-1.5 rounded-lg hover:bg-red-50 text-ink-300 hover:text-red-500 transition-colors"
                  title="Excluir orçamento"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
