import { useState, useEffect } from 'react';

const STORAGE_KEY = 'orveta_quotes';

export function useQuoteStorage() {
  const [savedQuotes, setSavedQuotes] = useState([]);

  useEffect(() => {
    loadQuotes();
  }, []);

  function loadQuotes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setSavedQuotes(JSON.parse(raw));
      }
    } catch (e) {
      console.error('Erro ao carregar orçamentos:', e);
    }
  }

  function saveQuote(quote) {
    try {
      const existing = [...savedQuotes];
      const idx = existing.findIndex(q => q.id === quote.id);
      let updated;
      if (idx >= 0) {
        updated = existing.map(q => q.id === quote.id ? { ...quote, updatedAt: new Date().toISOString() } : q);
      } else {
        updated = [{ ...quote, savedAt: new Date().toISOString() }, ...existing];
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setSavedQuotes(updated);
      return true;
    } catch (e) {
      console.error('Erro ao salvar orçamento:', e);
      return false;
    }
  }

  function deleteQuote(id) {
    try {
      const updated = savedQuotes.filter(q => q.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setSavedQuotes(updated);
      return true;
    } catch (e) {
      console.error('Erro ao excluir orçamento:', e);
      return false;
    }
  }

  return { savedQuotes, saveQuote, deleteQuote, loadQuotes };
}
