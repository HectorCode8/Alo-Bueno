/* ==========================================================================
   Alo Bueno — Lógica Interactiva "Sol y Brasa"
   Sincronizado con el perfil oficial de Facebook de Alo Bueno
   ========================================================================== */

(() => {
  'use strict';

  const WHATSAPP_NUMBER = '523314610692';
  const MAX_QTY_PER_ITEM = 25;
  const MAX_ORDER_LINES = 30;

  // Helpers DOM seguros (evitan innerHTML para prevenir XSS)
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function setLabelWithSpan(target, primaryText, spanClass, spanText) {
    const span = createEl('span', spanClass, spanText);
    target.replaceChildren(document.createTextNode(`${primaryText} `), span);
  }

  const SHIFT_COPY = {
    morning: {
      themeColor: '#FAF5EC',
      badgeIcon: '☀',
      badgeText: 'Desayunos Tradicionales · 9:00 AM – 2:00 PM',
      titleParts: ['Donde todo sabe ', 'mejor', ' cada mañana.'],
      subtitle:
        'Desayuna en el Centro de Teocuitatlán con chilaquiles, sopes y tacos torteados, hot cakes, waffles, sándwiches, jugos naturales al momento y cafecito recién hecho.',
      menuCta: 'Ver Menú de Mañana',
      floatingKicker: 'Desayunos · 9:00 AM – 2:00 PM',
      floatingTitle: 'Chilaquiles, Sopes, Waffles & Jugos Naturales',
      floatingNote: 'Preparados al momento · Local y servicio a domicilio',
      footerToggle: 'Cambiar a Modo Noche 🔥',
      defaultCategory: 'desayunos',
    },
    night: {
      themeColor: '#120F0D',
      badgeIcon: '🔥',
      badgeText: '¡Noche de Antojos! · 7:00 PM – 11:00 PM',
      titleParts: ['Alitas, boneless, burgers y Hotdogs ', 'al momento', '.'],
      subtitle:
        'Cuando cae la tarde disfruta nuestras alitas en 5 salsas de la casa, boneless crujientes, hamburguesas de res o boneless y hot dogs preparados al momento. Con WiFi gratis y juego de cartas en mesa.',
      menuCta: 'Ver Menú de Noche',
      floatingKicker: '¡Noche de Antojos! · 7:00 PM – 11:00 PM',
      floatingTitle: 'Alitas en 5 Salsas, Boneless & Hamburguesas',
      floatingNote: 'Machas · Mango Habanero · BBQ · Búfalo · Tamarindo Habanero',
      footerToggle: 'Cambiar a Modo Mañana ☀',
      defaultCategory: 'alitas',
    },
  };

  const MENU_DATA = {
    desayunos: [],
    alitas: [],
    noche: [],
    bebidasManana: [
      {
        id: 'aguas-frescas-manana',
        name: 'Aguas Frescas',
        badge: 'Naturales',
        tag: 'Desde $30',
        desc: 'Preparadas en casa, bien frías. Elige tamaño y sabor:',
        sizes: [
          { label: 'Chica', price: 30 },
          { label: 'Mediana', price: 40 },
          { label: 'Grande', price: 50 },
        ],
        flavors: ['Horchata', 'Kahlúa', 'Frutas', 'Lima', 'Limón', 'Granada', 'Naranja'],
        shift: '☀ 9:00 AM – 2:00 PM',
      },
      {
        id: 'jugos-naturales',
        name: 'Jugos Naturales al Momento',
        badge: 'Frescos',
        tag: 'Al Momento',
        desc: 'Recién exprimidos cada mañana. Elige tu favorito:',
        flavors: ['Verde', 'Naranja', 'Zanahoria'],
        shift: '☀ 9:00 AM – 2:00 PM',
      },
      {
        id: 'cafecito',
        name: 'Café de Olla',
        badge: 'La Parroquia de Veracruz',
        tag: 'Recién Hecho',
        desc: 'Auténtico café de olla de La Parroquia de Veracruz, aromático y recién preparado cada mañana.',
        shift: '☀ 9:00 AM – 2:00 PM',
      },
      {
        id: 'refrescos-lata-manana',
        name: 'Refrescos de Lata',
        badge: 'Bien Fríos',
        price: 35,
        desc: 'Lata bien fría. Elige tu refresco:',
        flavors: ['Coca-Cola', 'Pepsi', 'Mirinda', 'Manzanita', '7Up'],
        shift: '☀ 9:00 AM – 2:00 PM',
      },
      {
        id: 'malteadas-manana',
        name: 'Malteadas',
        badge: 'Cremosas',
        tag: 'Bien Frías',
        desc: 'Cremosas malteadas recién preparadas.',
        shift: '☀ 9:00 AM – 2:00 PM',
      },
    ],
    bebidasNoche: [
      {
        id: 'aguas-frescas-noche',
        name: 'Aguas Frescas',
        badge: 'Naturales',
        tag: 'Desde $30',
        desc: 'Bien frías y preparadas en casa. Elige tamaño y sabor:',
        sizes: [
          { label: 'Chica', price: 30 },
          { label: 'Mediana', price: 40 },
          { label: 'Grande', price: 50 },
        ],
        flavors: ['Horchata', 'Kahlúa', 'Frutas', 'Lima', 'Limón', 'Granada', 'Naranja'],
        shift: '🔥 7:00 PM – 11:00 PM',
      },
      {
        id: 'refrescos-lata-noche',
        name: 'Refrescos de Lata',
        badge: 'Bien Fríos',
        price: 35,
        desc: 'Lata bien fría. Elige tu refresco:',
        flavors: ['Coca-Cola', 'Pepsi', 'Mirinda', 'Manzanita', '7Up'],
        shift: '🔥 7:00 PM – 11:00 PM',
      },
      {
        id: 'malteadas-noche',
        name: 'Malteadas',
        badge: 'Cremosas',
        tag: 'Bien Frías',
        desc: 'Cremosas malteadas para acompañar tus burgers, boneless o hot dogs.',
        shift: '🔥 7:00 PM – 11:00 PM',
      },
      {
        id: 'cerveza-fria',
        name: 'Cerveza Fría',
        badge: 'Para la Noche',
        tag: 'Bien Fría',
        desc: 'Cerveza bien fría para acompañar tus alitas, burgers y partida de cartas.',
        shift: '🔥 7:00 PM – 11:00 PM',
      },
    ],
  };

  // Estado de la aplicación
  let currentTheme = 'morning';
  let activeCategory = 'desayunos';
  const orderItems = new Map();

  // Precio base por orden de 10 piezas (conversión proporcional redondeada hacia arriba a 0 o 5)
  const WINGS_BASE_PRICE_10 = {
    Alitas: 150,
    Boneless: 180,
  };

  function calcWingsPrice(type, pieces) {
    const base10 = WINGS_BASE_PRICE_10[type];
    const pcs = Number(pieces);
    if (!base10 || !pcs) return null;
    const raw = (base10 / 10) * pcs;
    return Math.ceil(raw / 5) * 5;
  }

  const EXTRA_DIP_PRICE = 10;

  // Estado del constructor interactivo de Desayunos
  const breakfastState = {
    dish: 'Chilaquiles', // 'Chilaquiles' | 'Enchiladas' | 'Tacos Torteados' | 'Sopes' | 'Hot Cakes' | 'Waffles' | 'Sándwiches'
    sauce: 'Verdes', // 'Verdes' | 'Rojos' | 'Divorciados'
    guisado: 'Cerdo en salsa roja',
    sandwichType: 'Sándwich de Jamón',
    qty: 3,
    protein: 'Sencillos',
    cheese: 'con', // 'con' | 'sin'
    toppings: new Set(['Crema', 'Cebolla', 'Frijoles refritos']),
  };

  let selectedPozoleCut = 'Maciza (pura)';

  // Estado del constructor interactivo de Alitas / Boneless
  const wingsState = {
    type: 'Alitas',
    pieces: '10',
    sauceMode: 'single', // 'single' | 'half'
    sauces: ['Mango Habanero'],
    extraDips: 0,
  };

  // Precios y estado del constructor de Burgers, Hot Dogs y Papas
  const BURGER_PRICE_SOLO = 90;
  const BURGER_PRICE_COMBO = 150;
  const HOTDOG_PRICE_SOLO = 80;
  const HOTDOG_PRICE_COMBO = 140;
  const FRIES_SOLO_PRICE = 60;

  const burgerState = {
    product: 'Hamburguesa', // 'Hamburguesa' | 'Hot Dog' | 'Papas Fritas' | 'Dedos de Queso'
    meat: 'Res', // 'Res' | 'Boneless'
    bonelessSauce: 'Mango Habanero',
    sticksQty: 6,
    fries: 'sin', // 'sin' | 'francesa' | 'gajo'
    cheese: 'con', // 'con' | 'sin'
    veggies: new Set(['Jitomate', 'Cebolla', 'Lechuga']),
    condiments: new Set(['Catsup', 'Mostaza', 'Mayonesa']),
    extraDips: 0,
  };

  // Referencias DOM
  const htmlEl = document.documentElement;
  const metaThemeColor = document.getElementById('meta-theme-color');
  const modeBtns = document.querySelectorAll('[data-set-theme]');
  const heroBadgeIcon = document.getElementById('hero-badge-icon');
  const heroBadgeText = document.getElementById('hero-badge-text');
  const heroTitle = document.getElementById('hero-title');
  const heroSubtitle = document.getElementById('hero-subtitle');
  const heroMenuCta = document.getElementById('hero-menu-cta');
  const floatingKicker = document.getElementById('floating-kicker');
  const floatingTitle = document.getElementById('floating-title');
  const floatingNote = document.getElementById('floating-note');
  const footerModeToggle = document.getElementById('footer-mode-toggle');

  const menuTabs = document.querySelectorAll('.menu-tab');

  const DISH_DESCRIPTIONS = {
    Chilaquiles:
      'Totopos doraditos bañados en salsa casera recién hecha, coronados con crema, queso fresco de la región y frijoles refritos calientitos.',
    Enchiladas:
      'Tortillas suaves bañadas en nuestra salsa de la casa, rellenas al gusto y terminadas con queso fresco y crema. Sazón casero en cada bocado.',
    'Tacos Torteados':
      'Tortilla recién torteada al comal, rellena con guisados bien sazonados de la casa y ese toque fresco de cebolla y cilantro.',
    Sopes:
      'Masa doradita hecha al momento con borde crujiente, guisado casero, queso de la región y salsa recién molida.',
    'Hot Cakes':
      'Esponjositos, calientitos y recién salidos de la plancha, listos para disfrutar con mantequilla derretida, fruta fresca y tu topping favorito.',
    Waffles:
      'Crujientes por fuera y suaves por dentro, dorados al momento y coronados con fruta fresca y el toque dulce que más se te antoje.',
    'Sándwich de Jamón':
      'Pan doradito al punto con jamón, queso derretido e ingredientes frescos. Ligero, rico y recién hecho.',
    'Club Sándwich':
      'Triple piso bien servido y doradito, con verduras frescas, queso y aguacate. Un clásico que nunca falla.',
    'Sándwich de Pollo':
      'Pollo jugoso sazonado en casa en pan calientito con verduras crujientes y cremoso toque de mayonesa y aguacate.',
    Alitas:
      'Doraditas por fuera y jugosas por dentro, bañadas al momento en tu salsa favorita y servidas con aderezo ranch y bastones frescos.',
    Boneless:
      'Trozos crujientes de pechuga dorados al punto y cubiertos con el glaseado que más se te antoje. Irresistibles desde el primer bocado.',
    'Hamburguesa de Res':
      'Carne de res jugosa a la plancha, queso bien derretido, pan suave tostado y verduras frescas hechas al momento.',
    'Hamburguesa de Boneless':
      'Crujientes boneless bañados en tu salsa favorita, queso fundido y pan tostado. Lo mejor de la burger y los boneless juntos.',
    'Hot Dog':
      'Pan suave calientito, salchicha bien dorada, queso fundido y todos tus ingredientes frescos preparados al instante.',
    'Papas Francesa':
      '200 g de papas doraditas, crujientes por fuera y suaves por dentro, recién salidas y listas para acompañar o dipear.',
    'Papas Gajo':
      '200 g de papas gajo sazonadas con especias de la casa, crujientes y llenas de sabor en cada mordida.',
    'Dedos de Queso':
      'Crujientes por fuera y con queso mozzarella bien derretido por dentro, recién hechos y perfectos para compartir o acompañar tu orden.',
  };

  const REVIEWS_BY_SHIFT = {
    morning: [
      {
        quote:
          '“Los chilaquiles y las enchiladas verdes tienen un sazón casero riquísimo, y acompañarlos con el café de olla de La Parroquia de Veracruz es otro nivel.”',
        author: 'Comensal local',
        meta: 'Desayunos · 9:00 AM – 2:00 PM',
      },
      {
        quote:
          '“Los tacos torteados de cerdo en salsa roja y los sopes recién hechos al comal son mis favoritos. También los waffles y hot cakes con fruta siempre llegan calientitos.”',
        author: 'Familia de Teocuitatlán',
        meta: 'Mañanas en Alo Bueno',
      },
      {
        quote:
          '“Los viernes y domingos de pozole son imperdibles, y los jugos naturales hechos al momento se sienten súper frescos. Excelente atención en el Centro.”',
        author: 'Cliente frecuente',
        meta: 'Viernes y Domingo de Pozole',
      },
    ],
    night: [
      {
        quote:
          '“Pedir las alitas mitad mango habanero y mitad machas es lo mejor. Súper crujientes, bien bañadas y el aderezo ranch está buenísimo.”',
        author: 'Visita nocturna',
        meta: 'Alitas y Boneless · 7:00 PM – 11:00 PM',
      },
      {
        quote:
          '“Las hamburguesas con papas gajo y los hot dogs están súper bien servidos, y con un agua fresca de horchata o granada bien fría se arma perfecto el plan.”',
        author: 'Grupo de amigos',
        meta: '¡Noche de Antojos!',
      },
      {
        quote:
          '“Excelente ambiente para cenar sin prisas: comida hecha al momento, WiFi gratis, juegos de cartas en la mesa y si no podemos salir, nos lo mandan a domicilio.”',
        author: 'Cliente frecuente',
        meta: 'Teocuitatlán de Corona',
      },
    ],
  };

  // Referencias del constructor de Desayunos
  const breakfastBuilder = document.getElementById('breakfast-builder');
  const bfDishBtns = document.querySelectorAll('[data-bf-dish]');
  const bfSauceGroup = document.getElementById('bf-sauce-group');
  const bfSauceBtns = document.querySelectorAll('[data-bf-sauce]');
  const bfSauceRedBtn = document.getElementById('bf-sauce-red');
  const bfSauceSplitBtn = document.getElementById('bf-sauce-split');
  const bfGuisadoGroup = document.getElementById('bf-guisado-group');
  const bfGuisadoBtns = document.querySelectorAll('[data-bf-guisado]');
  const bfSandwichGroup = document.getElementById('bf-sandwich-group');
  const bfSandwichBtns = document.querySelectorAll('[data-bf-sandwich]');
  const bfQtyGroup = document.getElementById('bf-qty-group');
  const bfQtyMinusBtn = document.getElementById('bf-qty-minus');
  const bfQtyPlusBtn = document.getElementById('bf-qty-plus');
  const bfQtyCountEl = document.getElementById('bf-qty-count');
  const bfProteinGroup = document.getElementById('bf-protein-group');
  const bfProteinLabel = document.getElementById('bf-protein-label');
  const bfProteinBtns = document.querySelectorAll('[data-bf-protein]');
  const bfToppingsLabel = document.getElementById('bf-toppings-label');
  const bfCheeseOptions = document.getElementById('bf-cheese-options');
  const bfCheeseBtns = document.querySelectorAll('[data-bf-cheese]');
  const bfToppingBtns = document.querySelectorAll('[data-bf-topping]');
  const bfSummaryTitle = document.getElementById('bf-summary-title');
  const bfSummaryDesc = document.getElementById('bf-summary-desc');
  const bfRowSauce = document.getElementById('bf-row-sauce');
  const bfRowSauceLabel = document.getElementById('bf-row-sauce-label');
  const bfValSauce = document.getElementById('bf-val-sauce');
  const bfRowProtein = document.getElementById('bf-row-protein');
  const bfRowProteinLabel = document.getElementById('bf-row-protein-label');
  const bfValProtein = document.getElementById('bf-val-protein');
  const bfRowCheese = document.getElementById('bf-row-cheese');
  const bfValCheese = document.getElementById('bf-val-cheese');
  const bfValToppings = document.getElementById('bf-val-toppings');
  const bfAddBtn = document.getElementById('bf-add-btn');

  const pozoleCutBtns = document.querySelectorAll('[data-pozole-cut]');
  const pozoleAddBtn = document.getElementById('pozole-add-btn');
  const reviewsGrid = document.getElementById('reviews-grid');

  const wingsBuilder = document.getElementById('wings-builder');
  const wingTypeBtns = document.querySelectorAll('[data-wing-type]');
  const wingPiecesBtns = document.querySelectorAll('[data-wing-pieces]');
  const sauceModeBtns = document.querySelectorAll('[data-sauce-mode]');
  const wingSauceBtns = document.querySelectorAll('[data-wing-sauce]');
  const builderHint = document.getElementById('builder-hint');
  const dipMinusBtn = document.getElementById('dip-minus');
  const dipPlusBtn = document.getElementById('dip-plus');
  const dipCountEl = document.getElementById('dip-count');
  const summaryPrice = document.getElementById('summary-price');
  const summaryTitle = document.getElementById('summary-title');
  const wingsSummaryDesc = document.getElementById('wings-summary-desc');
  const summaryFlavorLabel = document.getElementById('summary-flavor-label');
  const summaryFlavor = document.getElementById('summary-flavor');
  const summaryExtraRow = document.getElementById('summary-extra-row');
  const summaryExtraVal = document.getElementById('summary-extra-val');
  const builderAddBtn = document.getElementById('builder-add-btn');

  // Referencias del constructor de Burgers, Hot Dogs y Papas
  const burgersBuilder = document.getElementById('burgers-builder');
  const burgerProductBtns = document.querySelectorAll('[data-burger-product]');
  const burgerSticksQtyGroup = document.getElementById('burger-sticks-qty-group');
  const sticksQtyMinusBtn = document.getElementById('sticks-qty-minus');
  const sticksQtyPlusBtn = document.getElementById('sticks-qty-plus');
  const sticksQtyCountEl = document.getElementById('sticks-qty-count');
  const burgerMeatGroup = document.getElementById('burger-meat-group');
  const burgerMeatBtns = document.querySelectorAll('[data-burger-meat]');
  const burgerBonelessSauces = document.getElementById('burger-boneless-sauces');
  const burgerSauceBtns = document.querySelectorAll('[data-burger-sauce]');
  const burgerFriesLabel = document.getElementById('burger-fries-label');
  const burgerFriesBtns = document.querySelectorAll('[data-burger-fries]');
  const burgerCheeseGroup = document.getElementById('burger-cheese-group');
  const burgerCheeseBtns = document.querySelectorAll('[data-burger-cheese]');
  const burgerVeggieBtns = document.querySelectorAll('[data-burger-veggie]');
  const burgerCondimentsLabel = document.getElementById('burger-condiments-label');
  const burgerCondimentBtns = document.querySelectorAll('[data-burger-condiment]');
  const burgerDipMinusBtn = document.getElementById('burger-dip-minus');
  const burgerDipPlusBtn = document.getElementById('burger-dip-plus');
  const burgerDipCountEl = document.getElementById('burger-dip-count');
  const burgerSummaryPrice = document.getElementById('burger-summary-price');
  const burgerSummaryTitle = document.getElementById('burger-summary-title');
  const burgerSummaryDesc = document.getElementById('burger-summary-desc');
  const burgerRowFries = document.getElementById('burger-row-fries');
  const burgerValFries = document.getElementById('burger-val-fries');
  const burgerRowCheese = document.getElementById('burger-row-cheese');
  const burgerValCheese = document.getElementById('burger-val-cheese');
  const burgerRowVeggies = document.getElementById('burger-row-veggies');
  const burgerValVeggies = document.getElementById('burger-val-veggies');
  const burgerValCondiments = document.getElementById('burger-val-condiments');
  const burgerRowExtra = document.getElementById('burger-row-extra');
  const burgerValExtra = document.getElementById('burger-val-extra');
  const burgerAddBtn = document.getElementById('burger-add-btn');

  const menuGrid = document.getElementById('menu-grid');

  const orderBar = document.getElementById('order-bar');
  const orderCountEl = document.getElementById('order-count');
  const orderSummaryPreview = document.getElementById('order-summary-preview');
  const sendWhatsAppBtn = document.getElementById('send-whatsapp-order');
  const clearOrderBtn = document.getElementById('clear-order-btn');

  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  // ------------------------------------------------------------------------
  // 1. Selección inicial de ambiente según la hora en Jalisco
  // ------------------------------------------------------------------------
  function getInitialTheme() {
    try {
      const hourStr = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Mexico_City',
        hour: 'numeric',
        hour12: false,
      }).format(new Date());
      const hour = parseInt(hourStr, 10) % 24;
      return hour >= 16 || hour < 4 ? 'night' : 'morning';
    } catch {
      const hour = new Date().getHours();
      return hour >= 16 || hour < 4 ? 'night' : 'morning';
    }
  }

  // ------------------------------------------------------------------------
  // 2. Cambio de Ambiente Sol (Mañana) / Brasa (Noche) con coreografía suave
  // ------------------------------------------------------------------------
  const heroSection = document.getElementById('inicio');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let themeAnimTimer = null;
  let copySwapTimer = null;

  function renderReviews(theme) {
    if (!reviewsGrid) return;
    const list = REVIEWS_BY_SHIFT[theme] || REVIEWS_BY_SHIFT.morning;
    const cards = list.map((rev) => {
      const article = createEl('article', 'review-card');
      const stars = createEl('div', 'review-stars', '★★★★★');
      stars.setAttribute('aria-label', '5 de 5 estrellas');
      const quote = createEl('p', 'review-quote', rev.quote);
      const authorBox = createEl('div', 'review-author');
      authorBox.append(createEl('strong', '', rev.author), createEl('span', '', rev.meta));
      article.append(stars, quote, authorBox);
      return article;
    });
    reviewsGrid.replaceChildren(...cards);
  }

  function applyThemeCopy(copy) {
    heroBadgeIcon.textContent = copy.badgeIcon;
    heroBadgeText.textContent = copy.badgeText;
    const [prefix, emphasis, suffix] = copy.titleParts;
    heroTitle.replaceChildren(
      document.createTextNode(prefix),
      createEl('em', '', emphasis),
      document.createTextNode(suffix)
    );
    heroSubtitle.textContent = copy.subtitle;
    heroMenuCta.textContent = copy.menuCta;
    floatingKicker.textContent = copy.floatingKicker;
    floatingTitle.textContent = copy.floatingTitle;
    floatingNote.textContent = copy.floatingNote;
    footerModeToggle.textContent = copy.footerToggle;
    renderReviews(currentTheme);
  }

  function setTheme(theme, { syncMenu = true, animate = true } = {}) {
    if (theme !== 'morning' && theme !== 'night') return;
    const isChange = theme !== currentTheme;
    currentTheme = theme;

    const copy = SHIFT_COPY[theme];
    const shouldAnimate = animate && isChange && !prefersReducedMotion;

    if (shouldAnimate) {
      clearTimeout(themeAnimTimer);
      clearTimeout(copySwapTimer);

      htmlEl.classList.add('theme-animating');
      if (heroSection) heroSection.classList.add('is-copy-swapping');

      requestAnimationFrame(() => {
        htmlEl.setAttribute('data-theme', theme);
        if (metaThemeColor) metaThemeColor.setAttribute('content', copy.themeColor);
      });

      copySwapTimer = setTimeout(() => {
        applyThemeCopy(copy);
        if (heroSection) heroSection.classList.remove('is-copy-swapping');
      }, 210);

      themeAnimTimer = setTimeout(() => {
        htmlEl.classList.remove('theme-animating');
      }, 950);
    } else {
      htmlEl.setAttribute('data-theme', theme);
      if (metaThemeColor) metaThemeColor.setAttribute('content', copy.themeColor);
      applyThemeCopy(copy);
    }

    modeBtns.forEach((btn) => {
      const isActive = btn.dataset.setTheme === theme;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    // Muestra solo las pestañas de menú correspondientes al turno activo
    menuTabs.forEach((tab) => {
      const belongsToShift = !tab.dataset.shift || tab.dataset.shift === theme;
      tab.hidden = !belongsToShift;
    });

    if (syncMenu) {
      setCategory(copy.defaultCategory);
    }
  }

  // ------------------------------------------------------------------------
  // 3. Renderizado de Menú + Constructor Interactivo de Alitas y Boneless
  // ------------------------------------------------------------------------
  function getCurrentWingsPrice() {
    const base = calcWingsPrice(wingsState.type, wingsState.pieces);
    if (base == null) return null;
    return base + wingsState.extraDips * EXTRA_DIP_PRICE;
  }

  function updateWingsBuilderUI() {
    wingTypeBtns.forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.wingType === wingsState.type);
    });

    wingPiecesBtns.forEach((btn) => {
      const pcs = btn.dataset.wingPieces;
      const isSelected = pcs === wingsState.pieces;
      btn.classList.toggle('is-selected', isSelected);

      const pillPrice = calcWingsPrice(wingsState.type, pcs);
      if (pillPrice != null) {
        setLabelWithSpan(btn, `${pcs} pzas`, 'pill-price', `· $${pillPrice}`);
      } else {
        btn.textContent = `${pcs} pzas`;
      }
    });

    sauceModeBtns.forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.sauceMode === wingsState.sauceMode);
    });

    wingSauceBtns.forEach((btn) => {
      const sauceName = btn.dataset.wingSauce;
      const idx = wingsState.sauces.indexOf(sauceName);
      const isSelected = idx !== -1;
      btn.classList.toggle('is-selected', isSelected);

      if (isSelected && wingsState.sauceMode === 'half') {
        setLabelWithSpan(btn, sauceName, 'sauce-order-badge', idx === 0 ? '1ª' : '2ª');
      } else {
        btn.textContent = sauceName;
      }
    });

    const price = getCurrentWingsPrice();
    if (price != null) {
      summaryPrice.textContent = `$${price}`;
      summaryPrice.classList.remove('is-pending');
    } else {
      summaryPrice.textContent = 'Consultar';
      summaryPrice.classList.add('is-pending');
    }
    builderAddBtn.textContent = '+ Agregar al pedido';

    dipCountEl.textContent = String(wingsState.extraDips);
    dipMinusBtn.disabled = wingsState.extraDips <= 0;
    dipPlusBtn.disabled = wingsState.extraDips >= 10;

    if (wingsState.extraDips > 0) {
      const dipWord = wingsState.extraDips === 1 ? 'aderezo' : 'aderezos';
      const dipCost = wingsState.extraDips * EXTRA_DIP_PRICE;
      summaryExtraRow.hidden = false;
      summaryExtraVal.textContent = `+${wingsState.extraDips} ${dipWord} (+$${dipCost})`;
    } else {
      summaryExtraRow.hidden = true;
    }

    summaryTitle.textContent = `${wingsState.pieces} pzas de ${wingsState.type}`;
    wingsSummaryDesc.textContent = DISH_DESCRIPTIONS[wingsState.type] || '';

    if (wingsState.sauceMode === 'single') {
      summaryFlavorLabel.textContent = 'Salsa';
      summaryFlavor.replaceChildren(createEl('span', 'summary-flavor-pill', wingsState.sauces[0]));
      builderHint.hidden = true;
      builderAddBtn.disabled = false;
    } else if (wingsState.sauces.length === 2) {
      summaryFlavorLabel.textContent = 'Salsas';
      const pcsNum = Number(wingsState.pieces);
      const halfTag = pcsNum % 2 === 0 ? `${pcsNum / 2} pzas` : 'Mitad';
      summaryFlavor.replaceChildren(
        createEl('span', 'summary-flavor-pill', `${halfTag} · ${wingsState.sauces[0]}`),
        createEl('span', 'summary-flavor-pill', `${halfTag} · ${wingsState.sauces[1]}`)
      );
      builderHint.hidden = true;
      builderAddBtn.disabled = false;
    } else {
      summaryFlavorLabel.textContent = 'Salsas';
      summaryFlavor.replaceChildren(
        createEl('span', 'summary-flavor-pill', wingsState.sauces[0]),
        createEl('span', 'summary-flavor-pill is-muted', 'Elige 2ª salsa')
      );
      builderHint.textContent = 'Selecciona una segunda salsa para completar tu mitad y mitad.';
      builderHint.hidden = false;
      builderAddBtn.disabled = true;
    }
  }

  // ------------------------------------------------------------------------
  // 3b. Constructor Interactivo de Burgers, Hot Dogs y Papas Fritas
  // ------------------------------------------------------------------------
  function getCurrentBurgerPrice() {
    const dipCost = burgerState.extraDips * EXTRA_DIP_PRICE;
    if (burgerState.product === 'Hamburguesa') {
      const base = burgerState.fries === 'sin' ? BURGER_PRICE_SOLO : BURGER_PRICE_COMBO;
      return base + dipCost;
    }
    if (burgerState.product === 'Hot Dog') {
      const base = burgerState.fries === 'sin' ? HOTDOG_PRICE_SOLO : HOTDOG_PRICE_COMBO;
      return base + dipCost;
    }
    if (burgerState.product === 'Papas Fritas') {
      return FRIES_SOLO_PRICE + dipCost;
    }
    return null;
  }

  function updateBurgersBuilderUI() {
    const isBurger = burgerState.product === 'Hamburguesa';
    const isHotDog = burgerState.product === 'Hot Dog';
    const isFries = burgerState.product === 'Papas Fritas';
    const isSticks = burgerState.product === 'Dedos de Queso';

    // Si elige Papas Fritas, asegura tipo francesa o gajo
    if (isFries && burgerState.fries === 'sin') {
      burgerState.fries = 'francesa';
    }

    burgerProductBtns.forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.burgerProduct === burgerState.product);
    });

    burgerSticksQtyGroup.hidden = !isSticks;
    if (isSticks) {
      sticksQtyCountEl.textContent = String(burgerState.sticksQty);
      sticksQtyMinusBtn.disabled = burgerState.sticksQty <= 2;
      sticksQtyPlusBtn.disabled = burgerState.sticksQty >= 20;
    }

    burgerMeatGroup.hidden = !isBurger;
    burgerMeatBtns.forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.burgerMeat === burgerState.meat);
    });

    burgerBonelessSauces.hidden = !(isBurger && burgerState.meat === 'Boneless');
    burgerSauceBtns.forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.burgerSauce === burgerState.bonelessSauce);
    });

    // Ajusta paso de papas según producto
    if (isFries) {
      burgerFriesLabel.textContent = '2. Estilo de papas (orden de 200 g)';
    } else if (isHotDog) {
      burgerFriesLabel.textContent = '2. ¿Agregar papas (200 g)?';
    } else if (isSticks) {
      burgerFriesLabel.textContent = '3. ¿Agregar papas (200 g)?';
    } else {
      burgerFriesLabel.textContent = '3. ¿Con papas (200 g)?';
    }

    burgerFriesBtns.forEach((btn) => {
      const val = btn.dataset.burgerFries;
      btn.hidden = isFries && val === 'sin';
      btn.classList.toggle('is-selected', val === burgerState.fries);

      if (val === 'sin') {
        if (isBurger) setLabelWithSpan(btn, 'Sin papas', 'pill-price', `· $${BURGER_PRICE_SOLO}`);
        else if (isHotDog) setLabelWithSpan(btn, 'Sin papas', 'pill-price', `· $${HOTDOG_PRICE_SOLO}`);
        else btn.textContent = 'Solo dedos de queso';
      } else if (val === 'francesa') {
        if (isBurger) setLabelWithSpan(btn, 'Con papas a la francesa', 'pill-price', `· $${BURGER_PRICE_COMBO}`);
        else if (isFries) setLabelWithSpan(btn, 'A la francesa', 'pill-price', `· $${FRIES_SOLO_PRICE}`);
        else if (isHotDog) setLabelWithSpan(btn, 'Con papas a la francesa', 'pill-price', `· $${HOTDOG_PRICE_COMBO}`);
        else setLabelWithSpan(btn, 'Con papas a la francesa', 'pill-price', `· +$${FRIES_SOLO_PRICE}`);
      } else if (val === 'gajo') {
        if (isBurger) setLabelWithSpan(btn, 'Con papas gajo', 'pill-price', `· $${BURGER_PRICE_COMBO}`);
        else if (isFries) setLabelWithSpan(btn, 'Papas gajo', 'pill-price', `· $${FRIES_SOLO_PRICE}`);
        else if (isHotDog) setLabelWithSpan(btn, 'Con papas gajo', 'pill-price', `· $${HOTDOG_PRICE_COMBO}`);
        else setLabelWithSpan(btn, 'Con papas gajo', 'pill-price', `· +$${FRIES_SOLO_PRICE}`);
      }
    });

    // Queso y verduras visibles solo para Hamburguesa y Hot Dog
    burgerCheeseGroup.hidden = isFries || isSticks;
    burgerCheeseBtns.forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.burgerCheese === burgerState.cheese);
    });

    burgerVeggieBtns.forEach((btn) => {
      const veg = btn.dataset.burgerVeggie;
      btn.hidden = isHotDog && veg === 'Lechuga';
      const active = burgerState.veggies.has(veg);
      btn.classList.toggle('is-selected', active);
      btn.textContent = active ? `✓ ${veg}` : veg;
    });

    // Condimentos / dips según producto
    const allowedCondiments = isSticks
      ? ['Aderezo ranch', 'Catsup', 'Salsa BBQ', 'Salsa Búfalo']
      : ['Catsup', 'Mostaza', 'Mayonesa'];

    burgerCondimentsLabel.textContent = isSticks
      ? '4. Dips para acompañar'
      : isFries
        ? '3. Condimentos'
        : isHotDog
          ? '4. Condimentos'
          : '5. Condimentos';

    burgerCondimentBtns.forEach((btn) => {
      const cond = btn.dataset.burgerCondiment;
      const isAllowed = allowedCondiments.includes(cond);
      btn.hidden = !isAllowed;
      const active = isAllowed && burgerState.condiments.has(cond);
      btn.classList.toggle('is-selected', active);
      btn.textContent = active ? `✓ ${cond}` : cond;
    });

    // Stepper de aderezo extra
    burgerDipCountEl.textContent = String(burgerState.extraDips);
    burgerDipMinusBtn.disabled = burgerState.extraDips <= 0;
    burgerDipPlusBtn.disabled = burgerState.extraDips >= 10;

    // Resumen en vivo tipo ticket estructurado
    const friesName = burgerState.fries === 'gajo' ? 'Papas gajo' : 'Papas a la francesa';

    if (isBurger) {
      burgerSummaryTitle.textContent =
        burgerState.meat === 'Boneless'
          ? `Hamburguesa de Boneless (${burgerState.bonelessSauce})`
          : 'Hamburguesa de Res';
      burgerSummaryDesc.textContent =
        DISH_DESCRIPTIONS[burgerState.meat === 'Boneless' ? 'Hamburguesa de Boneless' : 'Hamburguesa de Res'] || '';
    } else if (isHotDog) {
      burgerSummaryTitle.textContent = 'Hot Dog';
      burgerSummaryDesc.textContent = DISH_DESCRIPTIONS['Hot Dog'] || '';
    } else if (isSticks) {
      burgerSummaryTitle.textContent = `${burgerState.sticksQty} Dedos de Queso`;
      burgerSummaryDesc.textContent = DISH_DESCRIPTIONS['Dedos de Queso'] || '';
    } else {
      burgerSummaryTitle.textContent =
        burgerState.fries === 'gajo' ? 'Papas Gajo (200 g)' : 'Papas a la Francesa (200 g)';
      burgerSummaryDesc.textContent =
        DISH_DESCRIPTIONS[burgerState.fries === 'gajo' ? 'Papas Gajo' : 'Papas Francesa'] || '';
    }

    burgerRowFries.hidden = isFries;
    burgerRowCheese.hidden = isFries || isSticks;
    burgerRowVeggies.hidden = isFries || isSticks;

    if (!isFries) {
      burgerValFries.textContent = burgerState.fries === 'sin' ? 'Sin papas' : friesName;
    }

    if (!isFries && !isSticks) {
      burgerValCheese.textContent = burgerState.cheese === 'con' ? 'Con queso' : 'Sin queso';

      const applicableBase = isBurger ? ['Jitomate', 'Cebolla', 'Lechuga'] : ['Jitomate', 'Cebolla'];
      const removed = applicableBase.filter((v) => !burgerState.veggies.has(v));
      const kept = applicableBase.filter((v) => burgerState.veggies.has(v));

      let vegText = '';
      if (removed.length === 0) {
        vegText = 'Con toda';
      } else if (kept.length === 0) {
        vegText = 'Sin verdura';
      } else {
        vegText = `Sin ${removed.map((v) => v.toLowerCase()).join(' ni ')}`;
      }
      if (burgerState.veggies.has('Jalapeños')) {
        vegText += ' + Jalapeños';
      }
      burgerValVeggies.textContent = vegText;
    }

    const condList = allowedCondiments.filter((c) => burgerState.condiments.has(c));
    burgerValCondiments.textContent = condList.length > 0 ? condList.join(', ') : 'Sin condimentos';

    if (burgerState.extraDips > 0) {
      const dipWord = burgerState.extraDips === 1 ? 'aderezo' : 'aderezos';
      burgerRowExtra.hidden = false;
      burgerValExtra.textContent = `+${burgerState.extraDips} ${dipWord} (+$${burgerState.extraDips * EXTRA_DIP_PRICE})`;
    } else {
      burgerRowExtra.hidden = true;
    }

    const price = getCurrentBurgerPrice();
    if (price != null) {
      burgerSummaryPrice.textContent = `$${price}`;
      burgerSummaryPrice.classList.remove('is-pending');
    } else {
      burgerSummaryPrice.textContent = 'Consultar';
      burgerSummaryPrice.classList.add('is-pending');
    }
    burgerAddBtn.textContent = '+ Agregar al pedido';
  }

  // ------------------------------------------------------------------------
  // 3a. Constructor Interactivo de Desayunos (Chilaquiles, Enchiladas, Tacos y Sopes)
  // ------------------------------------------------------------------------
  const BF_ALLOWED_TOPPINGS = {
    Chilaquiles: ['Crema', 'Cebolla', 'Frijoles refritos', 'Aguacate', 'Cilantro'],
    Enchiladas: ['Crema', 'Cebolla', 'Frijoles refritos', 'Aguacate', 'Cilantro'],
    'Tacos Torteados': ['Cebolla', 'Cilantro', 'Limón', 'Salsa'],
    Sopes: ['Cebolla', 'Cilantro', 'Crema', 'Salsa'],
    'Hot Cakes': ['Mantequilla', 'Miel de maple', 'Lechera', 'Cajeta', 'Nutella', 'Mermelada', 'Fresa', 'Plátano'],
    Waffles: ['Mantequilla', 'Miel de maple', 'Lechera', 'Cajeta', 'Nutella', 'Mermelada', 'Fresa', 'Plátano'],
    'Sándwiches': ['Jitomate', 'Cebolla', 'Lechuga', 'Aguacate', 'Mayonesa', 'Mostaza', 'Jalapeños'],
  };

  function getBreakfastSauceDisplay() {
    const isEnchiladas = breakfastState.dish === 'Enchiladas';
    if (breakfastState.sauce === 'Rojos') return isEnchiladas ? 'Rojas' : 'Rojos';
    if (breakfastState.sauce === 'Divorciados') return isEnchiladas ? 'Divorciadas' : 'Divorciados';
    return 'Verdes';
  }

  function updateBreakfastBuilderUI() {
    const isEnchiladas = breakfastState.dish === 'Enchiladas';
    const isTacos = breakfastState.dish === 'Tacos Torteados';
    const isSopes = breakfastState.dish === 'Sopes';
    const isHotCakes = breakfastState.dish === 'Hot Cakes';
    const isWaffles = breakfastState.dish === 'Waffles';
    const isSandwich = breakfastState.dish === 'Sándwiches';
    const isSweet = isHotCakes || isWaffles;
    const isAntojito = isTacos || isSopes;
    const isSavoryPlate = !isAntojito && !isSweet && !isSandwich;
    const usesQty = isAntojito || isEnchiladas || isSweet;

    bfDishBtns.forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.bfDish === breakfastState.dish);
    });

    bfSauceGroup.hidden = !isSavoryPlate;
    bfProteinGroup.hidden = !isSavoryPlate;
    bfGuisadoGroup.hidden = !isAntojito;
    bfSandwichGroup.hidden = !isSandwich;
    bfQtyGroup.hidden = !usesQty;

    if (usesQty) {
      bfQtyCountEl.textContent = String(breakfastState.qty);
      bfQtyMinusBtn.disabled = breakfastState.qty <= 1;
      bfQtyPlusBtn.disabled = breakfastState.qty >= 15;
    }

    if (isSavoryPlate) {
      bfSauceRedBtn.textContent = isEnchiladas ? 'Rojas' : 'Rojos';
      bfSauceSplitBtn.textContent = isEnchiladas ? 'Divorciadas' : 'Divorciados';

      bfSauceBtns.forEach((btn) => {
        btn.classList.toggle('is-selected', btn.dataset.bfSauce === breakfastState.sauce);
      });

      bfProteinLabel.textContent = isEnchiladas ? '3. Relleno' : '3. Proteína';
      bfRowProteinLabel.textContent = isEnchiladas ? 'Relleno' : 'Proteína';

      let hasValidProtein = false;
      bfProteinBtns.forEach((btn) => {
        const matches = btn.dataset.forDish === breakfastState.dish;
        btn.hidden = !matches;
        const isSelected = matches && btn.dataset.bfProtein === breakfastState.protein;
        btn.classList.toggle('is-selected', isSelected);
        if (isSelected) hasValidProtein = true;
      });

      if (!hasValidProtein) {
        breakfastState.protein = isEnchiladas ? 'De queso' : 'Sencillos';
        bfProteinBtns.forEach((btn) => {
          btn.classList.toggle(
            'is-selected',
            btn.dataset.forDish === breakfastState.dish && btn.dataset.bfProtein === breakfastState.protein
          );
        });
      }
    } else if (isAntojito) {
      bfGuisadoBtns.forEach((btn) => {
        btn.classList.toggle('is-selected', btn.dataset.bfGuisado === breakfastState.guisado);
      });
    } else if (isSandwich) {
      bfSandwichBtns.forEach((btn) => {
        btn.classList.toggle('is-selected', btn.dataset.bfSandwich === breakfastState.sandwichType);
      });
    }

    // Queso visible en Chilaquiles, Enchiladas, Sopes y Sándwiches
    const hideCheese = isTacos || isSweet;
    bfCheeseOptions.hidden = hideCheese;
    bfRowCheese.hidden = hideCheese;

    if (isSweet) {
      setLabelWithSpan(bfToppingsLabel, '3. Acompañamientos y toppings', 'label-hint', '(toca para agregar o quitar)');
    } else if (isSandwich) {
      setLabelWithSpan(bfToppingsLabel, '3. Queso e ingredientes', 'label-hint', '(toca para agregar o quitar)');
    } else if (isTacos) {
      setLabelWithSpan(bfToppingsLabel, '4. Complementos', 'label-hint', '(toca para agregar o quitar)');
    } else {
      setLabelWithSpan(bfToppingsLabel, '4. Queso y acompañamientos', 'label-hint', '(toca para agregar o quitar)');
    }

    bfCheeseBtns.forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.bfCheese === breakfastState.cheese);
    });

    const allowedToppings = BF_ALLOWED_TOPPINGS[breakfastState.dish] || [];
    bfToppingBtns.forEach((btn) => {
      const top = btn.dataset.bfTopping;
      const isAllowed = allowedToppings.includes(top);
      btn.hidden = !isAllowed;
      const active = isAllowed && breakfastState.toppings.has(top);
      btn.classList.toggle('is-selected', active);
      btn.textContent = active ? `✓ ${top}` : top;
    });

    const activeVisibleTops = allowedToppings.filter((t) => breakfastState.toppings.has(t));
    bfValToppings.textContent =
      activeVisibleTops.length > 0 ? activeVisibleTops.join(', ') : (isSweet ? 'Naturales' : 'Sin extras');

    const descKey = isSandwich ? breakfastState.sandwichType : breakfastState.dish;
    bfSummaryDesc.textContent = DISH_DESCRIPTIONS[descKey] || '';

    if (isSweet) {
      const singular = isWaffles ? 'Waffle' : 'Hot Cake';
      const plural = isWaffles ? 'Waffles' : 'Hot Cakes';
      bfSummaryTitle.textContent = breakfastState.qty === 1 ? `1 ${singular}` : `${breakfastState.qty} ${plural}`;
      bfRowSauce.hidden = true;
      bfRowProtein.hidden = true;
    } else if (isSandwich) {
      bfSummaryTitle.textContent = breakfastState.sandwichType;
      bfRowSauce.hidden = true;
      bfRowProtein.hidden = true;
      bfValCheese.textContent = breakfastState.cheese === 'con' ? 'Con queso' : 'Sin queso';
    } else if (isAntojito) {
      const unitName = isTacos
        ? breakfastState.qty === 1 ? 'Taco Torteado' : 'Tacos Torteados'
        : breakfastState.qty === 1 ? 'Sope' : 'Sopes';
      bfSummaryTitle.textContent = `${breakfastState.qty} ${unitName}`;
      bfRowSauce.hidden = false;
      bfRowSauceLabel.textContent = 'Guisado';
      bfValSauce.textContent = breakfastState.guisado;
      bfRowProtein.hidden = true;
      bfValCheese.textContent = breakfastState.cheese === 'con' ? 'Con queso' : 'Sin queso';
    } else {
      const sauceDisplay = getBreakfastSauceDisplay();
      if (isEnchiladas) {
        const singularSauce =
          breakfastState.sauce === 'Rojos'
            ? 'Roja'
            : breakfastState.sauce === 'Divorciados'
              ? 'Divorciada'
              : 'Verde';
        bfSummaryTitle.textContent =
          breakfastState.qty === 1
            ? `1 Enchilada ${singularSauce}`
            : `${breakfastState.qty} Enchiladas ${sauceDisplay}`;
      } else {
        bfSummaryTitle.textContent = `${breakfastState.dish} ${sauceDisplay}`;
      }
      bfRowSauce.hidden = false;
      bfRowSauceLabel.textContent = 'Salsa';
      bfValSauce.textContent =
        breakfastState.sauce === 'Divorciados' ? `${sauceDisplay} (verde y roja)` : sauceDisplay;
      bfRowProtein.hidden = false;
      bfValProtein.textContent = breakfastState.protein;
      bfValCheese.textContent = breakfastState.cheese === 'con' ? 'Con queso' : 'Sin queso';
    }
  }

  function setCategory(category) {
    if (!Object.prototype.hasOwnProperty.call(MENU_DATA, category)) return;
    activeCategory = category;

    menuTabs.forEach((tab) => {
      const isSelected = tab.dataset.category === category;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
    });

    const isBreakfastTab = category === 'desayunos';
    const isWingsTab = category === 'alitas';
    const isBurgersTab = category === 'noche';
    const hasGridItems = (MENU_DATA[category] || []).length > 0;

    breakfastBuilder.hidden = !isBreakfastTab;
    wingsBuilder.hidden = !isWingsTab;
    burgersBuilder.hidden = !isBurgersTab;
    menuGrid.hidden = !hasGridItems;

    if (isBreakfastTab) {
      updateBreakfastBuilderUI();
    } else if (isWingsTab) {
      updateWingsBuilderUI();
    } else if (isBurgersTab) {
      updateBurgersBuilderUI();
    }

    if (hasGridItems) {
      renderMenuItems();
    }
  }

  const selectedDishFlavor = new Map();
  const selectedDishSize = new Map();

  function getDishOrderMeta(item) {
    const chosenSize =
      Array.isArray(item.sizes) && item.sizes.length > 0
        ? selectedDishSize.get(item.id) || item.sizes[0]
        : null;
    const chosenFlavor =
      Array.isArray(item.flavors) && item.flavors.length > 0
        ? selectedDishFlavor.get(item.id) || item.flavors[0]
        : null;

    let label = item.name;
    if (chosenSize && chosenFlavor) {
      label = `${item.name} ${chosenSize.label} (${chosenFlavor})`;
    } else if (chosenSize) {
      label = `${item.name} (${chosenSize.label})`;
    } else if (chosenFlavor) {
      label = `${item.name} (${chosenFlavor})`;
    }

    const price = chosenSize ? chosenSize.price : (item.price ?? null);
    return { label, price, chosenSize, chosenFlavor };
  }

  function renderMenuItems() {
    const items = MENU_DATA[activeCategory] || [];
    const cards = [];

    items.forEach((item) => {
      const card = createEl('article', 'dish-card');
      const { price, chosenSize, chosenFlavor } = getDishOrderMeta(item);
      if (chosenSize) selectedDishSize.set(item.id, chosenSize);
      if (chosenFlavor) selectedDishFlavor.set(item.id, chosenFlavor);

      const top = createEl('div', 'dish-top');
      const topLeft = createEl('div');
      topLeft.append(createEl('span', 'dish-badge', item.badge), createEl('h3', 'dish-title', item.name));

      const topRight =
        price != null
          ? createEl('span', 'dish-price-tag', `$${price}`)
          : createEl('span', 'dish-tag', item.tag || '');
      if (price != null) topRight.dataset.priceDisplay = item.id;
      top.append(topLeft, topRight);
      card.appendChild(top);

      card.appendChild(createEl('p', 'dish-desc', item.desc));

      if (Array.isArray(item.sizes) && item.sizes.length > 0) {
        const sizesWrap = createEl('div', 'dish-sizes');
        sizesWrap.dataset.sizeGroup = item.id;
        item.sizes.forEach((sz, idx) => {
          const isSelected = chosenSize && sz.label === chosenSize.label;
          const btn = createEl('button', `dish-size-btn${isSelected ? ' is-selected' : ''}`, `${sz.label} · $${sz.price}`);
          btn.type = 'button';
          btn.dataset.dishId = item.id;
          btn.dataset.sizeIdx = String(idx);
          sizesWrap.appendChild(btn);
        });
        card.appendChild(sizesWrap);
      }

      if (Array.isArray(item.flavors) && item.flavors.length > 0) {
        const flavorsWrap = createEl('div', 'dish-flavors');
        flavorsWrap.dataset.flavorGroup = item.id;
        item.flavors.forEach((fl) => {
          const btn = createEl('button', `dish-flavor-btn${fl === chosenFlavor ? ' is-selected' : ''}`, fl);
          btn.type = 'button';
          btn.dataset.dishId = item.id;
          btn.dataset.flavor = fl;
          flavorsWrap.appendChild(btn);
        });
        card.appendChild(flavorsWrap);
      }

      const footer = createEl('div', 'dish-footer');
      footer.appendChild(createEl('span', 'dish-shift', item.shift));

      const addBtn = createEl('button', 'add-dish-btn', price != null ? `+ Agregar · $${price}` : '+ Agregar al pedido');
      addBtn.type = 'button';
      addBtn.dataset.addDishId = item.id;
      footer.appendChild(addBtn);
      card.appendChild(footer);

      cards.push(card);
    });

    menuGrid.replaceChildren(...cards);
  }

  // ------------------------------------------------------------------------
  // 4. Armador rápido de pedido para WhatsApp (con límites anti-abuso)
  // ------------------------------------------------------------------------
  function addToOrder(label, unitPrice = null) {
    const cleanLabel = String(label || '').trim().slice(0, 180);
    if (!cleanLabel) return;
    const safePrice =
      typeof unitPrice === 'number' && Number.isFinite(unitPrice) && unitPrice >= 0 ? unitPrice : null;

    const existing = orderItems.get(cleanLabel);
    if (existing) {
      existing.qty = Math.min(existing.qty + 1, MAX_QTY_PER_ITEM);
    } else if (orderItems.size < MAX_ORDER_LINES) {
      orderItems.set(cleanLabel, { label: cleanLabel, qty: 1, unitPrice: safePrice });
    }
    updateOrderBar();
  }

  function updateOrderBar() {
    let totalCount = 0;
    let knownSubtotal = 0;
    let allHavePrice = true;
    const summaryParts = [];
    const waLines = [];

    orderItems.forEach(({ label, qty, unitPrice }) => {
      totalCount += qty;
      summaryParts.push(`${qty}x ${label}`);
      if (unitPrice != null) {
        const lineTotal = unitPrice * qty;
        knownSubtotal += lineTotal;
        waLines.push(`- ${qty}x ${label} ($${lineTotal})`);
      } else {
        allHavePrice = false;
        waLines.push(`- ${qty}x ${label}`);
      }
    });

    if (totalCount === 0) {
      orderBar.hidden = true;
      return;
    }

    orderBar.hidden = false;
    orderCountEl.textContent = String(totalCount);

    const previewItems =
      summaryParts.slice(0, 2).join(' · ') +
      (summaryParts.length > 2 ? ` y ${summaryParts.length - 2} más` : '');
    orderSummaryPreview.textContent =
      knownSubtotal > 0
        ? `${previewItems} · Total${allHavePrice ? '' : ' parcial'}: $${knownSubtotal}`
        : previewItems;

    const messageLines = [
      'Hola Alo Bueno, me gustaría hacer el siguiente pedido:',
      ...waLines,
    ];
    if (knownSubtotal > 0) {
      messageLines.push('', `Total${allHavePrice ? '' : ' estimado'}: $${knownSubtotal}`);
    }
    messageLines.push('', '¿Me confirman disponibilidad y tiempo estimado? ¡Gracias!');

    sendWhatsAppBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      messageLines.join('\n')
    )}`;
  }

  // ------------------------------------------------------------------------
  // 5. Event Listeners
  // ------------------------------------------------------------------------
  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setTheme(btn.dataset.setTheme, { syncMenu: true });
    });
  });

  footerModeToggle.addEventListener('click', () => {
    setTheme(currentTheme === 'morning' ? 'night' : 'morning', { syncMenu: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  menuTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setCategory(tab.dataset.category);
    });
  });

  // Eventos del constructor de Desayunos (Chilaquiles, Enchiladas, Tacos y Sopes)
  bfDishBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextDish = btn.dataset.bfDish;
      breakfastState.dish = nextDish;
      if (nextDish === 'Enchiladas') {
        breakfastState.protein = 'De queso';
        breakfastState.qty = 3;
        breakfastState.toppings = new Set(['Crema', 'Cebolla', 'Frijoles refritos']);
      } else if (nextDish === 'Chilaquiles') {
        breakfastState.protein = 'Sencillos';
        breakfastState.toppings = new Set(['Crema', 'Cebolla', 'Frijoles refritos']);
      } else if (nextDish === 'Tacos Torteados') {
        breakfastState.qty = 3;
        breakfastState.toppings = new Set(['Cebolla', 'Cilantro', 'Limón']);
      } else if (nextDish === 'Sopes') {
        breakfastState.qty = 2;
        breakfastState.toppings = new Set(['Cebolla', 'Cilantro', 'Crema', 'Salsa']);
      } else if (nextDish === 'Hot Cakes') {
        breakfastState.qty = 3;
        breakfastState.toppings = new Set(['Mantequilla', 'Miel de maple', 'Fresa', 'Plátano']);
      } else if (nextDish === 'Waffles') {
        breakfastState.qty = 2;
        breakfastState.toppings = new Set(['Mantequilla', 'Miel de maple', 'Fresa', 'Plátano']);
      } else if (nextDish === 'Sándwiches') {
        breakfastState.cheese = 'con';
        breakfastState.toppings = new Set(['Jitomate', 'Cebolla', 'Lechuga', 'Aguacate', 'Mayonesa']);
      }
      updateBreakfastBuilderUI();
    });
  });

  bfSandwichBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      breakfastState.sandwichType = btn.dataset.bfSandwich;
      updateBreakfastBuilderUI();
    });
  });

  pozoleCutBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedPozoleCut = btn.dataset.pozoleCut;
      pozoleCutBtns.forEach((b) => b.classList.toggle('is-selected', b === btn));
    });
  });

  if (pozoleAddBtn) {
    pozoleAddBtn.addEventListener('click', () => {
      addToOrder(`Pozole (${selectedPozoleCut})`, null);
      const original = pozoleAddBtn.textContent;
      pozoleAddBtn.textContent = '✓ Pozole agregado al pedido';
      setTimeout(() => {
        pozoleAddBtn.textContent = original;
      }, 950);
    });
  }

  bfSauceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      breakfastState.sauce = btn.dataset.bfSauce;
      updateBreakfastBuilderUI();
    });
  });

  bfGuisadoBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      breakfastState.guisado = btn.dataset.bfGuisado;
      updateBreakfastBuilderUI();
    });
  });

  bfQtyMinusBtn.addEventListener('click', () => {
    if (breakfastState.qty > 1) {
      breakfastState.qty -= 1;
      updateBreakfastBuilderUI();
    }
  });

  bfQtyPlusBtn.addEventListener('click', () => {
    if (breakfastState.qty < 15) {
      breakfastState.qty += 1;
      updateBreakfastBuilderUI();
    }
  });

  bfProteinBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      breakfastState.protein = btn.dataset.bfProtein;
      updateBreakfastBuilderUI();
    });
  });

  bfCheeseBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      breakfastState.cheese = btn.dataset.bfCheese;
      updateBreakfastBuilderUI();
    });
  });

  bfToppingBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const top = btn.dataset.bfTopping;
      if (breakfastState.toppings.has(top)) {
        breakfastState.toppings.delete(top);
      } else {
        breakfastState.toppings.add(top);
      }
      updateBreakfastBuilderUI();
    });
  });

  bfAddBtn.addEventListener('click', () => {
    const title = bfSummaryTitle.textContent;
    const isTacos = breakfastState.dish === 'Tacos Torteados';
    const isSopes = breakfastState.dish === 'Sopes';
    const isSweet = breakfastState.dish === 'Hot Cakes' || breakfastState.dish === 'Waffles';
    const isSandwich = breakfastState.dish === 'Sándwiches';
    const allowedToppings = BF_ALLOWED_TOPPINGS[breakfastState.dish] || [];
    const activeTops = allowedToppings.filter((t) => breakfastState.toppings.has(t));
    const topsText = activeTops.length > 0 ? activeTops.join(', ') : (isSweet ? 'Naturales' : 'Sin complementos');

    let orderLabel = '';
    if (isSweet) {
      orderLabel = `${title} (${topsText})`;
    } else if (isSandwich) {
      const cheeseText = breakfastState.cheese === 'con' ? 'Con queso' : 'Sin queso';
      orderLabel = `${title} (${cheeseText} · ${topsText})`;
    } else if (isTacos) {
      orderLabel = `${title} de ${breakfastState.guisado} (${topsText})`;
    } else if (isSopes) {
      const cheeseText = breakfastState.cheese === 'con' ? 'Con queso' : 'Sin queso';
      orderLabel = `${title} de ${breakfastState.guisado} (${cheeseText} · ${topsText})`;
    } else {
      const cheeseText = breakfastState.cheese === 'con' ? 'Con queso' : 'Sin queso';
      orderLabel = `${title} (${breakfastState.protein} · ${cheeseText} · ${topsText})`;
    }

    addToOrder(orderLabel, null);

    bfAddBtn.textContent = '✓ Agregado a tu pedido';
    setTimeout(() => {
      bfAddBtn.textContent = '+ Agregar al pedido';
    }, 950);
  });

  wingTypeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      wingsState.type = btn.dataset.wingType;
      updateWingsBuilderUI();
    });
  });

  wingPiecesBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      wingsState.pieces = btn.dataset.wingPieces;
      updateWingsBuilderUI();
    });
  });

  sauceModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextMode = btn.dataset.sauceMode;
      wingsState.sauceMode = nextMode;
      if (nextMode === 'single') {
        wingsState.sauces = [wingsState.sauces[0] || 'Mango Habanero'];
      } else if (wingsState.sauces.length < 2) {
        const fallback = wingsState.sauces[0] === 'BBQ' ? 'Mango Habanero' : 'BBQ';
        wingsState.sauces = [wingsState.sauces[0] || 'Mango Habanero', fallback];
      }
      updateWingsBuilderUI();
    });
  });

  wingSauceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const sauce = btn.dataset.wingSauce;

      if (wingsState.sauceMode === 'single') {
        wingsState.sauces = [sauce];
      } else {
        const idx = wingsState.sauces.indexOf(sauce);
        if (idx !== -1) {
          if (wingsState.sauces.length > 1) {
            wingsState.sauces.splice(idx, 1);
          }
        } else if (wingsState.sauces.length < 2) {
          wingsState.sauces.push(sauce);
        } else {
          // Rota: mantiene la última elegida como 1ª y coloca la nueva como 2ª
          wingsState.sauces = [wingsState.sauces[1], sauce];
        }
      }
      updateWingsBuilderUI();
    });
  });

  dipMinusBtn.addEventListener('click', () => {
    if (wingsState.extraDips > 0) {
      wingsState.extraDips -= 1;
      updateWingsBuilderUI();
    }
  });

  dipPlusBtn.addEventListener('click', () => {
    if (wingsState.extraDips < 10) {
      wingsState.extraDips += 1;
      updateWingsBuilderUI();
    }
  });

  builderAddBtn.addEventListener('click', () => {
    if (builderAddBtn.disabled) return;
    const flavorText =
      wingsState.sauceMode === 'half' && wingsState.sauces.length === 2
        ? `Mitad ${wingsState.sauces[0]} / Mitad ${wingsState.sauces[1]}`
        : `Salsa ${wingsState.sauces[0]}`;

    const dipSuffix =
      wingsState.extraDips > 0
        ? ` · +${wingsState.extraDips} ${wingsState.extraDips === 1 ? 'aderezo extra' : 'aderezos extra'}`
        : '';

    const price = getCurrentWingsPrice();
    const orderLabel = `${wingsState.pieces} pzas de ${wingsState.type} (${flavorText}${dipSuffix})`;
    addToOrder(orderLabel, price);

    builderAddBtn.textContent = '✓ Agregado a tu pedido';
    setTimeout(() => {
      updateWingsBuilderUI();
    }, 950);
  });

  // Eventos del constructor de Burgers, Hot Dogs, Papas y Dedos de Queso
  burgerProductBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextProd = btn.dataset.burgerProduct;
      burgerState.product = nextProd;
      if (nextProd === 'Dedos de Queso') {
        burgerState.condiments = new Set(['Aderezo ranch', 'Catsup']);
      } else if (burgerState.condiments.has('Aderezo ranch')) {
        burgerState.condiments = new Set(['Catsup', 'Mostaza', 'Mayonesa']);
      }
      updateBurgersBuilderUI();
    });
  });

  sticksQtyMinusBtn.addEventListener('click', () => {
    if (burgerState.sticksQty > 2) {
      burgerState.sticksQty -= 1;
      updateBurgersBuilderUI();
    }
  });

  sticksQtyPlusBtn.addEventListener('click', () => {
    if (burgerState.sticksQty < 20) {
      burgerState.sticksQty += 1;
      updateBurgersBuilderUI();
    }
  });

  burgerMeatBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      burgerState.meat = btn.dataset.burgerMeat;
      updateBurgersBuilderUI();
    });
  });

  burgerSauceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      burgerState.bonelessSauce = btn.dataset.burgerSauce;
      updateBurgersBuilderUI();
    });
  });

  burgerFriesBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      burgerState.fries = btn.dataset.burgerFries;
      updateBurgersBuilderUI();
    });
  });

  burgerCheeseBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      burgerState.cheese = btn.dataset.burgerCheese;
      updateBurgersBuilderUI();
    });
  });

  burgerVeggieBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const veg = btn.dataset.burgerVeggie;
      if (burgerState.veggies.has(veg)) {
        burgerState.veggies.delete(veg);
      } else {
        burgerState.veggies.add(veg);
      }
      updateBurgersBuilderUI();
    });
  });

  burgerCondimentBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cond = btn.dataset.burgerCondiment;
      if (burgerState.condiments.has(cond)) {
        burgerState.condiments.delete(cond);
      } else {
        burgerState.condiments.add(cond);
      }
      updateBurgersBuilderUI();
    });
  });

  burgerDipMinusBtn.addEventListener('click', () => {
    if (burgerState.extraDips > 0) {
      burgerState.extraDips -= 1;
      updateBurgersBuilderUI();
    }
  });

  burgerDipPlusBtn.addEventListener('click', () => {
    if (burgerState.extraDips < 10) {
      burgerState.extraDips += 1;
      updateBurgersBuilderUI();
    }
  });

  burgerAddBtn.addEventListener('click', () => {
    const isFries = burgerState.product === 'Papas Fritas';
    const isSticks = burgerState.product === 'Dedos de Queso';
    const title = burgerSummaryTitle.textContent;
    const parts = [];

    if (!isFries) {
      parts.push(burgerValFries.textContent);
    }
    if (!isFries && !isSticks) {
      parts.push(burgerValCheese.textContent);
      parts.push(burgerValVeggies.textContent);
    }
    parts.push(burgerValCondiments.textContent);
    if (burgerState.extraDips > 0) {
      parts.push(burgerValExtra.textContent);
    }

    const price = getCurrentBurgerPrice();
    const orderLabel = `${title} (${parts.join(' · ')})`;
    addToOrder(orderLabel, price);

    burgerAddBtn.textContent = '✓ Agregado a tu pedido';
    setTimeout(() => {
      updateBurgersBuilderUI();
    }, 950);
  });

  function syncCardOrderControls(card, item) {
    const { price } = getDishOrderMeta(item);
    const addBtn = card.querySelector('[data-add-dish-id]');
    if (addBtn) {
      addBtn.textContent = price != null ? `+ Agregar · $${price}` : '+ Agregar al pedido';
    }
    const priceDisplay = card.querySelector('[data-price-display]');
    if (priceDisplay && price != null) {
      priceDisplay.textContent = `$${price}`;
    }
  }

  menuGrid.addEventListener('click', (event) => {
    const sizeBtn = event.target.closest('[data-size-idx]');
    if (sizeBtn) {
      const dishId = sizeBtn.dataset.dishId;
      const idx = Number(sizeBtn.dataset.sizeIdx);
      const item = (MENU_DATA[activeCategory] || []).find((i) => i.id === dishId);
      if (!item || !item.sizes || !item.sizes[idx]) return;

      selectedDishSize.set(dishId, item.sizes[idx]);
      const group = sizeBtn.closest('[data-size-group]');
      if (group) {
        group.querySelectorAll('.dish-size-btn').forEach((b) => {
          b.classList.toggle('is-selected', b === sizeBtn);
        });
      }
      const card = sizeBtn.closest('.dish-card');
      if (card) syncCardOrderControls(card, item);
      return;
    }

    const flavorBtn = event.target.closest('[data-flavor]');
    if (flavorBtn) {
      const dishId = flavorBtn.dataset.dishId;
      const flavor = flavorBtn.dataset.flavor;
      const item = (MENU_DATA[activeCategory] || []).find((i) => i.id === dishId);
      if (!item || !Array.isArray(item.flavors) || !item.flavors.includes(flavor)) return;

      selectedDishFlavor.set(dishId, flavor);

      const group = flavorBtn.closest('[data-flavor-group]');
      if (group) {
        group.querySelectorAll('.dish-flavor-btn').forEach((b) => {
          b.classList.toggle('is-selected', b === flavorBtn);
        });
      }

      const card = flavorBtn.closest('.dish-card');
      if (card) syncCardOrderControls(card, item);
      return;
    }

    const btn = event.target.closest('[data-add-dish-id]');
    if (!btn) return;
    const item = (MENU_DATA[activeCategory] || []).find((i) => i.id === btn.dataset.addDishId);
    if (!item) return;

    // Precio y etiqueta tomados siempre del catálogo interno (no del DOM)
    const { label, price } = getDishOrderMeta(item);
    addToOrder(label, price);

    const originalText = price != null ? `+ Agregar · $${price}` : '+ Agregar al pedido';
    btn.textContent = '✓ Agregado';
    setTimeout(() => {
      btn.textContent = originalText;
    }, 900);
  });

  clearOrderBtn.addEventListener('click', () => {
    orderItems.clear();
    updateOrderBar();
  });

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  setTheme(getInitialTheme(), { syncMenu: true, animate: false });
})();
