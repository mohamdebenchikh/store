import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'fr' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  dir: 'ltr' | 'rtl';
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem('dar-al-asala-lang') as Language) || 'fr';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('dar-al-asala-lang', lang);
  };

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
  }, [dir, language]);

  const t = (key: string) => {
    const keys = key.split('.');
    let current: any = translations[language];
    for (const k of keys) {
      if (current[k] === undefined) return key;
      current = current[k];
    }
    return current;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, dir, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};

const translations: Record<Language, any> = {
  fr: {
    nav: {
      collection: 'Collection',
      jalaba: 'Jalaba',
      jabador: 'Jabador',
      sarwal: 'Sarwal',
      balgha: 'Balgha',
      about: 'À Propos',
      shop: 'Boutique'
    },
    hero: {
      title1: "L'Habit",
      title2: "Marocain",
      title3: "Réinventé",
      subtitle: "Jalaba · Jabador · Sarwal · Balgha — Craft since 1987",
      cta: "Découvrir la Collection",
      newArrivals: "Nouveau Arrivage"
    },
    cart: {
      title: "Mon Panier",
      empty: "Votre panier est vide",
      subtotal: "Sous-total",
      total: "Total",
      shipping: "Livraison",
      free: "GRATUITE",
      checkout: "Passer la commande",
      viewCart: "Voir le Panier"
    },
    about: {
      label: "Notre Histoire",
      title: "Gardiens du Savoir-Faire Marocain depuis 1987",
      cta: "Découvrir Notre Atelier"
    },
    footer: {
      tagline: "« L'élégance marocaine redéfinie. Nous nous engageons à préserver l'artisanat traditionnel. »",
      categories: "Catégories",
      navigation: "Navigation",
      contact: "Contact",
      shipping_badge: "Livraison dans tout le Maroc"
    }
  },
  ar: {
    nav: {
      collection: 'المجموعة',
      jalaba: 'جلابة',
      jabador: 'جبادور',
      sarwal: 'سروال',
      balgha: 'بلغة',
      about: 'حول المتجر',
      shop: 'المتجر'
    },
    hero: {
      title1: "اللباس",
      title2: "المغربي",
      title3: "في حلة جديدة",
      subtitle: "جلابة · جبادور · سروال · بلغة — منذ ١٩٨٧",
      cta: "اكتشف المجموعة",
      newArrivals: "وصل حديثاً"
    },
    cart: {
      title: "حقيبتي",
      empty: "حقيبتك فارغة",
      subtotal: "المجموع الفرعي",
      total: "المجموع الكلي",
      shipping: "الشحن",
      free: "مجاني",
      checkout: "إتمام الطلب",
      viewCart: "عرض السلة"
    },
    about: {
      label: "قصتنا",
      title: "حراس الحرفية المغربية العريقة منذ عام ١٩٨٧",
      cta: "اكتشف ورشتنا"
    },
    footer: {
      tagline: "« الأناقة المغربية تتجسد في كل قطعة. ملتزمون بالحفاظ على التراث التقليدي. »",
      categories: "الأقسام",
      navigation: "تصفح",
      contact: "اتصل بنا",
      shipping_badge: "التوصيل لجميع أنحاء المغرب"
    }
  }
};
