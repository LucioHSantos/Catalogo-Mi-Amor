import React from 'react';
import { ArrowRight, ExternalLink, Sparkles } from 'lucide-react';
import Logo from './components/Logo';

const NEW_SITE_URL = 'https://floricultura.casaejardimmacae.com.br/';

export default function App() {
  return (
    <div
      className="min-h-screen bg-rose-50/30 font-sans text-rose-950 flex flex-col selection:bg-rose-200 selection:text-rose-900"
      id="app-root"
    >
      {/* Banner Inicial */}
      <header className="relative w-full bg-white border-b border-rose-100" id="shop-header">
        <div className="relative h-64 md:h-80 w-full overflow-hidden bg-rose-950" id="hero-banner">
          <img
            src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=1600&auto=format&fit=crop&q=80"
            alt="Casa e Jardim Floricultura Banner"
            className="absolute inset-0 w-full h-full object-cover opacity-50 select-none scale-105 filter blur-[0.5px]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-rose-950 via-rose-950/60 to-transparent" />

          <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-8">
            <div className="flex items-center gap-3 mb-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/20 text-rose-200 border border-rose-400/30 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-rose-300" />
                Catálogo de Flores Premium
              </span>
            </div>
            <div className="flex items-center gap-4 flex-wrap">
              <Logo size="md" showText={false} className="shadow-lg rounded-full" />
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white font-semibold tracking-wide">
                Casa e Jardim <span className="text-rose-300 italic font-normal">Floricultura</span>
              </h1>
            </div>
            <p className="text-rose-100/90 font-sans text-sm md:text-base max-w-2xl mt-3 font-light">
              Especialistas em criar momentos inesquecíveis. Buquês exclusivos, rosas selecionadas e arranjos florais repletos de sentimento.
            </p>
          </div>
        </div>
      </header>

      {/* Mensagem de Mudança de Site */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-12 sm:py-16">
        <section className="w-full max-w-2xl bg-white rounded-2xl border border-rose-100 shadow-lg p-8 sm:p-12 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-rose-950 tracking-tight">
            Mudamos de endereço!
          </h2>

          <p className="mt-4 text-rose-950/80 text-base sm:text-lg leading-relaxed font-light">
            Este site está pausado. Agora estamos atendendo no nosso novo site:
          </p>

          <div className="mt-6">
            <a
              href={NEW_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-rose-700 hover:text-rose-900 font-semibold text-base sm:text-lg break-all underline underline-offset-4 decoration-rose-300 hover:decoration-rose-600 transition"
            >
              <span>{NEW_SITE_URL}</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
          </div>

          <div className="mt-8">
            <a
              href={NEW_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-rose-700 hover:bg-rose-800 text-white font-semibold text-sm sm:text-base px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition duration-200"
            >
              <span>Acessar o novo site</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
