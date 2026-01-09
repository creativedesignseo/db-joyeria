import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Search, ChevronRight, Star, Heart, Instagram, Facebook, Twitter, ArrowLeft, ChevronDown, Filter, MapPin, Phone, Mail, Clock, CreditCard, CheckCircle } from 'lucide-react';

// Componente principal
export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [scrolled, setScrolled] = useState(false);
  
  // ESTADOS DE NAVEGACIÓN
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentCategory, setCurrentCategory] = useState(null); // 'Anillos', 'Collares', etc., o 'All'
  const [specialPage, setSpecialPage] = useState(null); // 'contact', 'legal', 'returns', 'checkout', 'success'

  // Detectar scroll para añadir sombra sutil
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // FUNCIONES DE NAVEGACIÓN
  const goHome = () => {
    setSelectedProduct(null);
    setCurrentCategory(null);
    setSpecialPage(null);
    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false);
  };

  const goToProduct = (product) => {
    setSelectedProduct(product);
    setSpecialPage(null);
    window.scrollTo(0, 0);
  };

  const goToCategory = (category) => {
    setCurrentCategory(category);
    setSelectedProduct(null);
    setSpecialPage(null);
    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false);
  };

  const goToSpecialPage = (pageName) => {
    setSpecialPage(pageName);
    setSelectedProduct(null);
    setCurrentCategory(null);
    setIsCartOpen(false); // Cerramos el carrito si vamos al checkout
    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false);
  };

  const goBackToCollection = () => {
    if (selectedProduct && currentCategory) {
        setSelectedProduct(null); // Vuelve a la colección activa
    } else {
        goHome();
    }
  };
  
  const handleCheckout = (e) => {
      e.preventDefault();
      // Simulación de proceso de pago
      setTimeout(() => {
          setCart([]); // Vaciar carrito
          goToSpecialPage('success');
      }, 1500);
  };

  // Productos de ejemplo (Mock Data)
  const products = [
    {
      id: 1,
      name: "Anillo Solitario Éternel",
      price: 1250,
      category: "Anillos",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800",
      description: "La máxima expresión del compromiso. Oro blanco de 18k forjado a mano con un diamante central de corte brillante de 1.5 quilates.",
      details: ["Oro Blanco 18k", "Diamante 1.5ct", "Corte Brillante", "Hecho a mano en Italia"]
    },
    {
      id: 2,
      name: "Collar Perla Aurora",
      price: 890,
      category: "Collares",
      image: "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&q=80&w=800",
      description: "Una pieza que captura la luz del amanecer. Cadena delicada de oro amarillo con una perla cultivada de los mares del sur.",
      details: ["Oro Amarillo 18k", "Perla del Mar del Sur", "Cadena ajustable 45-50cm"]
    },
    {
      id: 3,
      name: "Pendientes Gota de Oro",
      price: 450,
      category: "Pendientes",
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800",
      description: "Minimalismo en estado puro. Estas gotas de oro sólido están diseñadas para moverse contigo.",
      details: ["Oro Amarillo 24k", "Cierre de seguridad", "Peso ligero (3g)"]
    },
    {
      id: 4,
      name: "Pulsera Tennis Classic",
      price: 3200,
      category: "Pulseras",
      image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800",
      description: "Un clásico que nunca falla. Línea continua de diamantes engastados individualmente en una estructura flexible de platino.",
      details: ["Platino 950", "Diamantes VS1", "Cierre invisible de seguridad"]
    },
    {
      id: 5,
      name: "Anillo Dual Tone",
      price: 980,
      category: "Anillos",
      image: "https://images.unsplash.com/photo-1603561591411-cdb58a6e178a?auto=format&fit=crop&q=80&w=800",
      description: "La armonía de los opuestos. Una fusión arquitectónica de oro rosa y plata esterlina oxidada.",
      details: ["Oro Rosa 14k & Plata 925", "Acabado mate y pulido", "Diseño ancho"]
    },
    {
      id: 6,
      name: "Gargantilla Minimal",
      price: 320,
      category: "Collares",
      image: "https://images.unsplash.com/photo-1602751584552-8ba73d40f7d8?auto=format&fit=crop&q=80&w=800",
      description: "Sencillez radical. Una línea fina que descansa sobre la clavícula, aportando un toque de luz sutil.",
      details: ["Oro Blanco 14k", "Grosor 1mm", "Cierre de reasa"]
    },
    {
      id: 7,
      name: "Anillo Zafiro Real",
      price: 2100,
      category: "Anillos",
      image: "https://images.unsplash.com/photo-1598560916730-8488e7343e74?auto=format&fit=crop&q=80&w=800",
      description: "Un zafiro azul profundo rodeado de un halo de diamantes pequeños en oro blanco.",
      details: ["Zafiro Azul 2ct", "Halo Diamantes", "Oro Blanco 18k"]
    },
    {
        id: 8,
        name: "Anillo Promesa Dorada",
        price: 650,
        category: "Anillos",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800", 
        description: "Banda simple y elegante de oro de 24k con textura martillada.",
        details: ["Oro 24k", "Textura Artesanal", "Ancho 4mm"]
    }
  ];

  // Filtrar productos según la categoría seleccionada
  const filteredProducts = currentCategory && currentCategory !== 'All' 
    ? products.filter(p => p.category === currentCategory)
    : products;

  const addToCart = (product) => {
    setCart([...cart, product]);
    setIsCartOpen(true);
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="font-sans text-stone-800 antialiased selection:bg-stone-200 selection:text-black">
      {/* Navbar (Oculto en Checkout para evitar distracciones) */}
      {specialPage !== 'checkout' && specialPage !== 'success' && (
        <nav 
            className={`fixed w-full z-50 transition-all duration-500 ease-in-out px-6 md:px-12 py-4 flex justify-between items-center bg-white/95 backdrop-blur-md ${
            scrolled ? 'shadow-sm py-3' : 'py-5'
            }`}
        >
            <button className="md:hidden" onClick={() => setIsMobileMenuOpen(true)}>
            <Menu className="w-6 h-6 text-stone-800" />
            </button>

            <div className="hidden md:flex space-x-8 text-sm tracking-widest uppercase font-medium">
            <button onClick={() => goToCategory('All')} className="hover:text-stone-500 transition-colors">Colecciones</button>
            <button onClick={() => goToCategory('Anillos')} className="hover:text-stone-500 transition-colors">Anillos</button>
            <button onClick={() => goToCategory('Collares')} className="hover:text-stone-500 transition-colors">Collares</button>
            <button onClick={() => goToSpecialPage('contact')} className="hover:text-stone-500 transition-colors">Contacto</button>
            </div>

            <div className="absolute left-1/2 transform -translate-x-1/2 flex justify-center items-center cursor-pointer" onClick={goHome}>
            <img 
                src="/logo.png" 
                alt="DB Joyería" 
                className="h-12 md:h-16 object-contain transition-all duration-300 hover:opacity-80"
                onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
                }}
            />
            <h1 className="text-2xl font-serif font-bold tracking-widest hidden whitespace-nowrap" style={{display: 'none'}}>DB JOYERÍA</h1>
            </div>

            <div className="flex items-center space-x-6">
            <button className="hidden md:block hover:scale-110 transition-transform">
                <Search className="w-5 h-5 text-stone-800" />
            </button>
            <button 
                className="relative hover:scale-110 transition-transform"
                onClick={() => setIsCartOpen(true)}
            >
                <ShoppingBag className="w-5 h-5 text-stone-800" />
                {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                    {cart.length}
                </span>
                )}
            </button>
            </div>
        </nav>
      )}

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-white p-6 flex flex-col animate-in slide-in-from-left duration-300">
          <div className="flex justify-between items-center mb-10">
            <span className="font-serif text-xl italic">Menú</span>
            <button onClick={() => setIsMobileMenuOpen(false)}>
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="flex flex-col space-y-6 text-2xl font-serif">
            <button onClick={() => goToCategory('All')} className="text-left border-b border-stone-100 pb-2">Ver Todo</button>
            <button onClick={() => goToCategory('Anillos')} className="text-left border-b border-stone-100 pb-2">Anillos</button>
            <button onClick={() => goToCategory('Collares')} className="text-left border-b border-stone-100 pb-2">Collares</button>
            <button onClick={() => goToSpecialPage('contact')} className="text-left border-b border-stone-100 pb-2">Contacto</button>
            <button onClick={() => goToSpecialPage('returns')} className="text-left border-b border-stone-100 pb-2">Envíos y Devoluciones</button>
            <button onClick={goHome} className="text-left border-b border-stone-100 pb-2">Inicio</button>
          </div>
        </div>
      )}

      {/* MAIN CONTENT SWITCHER */}
      <main className={`${specialPage === 'checkout' || specialPage === 'success' ? 'pt-0' : 'pt-24'} min-h-screen`}>
        {selectedProduct ? (
          // --- PÁGINA DE PRODUCTO ---
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="max-w-7xl mx-auto px-6 md:px-12 py-8">
              <button 
                onClick={goBackToCollection}
                className="flex items-center text-sm text-stone-500 hover:text-black mb-8 transition-colors uppercase tracking-wider"
              >
                <ArrowLeft className="w-4 h-4 mr-2" /> {currentCategory ? `Volver a ${currentCategory}` : 'Volver al Inicio'}
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
                <div className="space-y-4">
                  <div className="aspect-[4/5] bg-stone-100 w-full overflow-hidden">
                    <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
                  </div>
                </div>

                <div className="flex flex-col justify-center sticky top-32 h-fit">
                  <span className="text-sm tracking-[0.2em] text-stone-500 uppercase mb-2">{selectedProduct.category}</span>
                  <h1 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">{selectedProduct.name}</h1>
                  <p className="text-2xl font-medium text-stone-900 mb-8">${selectedProduct.price}</p>
                  
                  <div className="prose prose-stone mb-10">
                    <p className="text-stone-600 font-light leading-relaxed">{selectedProduct.description}</p>
                  </div>

                  <div className="flex gap-4 mb-10">
                    <button 
                      onClick={() => addToCart(selectedProduct)}
                      className="flex-1 bg-stone-900 text-white py-4 text-sm uppercase tracking-widest hover:bg-stone-800 transition-colors"
                    >
                      Añadir al carrito
                    </button>
                    <button className="p-4 border border-stone-200 hover:border-black transition-colors">
                      <Heart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : specialPage === 'checkout' ? (
           // --- PÁGINA DE CHECKOUT (VERSIÓN ORIGINAL/EDITORIAL) ---
           <div className="flex flex-col lg:flex-row min-h-screen animate-in fade-in slide-in-from-right duration-500">
              {/* Left Column: Formulario */}
              <div className="w-full lg:w-3/5 px-6 md:px-12 lg:px-24 py-12 lg:py-16">
                 {/* Header Simplificado para Checkout */}
                 <div className="flex items-center mb-12 cursor-pointer" onClick={goHome}>
                     <img src="/logo.png" alt="DB Logo" className="h-8 md:h-10 object-contain mr-4" onError={(e) => e.target.style.display = 'none'} />
                     <span className="font-serif font-bold tracking-widest text-lg">DB JOYERÍA</span>
                 </div>

                 <div className="mb-8 flex items-center text-xs uppercase tracking-widest text-stone-400">
                    <span className="text-stone-900">Carrito</span>
                    <ChevronRight className="w-3 h-3 mx-2" />
                    <span className="text-stone-900">Detalles</span>
                    <ChevronRight className="w-3 h-3 mx-2" />
                    <span>Pago</span>
                 </div>

                 <form onSubmit={handleCheckout} className="max-w-xl">
                    {/* Contacto */}
                    <div className="mb-12">
                        <h3 className="font-serif text-2xl mb-6 flex justify-between items-center">
                            Contacto
                            <span className="text-xs font-sans text-stone-400 font-normal underline cursor-pointer">Iniciar sesión</span>
                        </h3>
                        <div className="space-y-4">
                            <input type="email" required placeholder="Email o teléfono móvil" className="w-full py-3 bg-transparent border-b border-stone-300 focus:border-stone-900 outline-none transition-colors placeholder:text-stone-400 text-sm" />
                            <div className="flex items-center">
                                <input type="checkbox" id="news" className="mr-3 accent-stone-900" />
                                <label htmlFor="news" className="text-xs text-stone-500">Enviadme novedades y ofertas exclusivas</label>
                            </div>
                        </div>
                    </div>

                    {/* Envío */}
                    <div className="mb-12">
                        <h3 className="font-serif text-2xl mb-6">Dirección de Envío</h3>
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <input type="text" required placeholder="Nombre" className="w-full py-3 bg-transparent border-b border-stone-300 focus:border-stone-900 outline-none transition-colors placeholder:text-stone-400 text-sm" />
                                <input type="text" required placeholder="Apellidos" className="w-full py-3 bg-transparent border-b border-stone-300 focus:border-stone-900 outline-none transition-colors placeholder:text-stone-400 text-sm" />
                            </div>
                            <input type="text" required placeholder="Dirección" className="w-full py-3 bg-transparent border-b border-stone-300 focus:border-stone-900 outline-none transition-colors placeholder:text-stone-400 text-sm" />
                            <input type="text" placeholder="Apartamento, local, etc. (opcional)" className="w-full py-3 bg-transparent border-b border-stone-300 focus:border-stone-900 outline-none transition-colors placeholder:text-stone-400 text-sm" />
                            <div className="grid grid-cols-3 gap-4">
                                <input type="text" required placeholder="Código Postal" className="w-full py-3 bg-transparent border-b border-stone-300 focus:border-stone-900 outline-none transition-colors placeholder:text-stone-400 text-sm" />
                                <input type="text" required placeholder="Ciudad" className="w-full py-3 bg-transparent border-b border-stone-300 focus:border-stone-900 outline-none transition-colors placeholder:text-stone-400 text-sm col-span-2" />
                            </div>
                            <input type="text" required placeholder="Teléfono" className="w-full py-3 bg-transparent border-b border-stone-300 focus:border-stone-900 outline-none transition-colors placeholder:text-stone-400 text-sm" />
                        </div>
                    </div>

                    {/* Pago Simulado */}
                    <div className="mb-12">
                        <h3 className="font-serif text-2xl mb-6">Pago</h3>
                        <div className="border border-stone-200 rounded p-4">
                            <div className="flex items-center justify-between mb-4 text-stone-500">
                                <span className="text-xs uppercase tracking-widest font-bold text-stone-900">Tarjeta de Crédito</span>
                                <div className="flex space-x-2">
                                    <CreditCard className="w-5 h-5" />
                                </div>
                            </div>
                            <div className="space-y-4">
                                <input type="text" placeholder="Número de tarjeta" className="w-full p-3 bg-stone-50 border-none outline-none text-sm" />
                                <div className="grid grid-cols-2 gap-4">
                                    <input type="text" placeholder="MM / AA" className="w-full p-3 bg-stone-50 border-none outline-none text-sm" />
                                    <input type="text" placeholder="CVC" className="w-full p-3 bg-stone-50 border-none outline-none text-sm" />
                                </div>
                                <input type="text" placeholder="Nombre en la tarjeta" className="w-full p-3 bg-stone-50 border-none outline-none text-sm" />
                            </div>
                        </div>
                    </div>

                    <button type="submit" className="w-full bg-stone-900 text-white py-5 text-sm uppercase tracking-widest hover:bg-stone-800 transition-colors shadow-lg">
                        Pagar Ahora - ${total}
                    </button>
                    <div className="text-center mt-6">
                        <button type="button" onClick={() => setIsCartOpen(true)} className="text-xs uppercase tracking-widest text-stone-500 hover:text-stone-900">
                             Volver al carrito
                        </button>
                    </div>
                 </form>
              </div>

              {/* Right Column: Resumen Pedido */}
              <div className="w-full lg:w-2/5 bg-stone-50 px-6 md:px-12 py-12 lg:py-16 border-l border-stone-100">
                  <div className="max-w-md mx-auto sticky top-12">
                      <h3 className="font-serif text-2xl mb-8 text-stone-900">Tu Pedido</h3>
                      <div className="space-y-6 mb-8 border-b border-stone-200 pb-8">
                          {cart.map((item, index) => (
                              <div key={index} className="flex items-center justify-between">
                                  <div className="flex items-center">
                                      <div className="relative w-16 h-16 bg-white border border-stone-200 rounded overflow-hidden mr-4">
                                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                          <span className="absolute -top-2 -right-2 bg-stone-900 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">1</span>
                                      </div>
                                      <div>
                                          <p className="font-serif text-stone-900">{item.name}</p>
                                          <p className="text-xs text-stone-500">{item.category}</p>
                                      </div>
                                  </div>
                                  <p className="font-medium text-stone-900">${item.price}</p>
                              </div>
                          ))}
                          {cart.length === 0 && <p className="text-stone-400 text-sm italic">Tu carrito está vacío.</p>}
                      </div>

                      <div className="space-y-3 text-sm text-stone-600 mb-8 border-b border-stone-200 pb-8">
                          <div className="flex justify-between">
                              <span>Subtotal</span>
                              <span>${total}</span>
                          </div>
                          <div className="flex justify-between">
                              <span>Envío</span>
                              <span className="text-stone-400">Gratis (Promoción)</span>
                          </div>
                      </div>

                      <div className="flex justify-between items-center text-xl font-serif text-stone-900">
                          <span>Total</span>
                          <span>${total}</span>
                      </div>
                  </div>
              </div>
           </div>
        ) : specialPage === 'success' ? (
            // --- PÁGINA ÉXITO (POST-COMPRA) ---
            <div className="min-h-screen flex flex-col justify-center items-center text-center p-6 bg-white animate-in zoom-in-95 duration-700">
                <CheckCircle className="w-16 h-16 text-green-800 mb-6" />
                <span className="text-sm tracking-[0.3em] uppercase text-stone-500 mb-4">Pedido #DB-8821</span>
                <h1 className="text-4xl md:text-6xl font-serif text-stone-900 mb-6">¡Gracias por tu compra!</h1>
                <p className="max-w-md mx-auto text-stone-600 font-light mb-10 leading-relaxed">
                    Hemos recibido tu pedido correctamente. En breve recibirás un email de confirmación con los detalles del envío.
                </p>
                <button 
                    onClick={goHome} 
                    className="border-b border-stone-900 text-stone-900 pb-1 text-sm uppercase tracking-widest hover:opacity-60 transition-opacity"
                >
                    Volver a la tienda
                </button>
            </div>
        ) : specialPage === 'contact' ? (
          // --- PÁGINA DE CONTACTO ---
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="bg-stone-50 py-16 px-6 md:px-12 text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-4">Contáctanos</h2>
                <p className="text-stone-500 font-light">Estamos aquí para ayudarte a encontrar tu pieza perfecta.</p>
             </div>
             <div className="max-w-6xl mx-auto px-6 md:px-12 pb-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {/* Info Column */}
                    <div>
                        <div className="mb-10">
                            <h3 className="font-serif text-2xl mb-6">Visítanos</h3>
                            <div className="flex items-start mb-4 text-stone-600">
                                <MapPin className="w-5 h-5 mr-4 mt-1 flex-shrink-0" />
                                <p className="leading-relaxed">Av. de la Libertad 123,<br/>Barrio de Salamanca,<br/>28001 Madrid, España</p>
                            </div>
                        </div>
                        <div className="mb-10">
                            <h3 className="font-serif text-2xl mb-6">Atención al Cliente</h3>
                            <div className="space-y-4 text-stone-600">
                                <div className="flex items-center">
                                    <Phone className="w-5 h-5 mr-4" />
                                    <span>+34 912 345 678</span>
                                </div>
                                <div className="flex items-center">
                                    <Mail className="w-5 h-5 mr-4" />
                                    <span>info@dbjoyeria.com</span>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h3 className="font-serif text-2xl mb-6">Horario</h3>
                            <div className="flex items-start text-stone-600">
                                <Clock className="w-5 h-5 mr-4 mt-1" />
                                <div>
                                    <p>Lunes - Viernes: 10:00 - 20:00</p>
                                    <p>Sábados: 10:00 - 14:00</p>
                                    <p>Domingos: Cerrado</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Form Column */}
                    <div className="bg-white p-8 md:p-10 border border-stone-100 shadow-sm">
                        <h3 className="font-serif text-2xl mb-8">Envíanos un mensaje</h3>
                        <form className="space-y-6">
                            <div>
                                <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Nombre Completo</label>
                                <input type="text" className="w-full border-b border-stone-300 py-2 outline-none focus:border-stone-900 transition-colors" placeholder="Tu nombre" />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Email</label>
                                <input type="email" className="w-full border-b border-stone-300 py-2 outline-none focus:border-stone-900 transition-colors" placeholder="tu@email.com" />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Mensaje</label>
                                <textarea rows="4" className="w-full border-b border-stone-300 py-2 outline-none focus:border-stone-900 transition-colors resize-none" placeholder="¿En qué podemos ayudarte?"></textarea>
                            </div>
                            <button className="w-full bg-stone-900 text-white py-4 text-sm uppercase tracking-widest hover:bg-stone-800 transition-colors mt-4">
                                Enviar Mensaje
                            </button>
                        </form>
                    </div>
                </div>
             </div>
          </div>
        ) : specialPage === 'legal' ? (
           // --- PÁGINA LEGAL ---
           <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="max-w-3xl mx-auto px-6 md:px-12 py-24">
                  <h1 className="text-3xl md:text-4xl font-serif text-stone-900 mb-12 text-center">Aviso Legal y Privacidad</h1>
                  <div className="prose prose-stone prose-lg mx-auto font-light text-justify">
                      <p>Bienvenido al sitio web de DB Joyería. El acceso y uso de este sitio web están sujetos a los siguientes términos y condiciones y a todas las leyes aplicables.</p>
                      
                      <h4 className="font-serif text-xl mt-8 mb-4">1. Propiedad Intelectual</h4>
                      <p>Todo el contenido incluido en este sitio, como texto, gráficos, logotipos, iconos de botones, imágenes y software, es propiedad de DB Joyería o de sus proveedores de contenido y está protegido por las leyes internacionales de derechos de autor.</p>
                      
                      <h4 className="font-serif text-xl mt-8 mb-4">2. Privacidad de Datos</h4>
                      <p>Nos tomamos muy en serio su privacidad. Toda la información personal recopilada, como su nombre, dirección de correo electrónico y dirección postal, se utilizará únicamente para procesar sus pedidos y mejorar su experiencia de compra. No compartimos su información con terceros sin su consentimiento explícito.</p>
                      
                      <h4 className="font-serif text-xl mt-8 mb-4">3. Limitación de Responsabilidad</h4>
                      <p>DB Joyería no será responsable de ningún daño directo, indirecto, incidental, especial o consecuente que resulte del uso o la imposibilidad de uso de este sitio web o de los productos adquiridos.</p>
                  </div>
              </div>
           </div>
        ) : specialPage === 'returns' ? (
            // --- PÁGINA ENVÍOS Y DEVOLUCIONES ---
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="max-w-3xl mx-auto px-6 md:px-12 py-24">
                   <h1 className="text-3xl md:text-4xl font-serif text-stone-900 mb-12 text-center">Envíos y Devoluciones</h1>
                   <div className="space-y-12">
                       <div className="bg-stone-50 p-8">
                           <h4 className="font-serif text-xl mb-4 flex items-center"><Clock className="w-5 h-5 mr-3"/> Envíos</h4>
                           <p className="text-stone-600 font-light mb-4">Realizamos envíos asegurados a todo el mundo. Todos nuestros pedidos se preparan en un plazo de 24-48 horas laborables.</p>
                           <ul className="list-disc pl-5 text-sm text-stone-500 space-y-2">
                               <li><strong>España (Península):</strong> 24-48 horas (Gratis).</li>
                               <li><strong>Europa:</strong> 3-5 días laborables (15€).</li>
                               <li><strong>Internacional:</strong> 5-10 días laborables (35€).</li>
                           </ul>
                       </div>

                       <div className="border border-stone-100 p-8">
                           <h4 className="font-serif text-xl mb-4">Política de Devoluciones</h4>
                           <p className="text-stone-600 font-light mb-4 text-justify">Queremos que ame su joya. Si por alguna razón no está completamente satisfecho, aceptamos devoluciones dentro de los <strong>30 días</strong> posteriores a la recepción del pedido.</p>
                           <p className="text-stone-600 font-light mb-4 text-justify">Las piezas deben estar sin usar, en su estado original y con el embalaje intacto. Las piezas personalizadas o grabadas no admiten devolución salvo defecto de fábrica.</p>
                           <button onClick={() => goToSpecialPage('contact')} className="text-stone-900 underline mt-4 text-sm font-medium">Contactar para iniciar una devolución</button>
                       </div>
                   </div>
               </div>
            </div>
        ) : currentCategory ? (
          // --- PÁGINA DE COLECCIÓN / CATEGORÍA ---
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Collection Header */}
            <div className="bg-stone-50 py-16 md:py-24 px-6 md:px-12 text-center mb-12">
                <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-stone-500 mb-4 block">Colección Exclusiva</span>
                <h2 className="text-4xl md:text-6xl font-serif text-stone-900 mb-6 capitalize">
                    {currentCategory === 'All' ? 'Todas las Colecciones' : currentCategory}
                </h2>
                <p className="max-w-2xl mx-auto text-stone-600 font-light">
                    {currentCategory === 'Anillos' && "Símbolos de eternidad y compromiso, forjados en metales nobles."}
                    {currentCategory === 'Collares' && "Piezas que enmarcan el rostro y capturan la luz en cada movimiento."}
                    {currentCategory === 'Pendientes' && "El toque final de elegancia para cualquier ocasión."}
                    {currentCategory === 'All' && "Descubre nuestra selección completa de joyería fina artesanal."}
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 pb-24">
                {/* Filters / Count */}
                <div className="flex justify-between items-center mb-8 border-b border-stone-100 pb-4">
                    <span className="text-sm text-stone-500">{filteredProducts.length} Piezas</span>
                    <button className="flex items-center text-sm uppercase tracking-widest hover:text-stone-500">
                        Filtrar <Filter className="w-4 h-4 ml-2" />
                    </button>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                    {filteredProducts.map((product) => (
                        <div key={product.id} className="group cursor-pointer" onClick={() => goToProduct(product)}>
                            <div className="relative aspect-[4/5] overflow-hidden mb-4 bg-stone-100">
                                <img 
                                    src={product.image} 
                                    alt={product.name} 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <button 
                                    onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                                    className="absolute bottom-4 right-4 bg-white p-3 rounded-full shadow-md translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-stone-900 hover:text-white"
                                >
                                    <ShoppingBag className="w-5 h-5" />
                                </button>
                            </div>
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-serif text-lg text-stone-900 group-hover:text-stone-600 transition-colors">{product.name}</h3>
                                    <span className="text-xs text-stone-500 uppercase tracking-wider">{product.category}</span>
                                </div>
                                <span className="font-medium text-stone-900">${product.price}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredProducts.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-stone-500 text-lg font-serif">No hay productos en esta categoría por el momento.</p>
                        <button onClick={() => goToCategory('All')} className="mt-4 underline">Ver todo</button>
                    </div>
                )}
            </div>
          </div>
        ) : (
          // --- HOME PAGE ---
          <>
            {/* Hero Section */}
            <header className="relative h-[90vh] min-h-[600px] w-full overflow-hidden -mt-24">
              <div className="absolute inset-0">
                <img 
                  src="https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?auto=format&fit=crop&q=80&w=2000" 
                  alt="Joyas finas" 
                  className="w-full h-full object-cover object-center brightness-[0.85]"
                />
              </div>
              <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white p-6 pt-20">
                <span className="text-sm md:text-base tracking-[0.3em] uppercase mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">Nueva Colección 2024</span>
                <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">Elegancia Atemporal</h2>
                <button 
                    onClick={() => goToCategory('All')}
                    className="bg-white text-black px-10 py-4 text-sm tracking-widest uppercase hover:bg-stone-200 transition-colors animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200"
                >
                  Descubrir
                </button>
              </div>
            </header>

            {/* Categories Grid - AHORA CLICKABLES */}
            <section className="py-24 px-6 md:px-12 bg-stone-50">
              <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-12">
                  <div>
                    <h3 className="text-3xl md:text-4xl font-serif text-stone-900 mb-2">Categorías</h3>
                    <p className="text-stone-500 font-light">Explora nuestra selección por tipo</p>
                  </div>
                  <button onClick={() => goToCategory('All')} className="hidden md:flex items-center text-sm uppercase tracking-widest hover:text-stone-500 transition-colors group">
                    Ver todo <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    { title: "Anillos", img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=600" },
                    { title: "Collares", img: "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&q=80&w=600" },
                    { title: "Pendientes", img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600" }
                  ].map((cat, idx) => (
                    <div 
                        key={idx} 
                        className="group relative h-[400px] overflow-hidden cursor-pointer"
                        onClick={() => goToCategory(cat.title)}
                    >
                      <img 
                        src={cat.img} 
                        alt={cat.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
                      <div className="absolute bottom-8 left-8 text-white">
                        <h4 className="text-2xl font-serif mb-2">{cat.title}</h4>
                        <span className="text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-2 group-hover:translate-y-0 block">Ver Colección</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Featured Products */}
            <section className="py-24 px-6 md:px-12 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-sm tracking-[0.2em] text-stone-500 uppercase">Selección Exclusiva</span>
                        <h3 className="text-4xl md:text-5xl font-serif text-stone-900 mt-4">Los Favoritos</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                    {products.slice(0, 6).map((product) => (
                        <div key={product.id} className="group">
                        <div className="relative aspect-[4/5] overflow-hidden mb-6 bg-stone-100 cursor-pointer" onClick={() => goToProduct(product)}>
                            <img 
                            src={product.image} 
                            alt={product.name} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <button className="bg-white p-2 rounded-full shadow-lg hover:bg-stone-100 transition-colors" onClick={(e) => {e.stopPropagation();}}>
                                <Heart className="w-5 h-5 text-stone-900" />
                            </button>
                            </div>
                            <button 
                            onClick={(e) => {
                                e.stopPropagation();
                                addToCart(product);
                            }}
                            className="absolute bottom-0 left-0 w-full bg-white/95 text-stone-900 py-4 text-xs uppercase tracking-widest translate-y-full group-hover:translate-y-0 transition-transform duration-300 hover:bg-stone-900 hover:text-white"
                            >
                            Añadir al carrito - ${product.price}
                            </button>
                        </div>
                        <div className="text-center">
                            <span className="text-xs text-stone-500 uppercase tracking-wider">{product.category}</span>
                            <h4 
                            className="text-xl font-serif my-2 text-stone-900 group-hover:text-stone-600 transition-colors cursor-pointer"
                            onClick={() => goToProduct(product)}
                            >
                            {product.name}
                            </h4>
                            <p className="text-stone-900 font-medium">${product.price}</p>
                        </div>
                        </div>
                    ))}
                    </div>
                </div>
            </section>

            {/* Brand Story */}
            <section className="py-24 px-6 md:px-12 bg-stone-900 text-stone-100">
              <div className="max-w-4xl mx-auto text-center">
                <Star className="w-8 h-8 mx-auto mb-8 text-yellow-600" />
                <h3 className="text-3xl md:text-5xl font-serif mb-8 leading-tight">
                  "La joyería no es solo un accesorio, es la expresión silenciosa de quién eres."
                </h3>
                <p className="font-light text-stone-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                  Cada pieza en DB Joyería es creada artesanalmente, respetando la tradición y abrazando el diseño contemporáneo.
                </p>
                <button onClick={() => goToSpecialPage('contact')} className="border border-white/30 text-white px-8 py-3 text-sm uppercase tracking-widest hover:bg-white hover:text-stone-900 transition-colors">
                  Contáctanos
                </button>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Footer - Solo visible fuera del Checkout para evitar fugas */}
      {specialPage !== 'checkout' && specialPage !== 'success' && (
        <footer className="bg-white pt-24 pb-12 px-6 md:px-12 border-t border-stone-100">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="md:col-span-1">
                <h5 className="font-serif text-2xl mb-6">DB JOYERÍA</h5>
                <p className="text-stone-500 text-sm leading-relaxed mb-6">
                Creando belleza atemporal desde 1990.
                </p>
                <div className="flex space-x-4">
                <Instagram className="w-5 h-5 text-stone-400 hover:text-black cursor-pointer" />
                <Facebook className="w-5 h-5 text-stone-400 hover:text-black cursor-pointer" />
                <Twitter className="w-5 h-5 text-stone-400 hover:text-black cursor-pointer" />
                </div>
            </div>
            
            <div>
                <h6 className="uppercase text-xs tracking-widest font-bold mb-6">Explorar</h6>
                <ul className="space-y-4 text-sm text-stone-500">
                <li><button onClick={() => goToCategory('All')} className="hover:text-black">Colecciones</button></li>
                <li><button onClick={() => goToCategory('Anillos')} className="hover:text-black">Anillos</button></li>
                <li><a href="#" className="hover:text-black">Novedades</a></li>
                </ul>
            </div>

            <div>
                <h6 className="uppercase text-xs tracking-widest font-bold mb-6">Ayuda</h6>
                <ul className="space-y-4 text-sm text-stone-500">
                <li><button onClick={() => goToSpecialPage('returns')} className="hover:text-black">Envíos y Devoluciones</button></li>
                <li><button onClick={() => goToSpecialPage('contact')} className="hover:text-black">Contacto</button></li>
                </ul>
            </div>

            <div>
                <h6 className="uppercase text-xs tracking-widest font-bold mb-6">Newsletter</h6>
                <div className="flex border-b border-stone-300 pb-2">
                <input type="email" placeholder="Tu email" className="w-full outline-none text-sm placeholder:text-stone-300" />
                <button className="text-xs uppercase font-bold tracking-widest hover:text-stone-600">Enviar</button>
                </div>
            </div>
            </div>
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs text-stone-400 pt-8 border-t border-stone-100">
            <p>© 2024 DB Joyería. Todos los derechos reservados.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
                <button onClick={() => goToSpecialPage('legal')} className="hover:text-stone-900">Privacidad</button>
                <button onClick={() => goToSpecialPage('legal')} className="hover:text-stone-900">Términos</button>
            </div>
            </div>
        </footer>
      )}

      {/* Cart Sidebar */}
      <div className={`fixed inset-0 z-[60] flex justify-end transition-visibility duration-500 ${isCartOpen ? 'visible' : 'invisible'}`}>
        <div className={`absolute inset-0 bg-black/50 transition-opacity duration-500 ${isCartOpen ? 'opacity-100' : 'opacity-0'}`} onClick={() => setIsCartOpen(false)} />
        <div className={`relative w-full max-w-md bg-white h-full shadow-2xl transition-transform duration-500 flex flex-col ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="p-6 border-b border-stone-100 flex justify-between items-center">
            <h2 className="font-serif text-xl">Tu Cesta ({cart.length})</h2>
            <button onClick={() => setIsCartOpen(false)}><X className="w-6 h-6 text-stone-500 hover:text-black" /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col justify-center items-center text-stone-400">
                <ShoppingBag className="w-12 h-12 mb-4 opacity-20" />
                <p>Tu cesta está vacía</p>
                <button onClick={() => setIsCartOpen(false)} className="mt-6 text-stone-900 border-b border-stone-900 pb-1 text-sm uppercase tracking-widest">Seguir comprando</button>
              </div>
            ) : (
              cart.map((item, index) => (
                <div key={index} className="flex gap-4 animate-in slide-in-from-right-4 duration-500">
                  <div className="w-20 h-24 bg-stone-100 flex-shrink-0"><img src={item.image} alt={item.name} className="w-full h-full object-cover" /></div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div><h4 className="font-serif text-stone-900">{item.name}</h4><p className="text-xs text-stone-500 mt-1">{item.category}</p></div>
                    <div className="flex justify-between items-end"><span className="font-medium">${item.price}</span><button onClick={() => removeFromCart(item.id)} className="text-xs text-stone-400 underline hover:text-red-500">Eliminar</button></div>
                  </div>
                </div>
              ))
            )}
          </div>
          {cart.length > 0 && (
            <div className="p-6 border-t border-stone-100 bg-stone-50">
              <div className="flex justify-between items-center mb-4 text-lg font-serif"><span>Subtotal</span><span>${total}</span></div>
              <button 
                onClick={() => goToSpecialPage('checkout')}
                className="w-full bg-stone-900 text-white py-4 text-sm uppercase tracking-widest hover:bg-stone-800 transition-colors"
              >
                Finalizar Compra
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
