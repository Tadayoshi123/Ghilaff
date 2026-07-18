import type { AdminDictionary } from "@/lib/i18n/admin-dictionaries";
import { adminDictionaries } from "@/lib/i18n/admin-dictionaries";

export type Locale = "fr" | "ar" | "en";

export const LOCALES: { code: Locale; label: string; short: string }[] = [
  { code: "fr", label: "Français", short: "FR" },
  { code: "ar", label: "دارجة", short: "ع" },
  { code: "en", label: "English", short: "EN" },
];

export const DEFAULT_LOCALE: Locale = "fr";

export type Dictionary = {
  brand: string;
  brandLatin: string;
  nav: {
    catalog: string;
    track: string;
    cart: string;
  };
  footer: {
    delivery: string;
    trackOrder: string;
    admin: string;
  };
  home: {
    eyebrow: string;
    tagline: string;
    seeCatalog: string;
    trackOrder: string;
    featureNationwide: string;
    featureNationwideText: string;
    featureCod: string;
    featureCodText: string;
    featureShipping: string;
    featureShippingText: string;
    newArrivals: string;
    newArrivalsSub: string;
    seeAll: string;
    noProducts: string;
  };
  catalog: {
    title: string;
    productsCount: string;
    search: string;
    allCategories: string;
    filter: string;
    reset: string;
    empty: string;
  };
  product: {
    from: string;
    inStock: string;
    outOfStock: string;
    qty: string;
    addToCart: string;
    added: string;
    unavailable: string;
    standard: string;
  };
  cart: {
    title: string;
    empty: string;
    emptyHint: string;
    seeCatalog: string;
    subtotal: string;
    checkout: string;
    remove: string;
  };
  checkout: {
    title: string;
    subtitle: string;
    empty: string;
    emptyHint: string;
    fullName: string;
    phone: string;
    wilaya: string;
    commune: string;
    choose: string;
    deliveryType: string;
    home: string;
    stopdesk: string;
    address: string;
    notes: string;
    confirm: string;
    sending: string;
    summary: string;
    subtotal: string;
    shipping: string;
    totalCod: string;
    errName: string;
    errPhone: string;
    errLocation: string;
    errAddress: string;
    errNetwork: string;
  };
  track: {
    title: string;
    subtitle: string;
    reference: string;
    phone: string;
    submit: string;
    searching: string;
    loading: string;
  };
  order: {
    recorded: string;
    thanks: string;
    received: string;
    status: string;
    totalCod: string;
    shipping: string;
    track: string;
    continue: string;
  };
  status: Record<string, string>;
  common: {
    fromPrice: string;
  };
  admin: AdminDictionary;
};

export const dictionaries: Record<Locale, Dictionary> = {
  fr: {
    brand: "غلاف",
    brandLatin: "Ghilaff",
    nav: {
      catalog: "Catalogue",
      track: "Suivi",
      cart: "Panier",
    },
    footer: {
      delivery: "Livraison dans les 69 wilayas",
      trackOrder: "Suivre ma commande",
      admin: "Admin",
    },
    home: {
      eyebrow: "Livraison nationale · 69 wilayas",
      tagline:
        "Commandez en ligne, payez à la livraison. Simple, rapide, partout en Algérie.",
      seeCatalog: "Voir le catalogue",
      trackOrder: "Suivre ma commande",
      featureNationwide: "Toute l'Algérie",
      featureNationwideText:
        "Wilayas et communes couvertes, domicile ou stop-desk.",
      featureCod: "Paiement à la livraison",
      featureCodText:
        "COD : vous payez uniquement à réception du colis.",
      featureShipping: "Expédition Amana",
      featureShippingText: "Suivi de colis et livraison professionnelle.",
      newArrivals: "Nouveautés",
      newArrivalsSub: "Sélection récente de la boutique",
      seeAll: "Tout voir →",
      noProducts: "Aucun produit pour le moment.",
    },
    catalog: {
      title: "Catalogue",
      productsCount: "{count} produit(s)",
      search: "Rechercher…",
      allCategories: "Toutes les catégories",
      filter: "Filtrer",
      reset: "Réinitialiser",
      empty: "Aucun produit trouvé.",
    },
    product: {
      from: "À partir de",
      inStock: "{count} en stock",
      outOfStock: "Rupture de stock",
      qty: "Qté",
      addToCart: "Ajouter au panier",
      added: "Ajouté ✓",
      unavailable: "Produit indisponible.",
      standard: "Standard",
    },
    cart: {
      title: "Panier",
      empty: "Votre panier est vide",
      emptyHint: "Parcourez le catalogue pour ajouter des articles.",
      seeCatalog: "Voir le catalogue",
      subtotal: "Sous-total",
      checkout: "Commander (COD)",
      remove: "Retirer",
    },
    checkout: {
      title: "Commande — Paiement à la livraison",
      subtitle:
        "Remplissez vos coordonnées. Vous payez à la réception du colis.",
      empty: "Panier vide",
      emptyHint: "Ajoutez des produits avant de commander.",
      fullName: "Nom complet",
      phone: "Téléphone (05/06/07)",
      wilaya: "Wilaya",
      commune: "Commune",
      choose: "Choisir…",
      deliveryType: "Type de livraison",
      home: "À domicile",
      stopdesk: "Stop-desk",
      address: "Adresse",
      notes: "Notes (optionnel)",
      confirm: "Confirmer — {total} COD",
      sending: "Envoi…",
      summary: "Récapitulatif",
      subtotal: "Sous-total",
      shipping: "Livraison",
      totalCod: "Total COD",
      errName: "Indiquez votre nom complet.",
      errPhone: "Téléphone invalide (ex. 0550123456).",
      errLocation: "Sélectionnez wilaya et commune.",
      errAddress: "Indiquez une adresse de livraison.",
      errNetwork: "Erreur réseau. Réessayez.",
    },
    track: {
      title: "Suivi de commande",
      subtitle:
        "Entrez votre référence et le téléphone utilisé à la commande.",
      reference: "Référence",
      phone: "Téléphone",
      submit: "Suivre",
      searching: "Recherche…",
      loading: "Chargement…",
    },
    order: {
      recorded: "Commande enregistrée",
      thanks: "Merci {name} !",
      received:
        "Votre commande a bien été reçue. Paiement à la livraison (COD).",
      status: "Statut",
      totalCod: "Total COD",
      shipping: "Livraison ({wilaya})",
      track: "Suivre ma commande",
      continue: "Continuer vos achats",
    },
    status: {
      pending: "En attente",
      confirmed: "Confirmée",
      shipped: "Expédiée",
      delivered: "Livrée",
      cancelled: "Annulée",
      returned: "Retournée",
    },
    common: {
      fromPrice: "À partir de {price}",
    },
    admin: adminDictionaries.fr,
  },
  ar: {
    brand: "غلاف",
    brandLatin: "Ghilaff",
    nav: {
      catalog: "المنتوجات",
      track: "تتبّع",
      cart: "السلّة",
    },
    footer: {
      delivery: "التوصيل في 69 ولاية",
      trackOrder: "تتبّع طلبيتي",
      admin: "الإدارة",
    },
    home: {
      eyebrow: "توصيل وطني · 69 ولاية",
      tagline:
        "اطلب أونلاين وخلّص عند الاستلام. ساهل، سريع، في كامل الجزائر.",
      seeCatalog: "شوف الكتالوج",
      trackOrder: "تتبّع طلبيتي",
      featureNationwide: "كامل الجزائر",
      featureNationwideText: "الولايات والبلديات، للدار ولا الستوب ديسك.",
      featureCod: "الدفع عند الاستلام",
      featureCodText: "COD: تخلّص غير كي يوصلك الطرد.",
      featureShipping: "شحن أمانة",
      featureShippingText: "تتبّع الطرد وتوصيل محترف.",
      newArrivals: "جديدنا",
      newArrivalsSub: "آخر المنتوجات في المحل",
      seeAll: "شوف الكل ←",
      noProducts: "ماكانش منتوجات حالياً.",
    },
    catalog: {
      title: "الكتالوج",
      productsCount: "{count} منتوج",
      search: "بحث…",
      allCategories: "كل الفئات",
      filter: "صفّي",
      reset: "رجّع",
      empty: "ما لقيناش منتوجات.",
    },
    product: {
      from: "ابتداءً من",
      inStock: "{count} متوفّر",
      outOfStock: "خلصت الكمية",
      qty: "الكمية",
      addToCart: "زيد للسلّة",
      added: "تزاد ✓",
      unavailable: "المنتوج ماشي متوفّر.",
      standard: "عادي",
    },
    cart: {
      title: "السلّة",
      empty: "السلّة فارغة",
      emptyHint: "شوف الكتالوج وزيد منتوجات.",
      seeCatalog: "شوف الكتالوج",
      subtotal: "المجموع الجزئي",
      checkout: "اطلب (COD)",
      remove: "حيّد",
    },
    checkout: {
      title: "الطلب — الدفع عند الاستلام",
      subtitle: "عمّر معلوماتك. تخلّص كي يوصلك الطرد.",
      empty: "السلّة فارغة",
      emptyHint: "زيد منتوجات قبل ما تطلب.",
      fullName: "الاسم الكامل",
      phone: "التليفون (05/06/07)",
      wilaya: "الولاية",
      commune: "البلدية",
      choose: "اختار…",
      deliveryType: "نوع التوصيل",
      home: "للدار",
      stopdesk: "ستوب ديسك",
      address: "العنوان",
      notes: "ملاحظات (اختياري)",
      confirm: "أكّد — {total} COD",
      sending: "جاري الإرسال…",
      summary: "الملخّص",
      subtotal: "المجموع الجزئي",
      shipping: "التوصيل",
      totalCod: "المجموع COD",
      errName: "كتب اسمك الكامل.",
      errPhone: "رقم التليفون غلط (مثال 0550123456).",
      errLocation: "اختار الولاية والبلدية.",
      errAddress: "كتب عنوان التوصيل.",
      errNetwork: "مشكل في الشبكة. عاود جرّب.",
    },
    track: {
      title: "تتبّع الطلب",
      subtitle: "دخل رقم الطلب والتليفون لي استعملتو.",
      reference: "رقم الطلب",
      phone: "التليفون",
      submit: "تتبّع",
      searching: "جاري البحث…",
      loading: "جاري التحميل…",
    },
    order: {
      recorded: "الطلب تسجّل",
      thanks: "شكراً {name}!",
      received: "طلبيتك وصلتنا. الدفع عند الاستلام (COD).",
      status: "الحالة",
      totalCod: "المجموع COD",
      shipping: "التوصيل ({wilaya})",
      track: "تتبّع طلبيتي",
      continue: "كمّل التسوق",
    },
    status: {
      pending: "في الانتظار",
      confirmed: "مؤكّد",
      shipped: "تشحن",
      delivered: "توصّل",
      cancelled: "ملغى",
      returned: "راجع",
    },
    common: {
      fromPrice: "ابتداءً من {price}",
    },
    admin: adminDictionaries.ar,
  },
  en: {
    brand: "غلاف",
    brandLatin: "Ghilaff",
    nav: {
      catalog: "Catalog",
      track: "Tracking",
      cart: "Cart",
    },
    footer: {
      delivery: "Delivery across all 69 wilayas",
      trackOrder: "Track my order",
      admin: "Admin",
    },
    home: {
      eyebrow: "Nationwide delivery · 69 wilayas",
      tagline:
        "Shop online, pay on delivery. Simple, fast, anywhere in Algeria.",
      seeCatalog: "Browse catalog",
      trackOrder: "Track my order",
      featureNationwide: "All of Algeria",
      featureNationwideText: "Wilayas & communes covered — home or stop-desk.",
      featureCod: "Cash on delivery",
      featureCodText: "COD: pay only when you receive your parcel.",
      featureShipping: "Amana shipping",
      featureShippingText: "Parcel tracking and professional delivery.",
      newArrivals: "New arrivals",
      newArrivalsSub: "Latest picks from the shop",
      seeAll: "See all →",
      noProducts: "No products yet.",
    },
    catalog: {
      title: "Catalog",
      productsCount: "{count} product(s)",
      search: "Search…",
      allCategories: "All categories",
      filter: "Filter",
      reset: "Reset",
      empty: "No products found.",
    },
    product: {
      from: "From",
      inStock: "{count} in stock",
      outOfStock: "Out of stock",
      qty: "Qty",
      addToCart: "Add to cart",
      added: "Added ✓",
      unavailable: "Product unavailable.",
      standard: "Standard",
    },
    cart: {
      title: "Cart",
      empty: "Your cart is empty",
      emptyHint: "Browse the catalog to add items.",
      seeCatalog: "Browse catalog",
      subtotal: "Subtotal",
      checkout: "Checkout (COD)",
      remove: "Remove",
    },
    checkout: {
      title: "Checkout — Cash on delivery",
      subtitle: "Enter your details. You pay when the parcel arrives.",
      empty: "Cart empty",
      emptyHint: "Add products before checking out.",
      fullName: "Full name",
      phone: "Phone (05/06/07)",
      wilaya: "Wilaya",
      commune: "Commune",
      choose: "Choose…",
      deliveryType: "Delivery type",
      home: "Home delivery",
      stopdesk: "Stop-desk",
      address: "Address",
      notes: "Notes (optional)",
      confirm: "Confirm — {total} COD",
      sending: "Sending…",
      summary: "Summary",
      subtotal: "Subtotal",
      shipping: "Shipping",
      totalCod: "COD total",
      errName: "Please enter your full name.",
      errPhone: "Invalid phone (e.g. 0550123456).",
      errLocation: "Select wilaya and commune.",
      errAddress: "Enter a delivery address.",
      errNetwork: "Network error. Try again.",
    },
    track: {
      title: "Order tracking",
      subtitle: "Enter your order reference and phone number.",
      reference: "Reference",
      phone: "Phone",
      submit: "Track",
      searching: "Searching…",
      loading: "Loading…",
    },
    order: {
      recorded: "Order placed",
      thanks: "Thank you {name}!",
      received: "Your order was received. Cash on delivery (COD).",
      status: "Status",
      totalCod: "COD total",
      shipping: "Shipping ({wilaya})",
      track: "Track my order",
      continue: "Continue shopping",
    },
    status: {
      pending: "Pending",
      confirmed: "Confirmed",
      shipped: "Shipped",
      delivered: "Delivered",
      cancelled: "Cancelled",
      returned: "Returned",
    },
    common: {
      fromPrice: "From {price}",
    },
    admin: adminDictionaries.en,
  },
};

export function interpolate(
  template: string,
  vars: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    String(vars[key] ?? "")
  );
}
