interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SizeGuideModal = ({ isOpen, onClose }: SizeGuideModalProps) => {
  if (!isOpen) return null;

  const sizeData = [
    { size: 'S', chest: '92-96', waist: '78-82', height: '165-170' },
    { size: 'M', chest: '96-100', waist: '82-86', height: '170-175' },
    { size: 'L', chest: '100-104', waist: '86-90', height: '175-180' },
    { size: 'XL', chest: '104-110', waist: '90-96', height: '180-185' },
    { size: 'XXL', chest: '110-116', waist: '96-102', height: '185-190' },
  ];

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-charcoal/60 backdrop-blur-sm animate-fade-in">
      <div className="relative bg-ivory w-full max-w-2xl p-8 lg:p-12 shadow-2xl border border-sand/30 overflow-y-auto max-h-[90vh]">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-charcoal/40 hover:text-charcoal transition-colors"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="text-center mb-10">
          <h2 className="text-3xl font-display text-charcoal mb-2">Guide des Tailles</h2>
          <p className="text-sm tracking-widest text-gold uppercase">Trouvez votre ajustement parfait</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-sm border-collapse">
            <thead>
              <tr className="border-b border-charcoal/10">
                <th className="py-4 font-bold uppercase tracking-widest text-charcoal/60">Taille</th>
                <th className="py-4 font-bold uppercase tracking-widest text-charcoal/60">Poitrine (cm)</th>
                <th className="py-4 font-bold uppercase tracking-widest text-charcoal/60">Taille (cm)</th>
                <th className="py-4 font-bold uppercase tracking-widest text-charcoal/60">Stature (cm)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal/5">
              {sizeData.map((row) => (
                <tr key={row.size} className="hover:bg-sand/10 transition-colors">
                  <td className="py-4 font-bold text-charcoal">{row.size}</td>
                  <td className="py-4 text-charcoal/70">{row.chest}</td>
                  <td className="py-4 text-charcoal/70">{row.waist}</td>
                  <td className="py-4 text-charcoal/70">{row.height}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 p-6 bg-sand/5 border-l-2 border-gold space-y-3">
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-charcoal">Note sur la coupe</h4>
          <p className="text-sm text-charcoal/60 leading-relaxed italic">
            "Nos vêtements traditionnels sont conçus pour offrir une coupe aisée et confortable. Si vous préférez un ajustement plus cintré (moderne), nous vous recommandons de choisir une taille en dessous de votre taille habituelle."
          </p>
        </div>
      </div>
    </div>
  );
};

export default SizeGuideModal;
