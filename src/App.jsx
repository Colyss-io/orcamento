import { useState, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import QuoteForm from './components/QuoteForm';
import ServicesList from './components/ServicesList';
import ActionBar from './components/ActionBar';
import SavedQuotes from './components/SavedQuotes';
import Toast from './components/Toast';
import { useQuoteStorage } from './hooks/useQuoteStorage';
import { generatePDF } from './utils/pdfGenerator';
import { createEmptyService, generateId, generateQuoteNumber } from './utils/formatters';

function createEmptyQuote() {
  return {
    id: generateId(),
    quoteNumber: generateQuoteNumber(),
    clientName: '',
    clientPhone: '',
    description: '',
    date: new Date().toISOString(),
    services: [createEmptyService()],
  };
}

export default function App() {
  const [view, setView] = useState('home'); // 'home' | 'editor'
  const [quote, setQuote] = useState(createEmptyQuote());
  const [toast, setToast] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const { savedQuotes, saveQuote, deleteQuote } = useQuoteStorage();

  function showToast(message, type = 'success') {
    setToast({ message, type, key: Date.now() });
  }

  function handleNewQuote() {
    setQuote(createEmptyQuote());
    setView('editor');
  }

  function handleFormChange(patch) {
    setQuote(q => ({ ...q, ...patch }));
  }

  function handleServicesChange(services) {
    setQuote(q => ({ ...q, services }));
  }

  function handleLoad(saved) {
    setQuote({ ...saved, date: saved.date || new Date().toISOString() });
    setView('editor');
    showToast(`Orçamento de ${saved.clientName || 'cliente'} carregado`);
  }

  function handleDelete(id) {
    deleteQuote(id);
    showToast('Orçamento excluído', 'error');
  }

  function handleClear() {
    const confirmed = window.confirm('Limpar todos os campos do formulário?');
    if (confirmed) {
      setQuote(createEmptyQuote());
      showToast('Formulário limpo');
    }
  }

  function validate() {
    if (!quote.clientName.trim()) {
      showToast('Informe o nome do cliente', 'error');
      return false;
    }
    const hasService = quote.services.some(s => s.name.trim());
    if (!hasService) {
      showToast('Adicione pelo menos um serviço', 'error');
      return false;
    }
    return true;
  }

  async function handleSave() {
    if (!validate()) return;
    setIsSaving(true);
    await new Promise(r => setTimeout(r, 300));
    const ok = saveQuote(quote);
    setIsSaving(false);
    if (ok) showToast('Orçamento salvo com sucesso!');
    else showToast('Erro ao salvar', 'error');
  }

  async function handlePDF() {
    if (!validate()) return;
    setIsGenerating(true);
    try {
      await generatePDF(quote);
      showToast('PDF gerado e baixado!');
    } catch (e) {
      console.error(e);
      showToast('Erro ao gerar PDF', 'error');
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col relative">
      <Header
        onNewQuote={handleNewQuote}
        quoteCount={savedQuotes.length}
      />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-8">
        {view === 'home' ? (
          <div className="relative">
            <Hero onStart={handleNewQuote} />
            {savedQuotes.length > 0 && (
              <div className="mt-8">
                <SavedQuotes
                  quotes={savedQuotes}
                  onLoad={handleLoad}
                  onDelete={handleDelete}
                />
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-ink-300 animate-fade-in">
              <button
                onClick={() => setView('home')}
                className="hover:text-ink-700 transition-colors"
              >
                Início
              </button>
              <span>/</span>
              <span className="text-ink-700 font-medium">
                {quote.clientName || 'Novo Orçamento'}
              </span>
              <span className="ml-auto font-mono text-xs text-ink-100 bg-cream-200 px-2 py-1 rounded">
                {quote.quoteNumber}
              </span>
            </div>

            <QuoteForm data={quote} onChange={handleFormChange} />
            <ServicesList services={quote.services} onChange={handleServicesChange} />
            <ActionBar
              onSave={handleSave}
              onPDF={handlePDF}
              onClear={handleClear}
              isSaving={isSaving}
              isGenerating={isGenerating}
            />

            {/* Saved quotes below editor */}
            {savedQuotes.length > 0 && (
              <div className="mt-4">
                <SavedQuotes
                  quotes={savedQuotes}
                  onLoad={handleLoad}
                  onDelete={handleDelete}
                />
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-ink-100 py-6 text-center">
        <p className="text-ink-300 text-xs font-mono">
          Orveta · Gerador de Orçamentos · Dados salvos localmente
        </p>
      </footer>

      {/* Toast notifications */}
      {toast && (
        <Toast
          key={toast.key}
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
