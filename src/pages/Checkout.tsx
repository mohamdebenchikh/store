import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

type Step = 'Informations' | 'Paiement' | 'Confirmation';

const Checkout = () => {
  const navigate = useNavigate();
  const { items, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState<Step>('Informations');
  const [orderNumber, setOrderNumber] = useState('');

  const shippingThreshold = 500;
  const shippingCost = totalPrice >= shippingThreshold ? 0 : 40;
  
  // Forms State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    deliveryMethod: 'delivery' as 'delivery' | 'pickup',
    address: '',
    city: 'Casablanca',
    zip: '',
    notes: '',
    paymentMethod: 'cmi' as 'cmi' | 'transfer' | 'cod',
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (items.length === 0 && step !== 'Confirmation') {
      navigate('/shop');
    }
  }, [items, step, navigate]);

  const validateInfo = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = 'Nom complet requis';
    if (!formData.phone.match(/^(?:\+212|0)[567]\d{8}$/)) newErrors.phone = 'Numéro invalide (+212... ou 06...)';
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = 'Email invalide';
    if (formData.deliveryMethod === 'delivery' && !formData.address) newErrors.address = 'Adresse requise';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePayment = () => {
    const newErrors: Record<string, string> = {};
    if (formData.paymentMethod === 'cmi') {
      if (!formData.cardName) newErrors.cardName = 'Nom requis';
      if (!formData.cardNumber.match(/^\d{16}$/)) newErrors.cardNumber = '16 chiffres requis';
      if (!formData.cardExpiry.match(/^(0[1-9]|1[0-2])\/\d{2}$/)) newErrors.cardExpiry = 'Format MM/YY';
      if (!formData.cardCvv.match(/^\d{3}$/)) newErrors.cardCvv = '3 chiffres';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (step === 'Informations') {
      if (validateInfo()) setStep('Paiement');
    } else if (step === 'Paiement') {
      if (validatePayment()) {
        const num = `DAA-2024-${Math.floor(Math.random() * 9000) + 1000}`;
        setOrderNumber(num);
        setStep('Confirmation');
        
        // Save to localStorage
        const order = {
          number: num,
          items,
          total: totalPrice + shippingCost + (formData.paymentMethod === 'cod' ? 10 : 0),
          customer: formData,
          date: new Date().toISOString()
        };
        const savedOrders = JSON.parse(localStorage.getItem('dar-al-asala-orders') || '[]');
        localStorage.setItem('dar-al-asala-orders', JSON.stringify([...savedOrders, order]));
        
        clearCart();
        window.scrollTo(0, 0);
      }
    }
  };

  const total = totalPrice + shippingCost + (formData.paymentMethod === 'cod' ? 10 : 0);

  return (
    <div className="min-h-screen bg-ivory pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Progress Bar */}
        <div className="max-w-3xl mx-auto mb-20">
          <div className="flex justify-between items-center relative">
            {/* Line */}
            <div className="absolute top-1/2 left-0 w-full h-px bg-sand/30 -translate-y-1/2 z-0" />
            
            {(['Informations', 'Paiement', 'Confirmation'] as Step[]).map((s, i) => (
              <div key={s} className="relative z-10 flex flex-col items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border text-[10px] font-bold transition-all duration-700 ${
                  step === s ? 'bg-gold border-gold text-charcoal scale-125' : 
                  (i < ['Informations', 'Paiement', 'Confirmation'].indexOf(step) ? 'bg-charcoal border-charcoal text-ivory' : 'bg-ivory border-sand text-charcoal/30')
                }`}>
                  {i < ['Informations', 'Paiement', 'Confirmation'].indexOf(step) ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg>
                  ) : i + 1}
                </div>
                <span className={`text-[10px] uppercase tracking-[0.2em] font-bold transition-colors duration-500 ${
                  step === s ? 'text-charcoal' : 'text-charcoal/30'
                }`}>{s}</span>
              </div>
            ))}
          </div>
        </div>

        {step !== 'Confirmation' ? (
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Left Form */}
            <div className="flex-1 space-y-12">
              {step === 'Informations' && (
                <div className="space-y-10 animate-fade-up">
                  <section className="space-y-6">
                    <h2 className="text-3xl font-display text-charcoal">Coordonnées</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-charcoal/40">Nom Complet</label>
                        <input 
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className={`w-full bg-transparent border-b py-3 focus:outline-none transition-colors ${errors.name ? 'border-red-800' : 'border-sand/30 focus:border-gold'}`}
                          placeholder="Mohamed Alami"
                        />
                        {errors.name && <p className="text-[10px] text-red-800 uppercase tracking-widest font-bold">{errors.name}</p>}
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-charcoal/40">Téléphone</label>
                        <input 
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          className={`w-full bg-transparent border-b py-3 focus:outline-none transition-colors ${errors.phone ? 'border-red-800' : 'border-sand/30 focus:border-gold'}`}
                          placeholder="06 XX XX XX XX"
                        />
                        {errors.phone && <p className="text-[10px] text-red-800 uppercase tracking-widest font-bold">{errors.phone}</p>}
                      </div>
                      <div className="md:col-span-2 space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-charcoal/40">Email</label>
                        <input 
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className={`w-full bg-transparent border-b py-3 focus:outline-none transition-colors ${errors.email ? 'border-red-800' : 'border-sand/30 focus:border-gold'}`}
                          placeholder="mohamed@example.com"
                        />
                        {errors.email && <p className="text-[10px] text-red-800 uppercase tracking-widest font-bold">{errors.email}</p>}
                      </div>
                    </div>
                  </section>

                  <section className="space-y-6">
                    <h2 className="text-3xl font-display text-charcoal">Mode de Récupération</h2>
                    <div className="grid grid-cols-2 gap-4">
                      <button 
                        onClick={() => setFormData({...formData, deliveryMethod: 'delivery'})}
                        className={`p-6 border text-left transition-all group ${formData.deliveryMethod === 'delivery' ? 'bg-charcoal border-charcoal text-ivory' : 'border-sand/30 hover:border-gold'}`}
                      >
                        <div className={`w-8 h-8 mb-4 flex items-center justify-center rounded-full ${formData.deliveryMethod === 'delivery' ? 'bg-gold text-charcoal' : 'bg-sand/10 text-gold'}`}>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 10l7-7 7 7M2 21h5a2 2 0 012-2h6a2 2 0 012 2h5" /></svg>
                        </div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] mb-1">Livraison à domicile</p>
                        <p className={`text-[10px] ${formData.deliveryMethod === 'delivery' ? 'text-ivory/60' : 'text-charcoal/40'}`}>Partout au Maroc en 2-4 jours</p>
                      </button>
                      <button 
                        onClick={() => setFormData({...formData, deliveryMethod: 'pickup'})}
                        className={`p-6 border text-left transition-all ${formData.deliveryMethod === 'pickup' ? 'bg-charcoal border-charcoal text-ivory' : 'border-sand/30 hover:border-gold'}`}
                      >
                        <div className={`w-8 h-8 mb-4 flex items-center justify-center rounded-full ${formData.deliveryMethod === 'pickup' ? 'bg-gold text-charcoal' : 'bg-sand/10 text-gold'}`}>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></svg>
                        </div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] mb-1">Retrait en boutique</p>
                        <p className={`text-[10px] ${formData.deliveryMethod === 'pickup' ? 'text-ivory/60' : 'text-charcoal/40'}`}>Casa / Fès / Rabat / Marrakech</p>
                      </button>
                    </div>

                    {formData.deliveryMethod === 'delivery' ? (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
                        <div className="md:col-span-3 space-y-2">
                          <label className="text-[10px] uppercase font-bold tracking-widest text-charcoal/40">Adresse de Livraison</label>
                          <input 
                            type="text"
                            value={formData.address}
                            onChange={(e) => setFormData({...formData, address: e.target.value})}
                            className={`w-full bg-transparent border-b py-3 focus:outline-none transition-colors ${errors.address ? 'border-red-800' : 'border-sand/30 focus:border-gold'}`}
                            placeholder="Rue, Quartier, N° App..."
                          />
                          {errors.address && <p className="text-[10px] text-red-800 uppercase tracking-widest font-bold">{errors.address}</p>}
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] uppercase font-bold tracking-widest text-charcoal/40">Ville</label>
                          <select 
                            value={formData.city}
                            onChange={(e) => setFormData({...formData, city: e.target.value})}
                            className="w-full bg-transparent border-b py-3 focus:outline-none border-sand/30 focus:border-gold appearance-none text-sm"
                          >
                            {['Casablanca', 'Fès', 'Rabat', 'Tanger', 'Marrakech', 'Oujda', 'Agadir'].map(c => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] uppercase font-bold tracking-widest text-charcoal/40">Code Postal</label>
                          <input 
                            type="text"
                            value={formData.zip}
                            onChange={(e) => setFormData({...formData, zip: e.target.value})}
                            className="w-full bg-transparent border-b py-3 focus:outline-none border-sand/30 focus:border-gold"
                            placeholder="20000"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="p-6 border border-gold/20 bg-gold/5 flex gap-4 items-center animate-fade-in">
                        <div className="text-gold"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" /></svg></div>
                        <p className="text-xs text-charcoal/60 leading-relaxed uppercase tracking-wider">Venez récupérer votre commande sous 2h dans notre boutique phare à <span className="font-bold text-charcoal">Fès Médina</span>.</p>
                      </div>
                    )}
                  </section>
                </div>
              )}

              {step === 'Paiement' && (
                <div className="space-y-10 animate-fade-up">
                  <section className="space-y-8">
                    <div className="flex justify-between items-baseline">
                      <h2 className="text-3xl font-display text-charcoal">Mode de Paiement</h2>
                      <div className="flex items-center gap-2 text-deep-green">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0110 0v4" /></svg>
                        <span className="text-[9px] uppercase tracking-widest font-bold">Sécurisé</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[
                        { id: 'cmi', name: 'CMI / Carte', icon: 'M2 10h20M2 14h20M2 18h20M2 6h20M2 10V6M22 10V6' },
                        { id: 'transfer', name: 'Virement', icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5' },
                        { id: 'cod', name: 'À la Livraison', icon: 'M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6' }
                      ].map((m) => (
                        <button 
                          key={m.id}
                          onClick={() => setFormData({...formData, paymentMethod: m.id as any})}
                          className={`p-6 border text-center transition-all ${formData.paymentMethod === m.id ? 'bg-charcoal border-charcoal text-ivory ring-2 ring-gold ring-offset-4' : 'border-sand/30 hover:border-gold'}`}
                        >
                          <div className={`w-8 h-8 mb-4 mx-auto flex items-center justify-center rounded-full ${formData.paymentMethod === m.id ? 'bg-gold text-charcoal' : 'bg-sand/10 text-gold'}`}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z" /></svg>
                          </div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.2em]">{m.name}</p>
                          {m.id === 'cod' && <p className="text-[9px] mt-2 text-gold/60">+10 MAD Frais</p>}
                        </button>
                      ))}
                    </div>

                    {formData.paymentMethod === 'cmi' && (
                      <div className="p-8 border border-sand/30 bg-white/50 space-y-6 animate-fade-in shadow-xl">
                        <div className="flex gap-4 mb-4">
                          <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-6 grayscale opacity-50" />
                          <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6 grayscale opacity-50" />
                        </div>
                        <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                          <div className="col-span-2 space-y-2">
                            <label className="text-[9px] uppercase font-bold tracking-widest text-charcoal/40">Nom sur la Carte</label>
                            <input 
                              type="text"
                              value={formData.cardName}
                              onChange={(e) => setFormData({...formData, cardName: e.target.value.toUpperCase()})}
                              className={`w-full bg-transparent border-b py-2 focus:outline-none transition-colors uppercase font-mono ${errors.cardName ? 'border-red-800' : 'border-sand/30 focus:border-gold'}`}
                            />
                          </div>
                          <div className="col-span-2 space-y-2">
                            <label className="text-[9px] uppercase font-bold tracking-widest text-charcoal/40">Numéro de la Carte</label>
                            <input 
                              type="text"
                              maxLength={16}
                              value={formData.cardNumber}
                              onChange={(e) => setFormData({...formData, cardNumber: e.target.value})}
                              className={`w-full bg-transparent border-b py-2 focus:outline-none font-mono ${errors.cardNumber ? 'border-red-800' : 'border-sand/30 focus:border-gold'}`}
                              placeholder="0000 0000 0000 0000"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[9px] uppercase font-bold tracking-widest text-charcoal/40">Expiration</label>
                            <input 
                              type="text"
                              maxLength={5}
                              value={formData.cardExpiry}
                              onChange={(e) => setFormData({...formData, cardExpiry: e.target.value})}
                              className={`w-full bg-transparent border-b py-2 focus:outline-none font-mono ${errors.cardExpiry ? 'border-red-800' : 'border-sand/30 focus:border-gold'}`}
                              placeholder="MM/YY"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[9px] uppercase font-bold tracking-widest text-charcoal/40">CVV</label>
                            <input 
                              type="password"
                              maxLength={3}
                              value={formData.cardCvv}
                              onChange={(e) => setFormData({...formData, cardCvv: e.target.value})}
                              className={`w-full bg-transparent border-b py-2 focus:outline-none font-mono ${errors.cardCvv ? 'border-red-800' : 'border-sand/30 focus:border-gold'}`}
                              placeholder="***"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {formData.paymentMethod === 'transfer' && (
                      <div className="p-8 border border-gold/30 bg-gold/5 space-y-4 animate-fade-in text-center">
                        <p className="text-[10px] uppercase font-bold tracking-widest text-gold text-center mb-2">Instructions</p>
                        <p className="text-sm text-charcoal/70 leading-relaxed italic">
                          "Les détails de notre RIB (Bank of Africa) vous seront communiqués sur la page suivante. Votre commande sera traitée dès réception du justificatif de virement."
                        </p>
                      </div>
                    )}
                  </section>
                </div>
              )}

              <div className="pt-10 flex flex-col md:flex-row gap-6">
                {step === 'Paiement' && (
                  <button 
                    onClick={() => setStep('Informations')}
                    className="flex-1 py-5 border border-charcoal text-charcoal text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-charcoal hover:text-ivory transition-all"
                  >
                    Retour
                  </button>
                )}
                <button 
                  onClick={handleNextStep}
                  className="flex-2 py-5 bg-charcoal text-ivory text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-gold transition-all"
                >
                  {step === 'Informations' ? 'Passer au Paiement' : 'Confirmer la Commande'}
                </button>
              </div>
            </div>

            {/* Right Summary */}
            <div className="w-full lg:w-96">
              <div className="bg-white/50 border border-sand/30 p-8 sticky top-32 space-y-8">
                <h3 className="text-xl font-display text-charcoal">Résumé</h3>
                
                <div className="space-y-4 overflow-y-auto max-h-60 scrollbar-hide pr-2">
                  {items.map((item) => (
                    <div key={`${item.id}-${item.selectedSize}-${item.selectedColor.name}`} className="flex justify-between items-center gap-4 text-xs">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-16 bg-sand/10 overflow-hidden">
                          <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="font-bold text-charcoal">{item.name}</p>
                          <p className="text-[9px] text-charcoal/40 uppercase tracking-widest">{item.quantity} x {item.selectedSize} | {item.selectedColor.name}</p>
                        </div>
                      </div>
                      <span className="font-bold text-gold">{item.price * item.quantity} MAD</span>
                    </div>
                  ))}
                </div>

                <div className="h-px bg-sand/20" />

                <div className="space-y-3">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-charcoal/40">
                    <span>Sous-total</span>
                    <span>{totalPrice} MAD</span>
                  </div>
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-charcoal/40">
                    <span>Livraison</span>
                    <span className={shippingCost === 0 ? 'text-deep-green' : ''}>
                      {shippingCost === 0 ? 'GRATUITE' : `${shippingCost} MAD`}
                    </span>
                  </div>
                  {formData.paymentMethod === 'cod' && (
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-gold">
                      <span>Frais de Gestion COD</span>
                      <span>10 MAD</span>
                    </div>
                  )}
                  <div className="flex justify-between items-baseline pt-4">
                    <span className="text-xs uppercase font-bold tracking-widest text-charcoal">Total</span>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-charcoal">{total} MAD</p>
                      <p className="text-[10px] text-charcoal/30 font-bold uppercase tracking-widest italic">TVA incluse</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-sand/10 border-l border-gold flex gap-3 items-center">
                  <div className="text-gold"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-charcoal/60">Paiement 100% Sécurisé</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Confirmation Step */
          <div className="max-w-3xl mx-auto space-y-12 animate-fade-in text-center py-10">
            <div className="flex justify-center">
              <svg width="120" height="120" viewBox="0 0 100 100" className="text-gold">
                {/* Moroccan Star Animation */}
                <path 
                  d="M50 5 L62 38 H95 L68 58 L78 92 L50 72 L22 92 L32 58 L5 38 H38 Z" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="0.5" 
                  className="animate-[dash_3s_ease-in-out_forwards]"
                  strokeDasharray="400"
                  strokeDashoffset="400"
                />
                <style>{`
                  @keyframes dash {
                    to { stroke-dashoffset: 0; fill: rgba(201, 168, 76, 0.1); }
                  }
                `}</style>
              </svg>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-5xl font-display text-charcoal">Commande Confirmée!</h1>
              <div className="flex items-center justify-center gap-3 text-[10px] uppercase tracking-widest font-bold text-deep-green bg-deep-green/5 py-2 px-4 shadow-sm">
                <span>Commande n°</span>
                <span>{orderNumber}</span>
              </div>
            </div>

            <div className="bg-sand/5 border border-sand/30 p-10 space-y-8 text-left">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <h4 className="text-[10px] uppercase font-bold tracking-widest text-charcoal/30">Livraison vers</h4>
                  <div className="space-y-1 text-sm text-charcoal">
                    <p className="font-bold uppercase tracking-wider">{formData.name}</p>
                    <p>{formData.address}</p>
                    <p>{formData.city}, {formData.zip}</p>
                    <p>{formData.phone}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="text-[10px] uppercase font-bold tracking-widest text-charcoal/30">Détails</h4>
                  <div className="space-y-1 text-sm text-charcoal">
                    <p>Mode: {formData.deliveryMethod === 'delivery' ? 'Domicile' : 'Retrait en boutique'}</p>
                    <p>Paiement: {formData.paymentMethod === 'cmi' ? 'Carte Bancaire' : (formData.paymentMethod === 'transfer' ? 'Virement' : 'Espèces')}</p>
                    <p className="font-bold text-gold">Arrivée prévue: 3-5 jours ouvrables</p>
                  </div>
                </div>
              </div>

              {formData.paymentMethod === 'transfer' && (
                <div className="p-6 border border-gold/30 bg-gold/5 space-y-3">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-gold">RIB Bank of Africa</h4>
                  <p className="font-mono text-charcoal tracking-widest">011 780 00000 123456789 01</p>
                  <p className="text-[9px] text-charcoal/40 leading-relaxed uppercase">Envoyez le justificatif à orders@daralasala.ma avec le numéro de commande.</p>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/shop" 
                className="px-12 py-5 bg-charcoal text-ivory text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-gold transition-all"
              >
                Continuer mes Achats
              </Link>
              <button 
                className="px-12 py-5 border border-charcoal text-charcoal text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-charcoal hover:text-ivory transition-all"
              >
                Suivre ma Commande
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;
