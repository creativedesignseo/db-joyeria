import React, { useState } from 'react';
import { Instagram, Mail, ArrowRight, Diamond } from 'lucide-react';

export default function App() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen bg-white text-stone-900 flex flex-col selection:bg-stone-200">
      
      {/* Línea decorativa superior */}
      <div className="h-px bg-gradient-to-r from-transparent via-stone-200 to-transparent" />

      {/* Contenido principal */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        
        {/* Logo */}
        <div className="mb-16 animate-fade-in">
          <img 
            src="/logo.png" 
            alt="Dream Beauty Jewelry" 
            className="h-20 md:h-28 lg:h-32 w-auto"
          />
        </div>

        {/* Línea decorativa con diamante */}
        <div className="flex items-center gap-6 mb-16 animate-fade-in-delay-1">
          <div className="w-20 md:w-32 h-px bg-gradient-to-r from-transparent to-stone-300" />
          <Diamond className="w-4 h-4 text-stone-400" />
          <div className="w-20 md:w-32 h-px bg-gradient-to-l from-transparent to-stone-300" />
        </div>

        {/* Texto principal */}
        <div className="text-center max-w-xl mb-16 animate-fade-in-delay-2">
          <p className="text-xs md:text-sm tracking-[0.4em] uppercase text-stone-400 mb-6">
            Próximamente
          </p>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-light tracking-wide mb-8 leading-tight text-stone-800">
            Estamos preparando algo especial para ti
          </h1>
          <p className="text-stone-500 text-base md:text-lg font-light leading-relaxed">
            Una colección exclusiva de joyería donde cada pieza cuenta una historia de elegancia y sofisticación.
          </p>
        </div>

        {/* Formulario de suscripción */}
        <div className="w-full max-w-md animate-fade-in-delay-3">
          {!isSubscribed ? (
            <form onSubmit={handleSubmit}>
              <p className="text-center text-xs tracking-[0.2em] uppercase text-stone-400 mb-4">
                Sé la primera en descubrirlo
              </p>
              <div className="flex items-center border border-stone-200 hover:border-stone-400 transition-colors duration-300">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Tu correo electrónico"
                  className="flex-1 bg-transparent py-4 px-5 text-stone-800 placeholder:text-stone-300 focus:outline-none text-sm"
                  required
                />
                <button
                  type="submit"
                  className="bg-stone-900 hover:bg-stone-800 text-white px-6 py-4 transition-colors duration-300 group"
                >
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center py-4 animate-fade-in border border-stone-200 px-6">
              <p className="text-stone-600 text-sm">
                ✓ ¡Gracias! Te notificaremos del lanzamiento.
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Footer elegante */}
      <footer className="py-10 px-6 border-t border-stone-100">
        <div className="flex flex-col items-center gap-8 max-w-4xl mx-auto">
          
          {/* Redes sociales */}
          <div className="flex items-center gap-8">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-stone-400 hover:text-stone-900 transition-colors duration-300"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a 
              href="mailto:info@dreambeautyjewelry.com"
              className="text-stone-400 hover:text-stone-900 transition-colors duration-300"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-stone-300 text-xs tracking-[0.2em] uppercase">
            © 2024 Dream Beauty Jewelry
          </p>
        </div>
      </footer>
    </div>
  );
}
