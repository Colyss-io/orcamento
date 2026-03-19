import { FileText, Zap, Shield, Download } from 'lucide-react';

export default function Hero({ onStart }) {
  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-4 py-16">
      {/* Decorative top */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-64 h-64 bg-copper-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-cream-200/60 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-ink-900 text-copper-300 text-xs font-medium
                        px-4 py-2 rounded-full mb-8 font-mono tracking-wider shadow-elegant">
          <span className="w-1.5 h-1.5 bg-copper-400 rounded-full animate-pulse" />
          100% Frontend · Funciona offline
        </div>

        {/* Logo mark */}
        <div className="w-20 h-20 bg-ink-900 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-deep">
          <FileText size={36} className="text-copper-400" />
        </div>

        {/* Headline */}
        <h1 className="font-display text-5xl sm:text-6xl font-bold text-ink-900 mb-4 leading-none text-balance">
          Orçamentos
          <br />
          <em className="text-copper-500 not-italic">profissionais</em>
          <br />
          em segundos
        </h1>

        <p className="text-ink-500 text-lg mb-10 max-w-lg mx-auto leading-relaxed">
          Crie, salve e exporte orçamentos em PDF com design elegante — 
          direto no navegador, sem cadastro, sem servidor.
        </p>

        {/* CTA */}
        <button
          onClick={onStart}
          className="btn-copper text-base px-8 py-4 rounded-xl shadow-lift mx-auto"
        >
          <span className="text-xl leading-none">+</span>
          Criar Novo Orçamento
        </button>

        {/* Features */}
        <div className="grid grid-cols-3 gap-6 mt-16">
          {[
            { icon: Zap, label: 'Cálculo automático', desc: 'Total atualizado em tempo real' },
            { icon: Shield, label: 'Dados locais', desc: 'Tudo salvo no seu dispositivo' },
            { icon: Download, label: 'PDF profissional', desc: 'Download direto do navegador' },
          ].map(({ icon: Icon, label, desc }) => (
            <div key={label} className="flex flex-col items-center text-center gap-2">
              <div className="w-10 h-10 bg-cream-200 rounded-xl flex items-center justify-center">
                <Icon size={18} className="text-ink-700" />
              </div>
              <div className="text-ink-900 font-medium text-sm">{label}</div>
              <div className="text-ink-300 text-xs">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
