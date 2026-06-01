const WhatsAppButton = () => {
  const phoneNumber = '+212600000000'; // Replace with real number
  const message = encodeURIComponent("Bonjour Dar Al Asala, je souhaite obtenir plus d'informations sur vos articles...");
  
  return (
    <a 
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-[200] group"
    >
      {/* Tooltip */}
      <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-charcoal text-ivory text-[9px] uppercase tracking-widest font-bold px-4 py-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0 whitespace-nowrap pointer-events-none">
        Discutons sur WhatsApp
      </span>
      
      {/* Button */}
      <div className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-500 hover:shadow-[#25D366]/40">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-4.821 7.454c-1.679 0-3.325-.43-4.788-1.24l-.344-.194-3.563.935.952-3.475-.213-.339c-.89-1.417-1.36-3.048-1.36-4.72 0-4.945 4.024-8.97 8.97-8.97 2.39 0 4.637.93 6.331 2.625 1.693 1.694 2.625 3.94 2.625 6.332 0 4.947-4.025 8.974-8.971 8.974m8.115-17.091A10.957 10.957 0 0012.645 1.5c-6.061 0-10.993 4.933-10.993 10.995 0 1.936.505 3.825 1.465 5.513L1.5 22.5l4.63-.1.144-.016a10.925 10.925 0 005.372 1.416c6.06 0 10.993-4.932 10.993-10.995 0-2.936-1.143-5.696-3.218-7.773" />
        </svg>
      </div>
    </a>
  );
};

export default WhatsAppButton;
