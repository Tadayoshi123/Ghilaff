import type { Locale } from "@/lib/i18n/dictionaries";

export type AdminDictionary = {
  title: string;
  dashboard: string;
  products: string;
  orders: string;
  clients: string;
  shipping: string;
  store: string;
  logout: string;
  loginTitle: string;
  loginHint: string;
  email: string;
  password: string;
  signIn: string;
  signingIn: string;
  badCredentials: string;
  ordersToday: string;
  revenueToday: string;
  pending: string;
  lowStock: string;
  recentOrders: string;
  seeAll: string;
  ref: string;
  customer: string;
  total: string;
  status: string;
  noOrders: string;
  newProduct: string;
  edit: string;
  inactive: string;
  variants: string;
  stockTotal: string;
  fromPrice: string;
  noProducts: string;
  newProductTitle: string;
  editProduct: string;
  nameFr: string;
  nameAr: string;
  nameEn: string;
  slug: string;
  slugHelp: string;
  descFr: string;
  descAr: string;
  descEn: string;
  images: string;
  category: string;
  none: string;
  activeProduct: string;
  addVariant: string;
  variantsHelp: string;
  sku: string;
  price: string;
  stock: string;
  attributes: string;
  active: string;
  remove: string;
  save: string;
  saving: string;
  delete: string;
  networkError: string;
  error: string;
  all: string;
  wilaya: string;
  tracking: string;
  notes: string;
  shippingFee: string;
  totalCod: string;
  homeDelivery: string;
  stopdesk: string;
  actions: string;
  confirm: string;
  shipAmana: string;
  markDelivered: string;
  cancel: string;
  statusUpdated: string;
  shipFail: string;
  shippedTracking: string;
  shippedOk: string;
  downloadLabel: string;
  carrierTracking: string;
  clientsTitle: string;
  clientsHint: string;
  ordersCount: string;
  lastOrder: string;
  noClients: string;
  shippingTitle: string;
  shippingHint: string;
  filterWilaya: string;
  saved: string;
  loadingRates: string;
  homeCol: string;
  deskCol: string;
};

export const adminDictionaries: Record<Locale, AdminDictionary> = {
  fr: {
    title: "Admin",
    dashboard: "Dashboard",
    products: "Produits",
    orders: "Commandes",
    clients: "Clients",
    shipping: "Tarifs livraison",
    store: "← Boutique",
    logout: "Déconnexion",
    loginTitle: "Connexion admin",
    loginHint: "Démo : admin@boutique.dz / admin123",
    email: "Email",
    password: "Mot de passe",
    signIn: "Se connecter",
    signingIn: "Connexion…",
    badCredentials: "Identifiants incorrects",
    ordersToday: "Commandes aujourd'hui",
    revenueToday: "CA COD du jour",
    pending: "En attente",
    lowStock: "Stocks bas (≤5)",
    recentOrders: "Dernières commandes",
    seeAll: "Voir tout",
    ref: "Réf.",
    customer: "Client",
    total: "Total",
    status: "Statut",
    noOrders: "Aucune commande",
    newProduct: "Nouveau produit",
    edit: "Modifier",
    inactive: "Inactif",
    variants: "variante(s)",
    stockTotal: "Stock total",
    fromPrice: "à partir de",
    noProducts: "Aucun produit",
    newProductTitle: "Nouveau produit",
    editProduct: "Modifier — {name}",
    nameFr: "Nom (FR)",
    nameAr: "Nom (AR)",
    nameEn: "Name (EN)",
    slug: "Slug (URL du produit)",
    slugHelp:
      "Adresse web : /produit/ton-slug — lettres, chiffres et tirets uniquement.",
    descFr: "Description (FR)",
    descAr: "Description (AR)",
    descEn: "Description (EN)",
    images: "Images (URLs, une par ligne)",
    category: "Catégorie",
    none: "Aucune",
    activeProduct: "Produit actif",
    addVariant: "+ Variante",
    variantsHelp:
      "Une variante = une combinaison vendable (ex. Noir + M). Chaque ligne a son propre SKU, prix et stock. Attributs en JSON, ex. {\"color\":\"Noir\",\"size\":\"M\"}. Produit sans options : une seule variante avec {}.",
    sku: "SKU",
    price: "Prix DZD",
    stock: "Stock",
    attributes: "Attributs JSON",
    active: "Active",
    remove: "Retirer",
    save: "Enregistrer",
    saving: "Enregistrement…",
    delete: "Supprimer",
    networkError: "Erreur réseau",
    error: "Erreur",
    all: "Toutes",
    wilaya: "Wilaya",
    tracking: "Tracking",
    notes: "Notes",
    shippingFee: "Livraison",
    totalCod: "Total COD",
    homeDelivery: "Domicile",
    stopdesk: "Stop-desk",
    actions: "Actions",
    confirm: "Confirmer",
    shipAmana: "Expédier via Amana",
    markDelivered: "Marquer livrée",
    cancel: "Annuler",
    statusUpdated: "Statut mis à jour",
    shipFail: "Échec Amana",
    shippedTracking: "Expédié — tracking {tracking}",
    shippedOk: "Expédition enregistrée",
    downloadLabel: "Télécharger le bordereau",
    carrierTracking: "Tracking Amana",
    clientsTitle: "Clients",
    clientsHint:
      "Agrégés depuis les commandes (pas de compte client en V1)",
    ordersCount: "{count} commande(s)",
    lastOrder: "Dernière",
    noClients: "Aucun client",
    shippingTitle: "Tarifs livraison",
    shippingHint: "Prix par wilaya (domicile / stop-desk) — 69 wilayas",
    filterWilaya: "Filtrer une wilaya…",
    saved: "Tarif enregistré",
    loadingRates: "Chargement des tarifs…",
    homeCol: "Domicile (DZD)",
    deskCol: "Stop-desk (DZD)",
  },
  ar: {
    title: "الإدارة",
    dashboard: "لوحة التحكم",
    products: "المنتوجات",
    orders: "الطلبات",
    clients: "الزبائن",
    shipping: "أسعار التوصيل",
    store: "← المحل",
    logout: "خروج",
    loginTitle: "دخول الإدارة",
    loginHint: "تجريبي: admin@boutique.dz / admin123",
    email: "الإيميل",
    password: "كلمة السر",
    signIn: "دخول",
    signingIn: "جاري الدخول…",
    badCredentials: "معلومات الدخول غلط",
    ordersToday: "طلبات اليوم",
    revenueToday: "مداخيل COD اليوم",
    pending: "في الانتظار",
    lowStock: "مخزون ضعيف (≤5)",
    recentOrders: "آخر الطلبات",
    seeAll: "شوف الكل",
    ref: "الرقم",
    customer: "الزبون",
    total: "المجموع",
    status: "الحالة",
    noOrders: "ماكانش طلبات",
    newProduct: "منتوج جديد",
    edit: "عدّل",
    inactive: "موقوف",
    variants: "نسخة/نسخ",
    stockTotal: "المخزون الكلي",
    fromPrice: "ابتداءً من",
    noProducts: "ماكانش منتوجات",
    newProductTitle: "منتوج جديد",
    editProduct: "تعديل — {name}",
    nameFr: "الاسم (FR)",
    nameAr: "الاسم (AR)",
    nameEn: "الاسم (EN)",
    slug: "الرابط (slug)",
    slugHelp: "عنوان الصفحة: /produit/ton-slug — حروف وأرقام وشرطات فقط.",
    descFr: "الوصف (FR)",
    descAr: "الوصف (AR)",
    descEn: "الوصف (EN)",
    images: "صور (روابط، سطر لكل صورة)",
    category: "الفئة",
    none: "بلا",
    activeProduct: "منتوج نشط",
    addVariant: "+ نسخة",
    variantsHelp:
      "كل نسخة = تركيبة للبيع (مثال أسود + M). كل سطر عندو SKU وسعر ومخزون. الخصائص JSON مثال {\"color\":\"Noir\",\"size\":\"M\"}. بلا خيارات: نسخة وحدة مع {}.",
    sku: "SKU",
    price: "السعر دج",
    stock: "المخزون",
    attributes: "خصائص JSON",
    active: "نشطة",
    remove: "حيّد",
    save: "سجّل",
    saving: "جاري التسجيل…",
    delete: "امسح",
    networkError: "مشكل شبكة",
    error: "خطأ",
    all: "الكل",
    wilaya: "الولاية",
    tracking: "التتبع",
    notes: "ملاحظات",
    shippingFee: "التوصيل",
    totalCod: "المجموع COD",
    homeDelivery: "للدار",
    stopdesk: "ستوب ديسك",
    actions: "إجراءات",
    confirm: "أكّد",
    shipAmana: "اشحن عبر أمانة",
    markDelivered: "علّم كمتوصل",
    cancel: "ألغِ",
    statusUpdated: "الحالة تبدّلت",
    shipFail: "فشل أمانة",
    shippedTracking: "تشحن — تتبع {tracking}",
    shippedOk: "الشحن تسجّل",
    downloadLabel: "حمّل البوردورو",
    carrierTracking: "تتبع أمانة",
    clientsTitle: "الزبائن",
    clientsHint: "من الطلبات (ماكانش حساب زبون في V1)",
    ordersCount: "{count} طلب",
    lastOrder: "آخر طلب",
    noClients: "ماكانش زبائن",
    shippingTitle: "أسعار التوصيل",
    shippingHint: "السعر حسب الولاية (دار / ستوب ديسك) — 69 ولاية",
    filterWilaya: "صفّي ولاية…",
    saved: "السعر تسجّل",
    loadingRates: "جاري تحميل الأسعار…",
    homeCol: "للدار (دج)",
    deskCol: "ستوب ديسك (دج)",
  },
  en: {
    title: "Admin",
    dashboard: "Dashboard",
    products: "Products",
    orders: "Orders",
    clients: "Customers",
    shipping: "Shipping rates",
    store: "← Store",
    logout: "Sign out",
    loginTitle: "Admin sign in",
    loginHint: "Demo: admin@boutique.dz / admin123",
    email: "Email",
    password: "Password",
    signIn: "Sign in",
    signingIn: "Signing in…",
    badCredentials: "Invalid credentials",
    ordersToday: "Orders today",
    revenueToday: "COD revenue today",
    pending: "Pending",
    lowStock: "Low stock (≤5)",
    recentOrders: "Recent orders",
    seeAll: "See all",
    ref: "Ref.",
    customer: "Customer",
    total: "Total",
    status: "Status",
    noOrders: "No orders",
    newProduct: "New product",
    edit: "Edit",
    inactive: "Inactive",
    variants: "variant(s)",
    stockTotal: "Total stock",
    fromPrice: "from",
    noProducts: "No products",
    newProductTitle: "New product",
    editProduct: "Edit — {name}",
    nameFr: "Name (FR)",
    nameAr: "Name (AR)",
    nameEn: "Name (EN)",
    slug: "Slug (product URL)",
    slugHelp:
      "Web path: /produit/your-slug — letters, numbers and hyphens only.",
    descFr: "Description (FR)",
    descAr: "Description (AR)",
    descEn: "Description (EN)",
    images: "Images (URLs, one per line)",
    category: "Category",
    none: "None",
    activeProduct: "Product active",
    addVariant: "+ Variant",
    variantsHelp:
      "One variant = one sellable combo (e.g. Black + M). Each row has its own SKU, price and stock. Attributes as JSON, e.g. {\"color\":\"Noir\",\"size\":\"M\"}. No options: a single variant with {}.",
    sku: "SKU",
    price: "Price DZD",
    stock: "Stock",
    attributes: "JSON attributes",
    active: "Active",
    remove: "Remove",
    save: "Save",
    saving: "Saving…",
    delete: "Delete",
    networkError: "Network error",
    error: "Error",
    all: "All",
    wilaya: "Wilaya",
    tracking: "Tracking",
    notes: "Notes",
    shippingFee: "Shipping",
    totalCod: "COD total",
    homeDelivery: "Home",
    stopdesk: "Stop-desk",
    actions: "Actions",
    confirm: "Confirm",
    shipAmana: "Ship via Amana",
    markDelivered: "Mark delivered",
    cancel: "Cancel",
    statusUpdated: "Status updated",
    shipFail: "Amana failed",
    shippedTracking: "Shipped — tracking {tracking}",
    shippedOk: "Shipment saved",
    downloadLabel: "Download label",
    carrierTracking: "Amana tracking",
    clientsTitle: "Customers",
    clientsHint: "Aggregated from orders (no customer accounts in V1)",
    ordersCount: "{count} order(s)",
    lastOrder: "Last",
    noClients: "No customers",
    shippingTitle: "Shipping rates",
    shippingHint: "Price per wilaya (home / stop-desk) — 69 wilayas",
    filterWilaya: "Filter a wilaya…",
    saved: "Rate saved",
    loadingRates: "Loading rates…",
    homeCol: "Home (DZD)",
    deskCol: "Stop-desk (DZD)",
  },
};
