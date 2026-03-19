import { Download, Save, Trash2, RotateCcw } from 'lucide-react';

export default function ActionBar({ onSave, onPDF, onClear, isSaving, isGenerating }) {
  return (
    <div className="animate-fade-in-up stagger-3">
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Left actions */}
          <div className="flex gap-2">
            <button onClick={onClear} className="btn-ghost flex-1 sm:flex-none justify-center">
              <RotateCcw size={14} />
              Limpar
            </button>
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Right actions */}
          <div className="flex gap-3">
            <button
              onClick={onSave}
              disabled={isSaving}
              className="btn-ghost flex-1 sm:flex-none justify-center"
            >
              <Save size={14} />
              {isSaving ? 'Salvando...' : 'Salvar'}
            </button>

            <button
              onClick={onPDF}
              disabled={isGenerating}
              className="btn-copper flex-1 sm:flex-none justify-center"
            >
              <Download size={14} />
              {isGenerating ? 'Gerando...' : 'Gerar PDF'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
