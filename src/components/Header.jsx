import { FileText } from 'lucide-react';

export default function Header({ onNewQuote, quoteCount }) {
  return (
    <header className="sticky top-0 z-50 bg-ink-900 border-b border-ink-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-copper-500 rounded-lg flex items-center justify-center">
            <FileText size={16} className="text-white" />
          </div>
          <div>
            <span className="font-display text-cream-50 text-lg font-semibold tracking-wide">
              Orveta
            </span>
            <span className="hidden sm:inline text-ink-300 text-xs ml-2 font-mono tracking-widest uppercase">
              Orçamentos
            </span>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          {quoteCount > 0 && (
            <span className="badge bg-ink-700 text-ink-300 font-mono">
              {quoteCount} salvo{quoteCount !== 1 ? 's' : ''}
            </span>
          )}
          <button onClick={onNewQuote} className="btn-copper text-sm py-2">
            <span className="text-lg leading-none">+</span>
            Novo Orçamento
          </button>
        </div>
      </div>
    </header>
  );
}
