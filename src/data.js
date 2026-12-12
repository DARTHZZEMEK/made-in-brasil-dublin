// Demonstração não oficial. Preços indicativos, a confirmar com o estabelecimento.
export const BUSINESS = {
  "slug": "made-in-brasil-dublin",
  "storageKey": "made-in-brasil-dublin_cart_v1",
  "name": "Made In Brasil",
  "shortName": "Made In Brasil",
  "neighborhood": "Dublin, Ireland",
  "tagline": "Brazilian snacks and sweets in Dublin 1: order ahead and pick up.",
  "heroImage": "/images/hero-loja.webp",
  "heroAlt": "Made In Brasil",
  "address": "57 Marlborough St, Dublin 1",
  "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Made%20In%20Brasil%20Dublin",
  "hoursText": "Opening hours to be confirmed",
  "openLabel": "Demo",
  "closedLabel": "Demo",
  "ratingLabel": "View on Google Maps",
  "whatsapp": "5511977044976",
  "orderTypes": [
    {
      "id": "retirada",
      "label": "Takeaway"
    },
    {
      "id": "mesa",
      "label": "Dine in"
    },
    {
      "id": "delivery",
      "label": "Delivery"
    }
  ],
  "payments": [
    "Card",
    "Revolut",
    "Cash"
  ],
  "paymentSummary": "Card, Revolut and cash (to be confirmed)",
  "highlights": [
    "Coxinha and Brazilian snacks",
    "Order ahead for pick-up",
    "Orders arrive organised on WhatsApp"
  ],
  "upgradeOffer": null,
  "primaryCta": {
    "categoryId": "snacks",
    "label": "Snacks"
  },
  "secondaryCta": {
    "categoryId": "sweet",
    "label": "Sweets"
  },
  "searchPlaceholder": "Search the menu...",
  "footerSubtext": "Digital menu proposal, not yet activated.",
  "tutorialSteps": [
    {
      "id": "0",
      "iconName": "smartphone",
      "badge": "1 · One link",
      "title": "The menu opens on any phone",
      "desc": "No app to install: customers open the link or scan the QR code and see photos and prices.",
      "tip": "Works from Google Maps, Instagram and WhatsApp."
    },
    {
      "id": "1",
      "iconName": "trending",
      "badge": "2 · Suggestions",
      "title": "A drink is offered before sending",
      "desc": "When reviewing the order, the customer can add a drink with one tap.",
      "tip": "Fewer back-and-forth messages."
    },
    {
      "id": "2",
      "iconName": "message",
      "badge": "3 · Order on WhatsApp",
      "title": "Everything arrives organised",
      "desc": "Items, quantities, order type and payment in a single message."
    },
    {
      "id": "3",
      "iconName": "zap",
      "badge": "4 · No commission",
      "title": "The orders are yours",
      "desc": "Made In Brasil receives orders directly, with no per-order commission.",
      "tip": "Try building an order."
    }
  ]
}

export const CATEGORIES = [
  {
    "id": "snacks",
    "name": "Snacks",
    "subtitle": "Savoury"
  },
  {
    "id": "sweet",
    "name": "Sweets",
    "subtitle": "Something sweet"
  },
  {
    "id": "drinks",
    "name": "Drinks",
    "subtitle": "Cold and fresh"
  }
]

export const FEATURED_IDS = [
  "coxinha",
  "paoqueijo",
  "brigadeiros",
  "acai"
]
export const CROSS_SELL_DRINK_IDS = [
  "suco",
  "cola",
  "agua"
]

export const ITEMS = [
  {
    "id": "coxinha",
    "category": "snacks",
    "name": "Coxinha",
    "price": 3.5,
    "image": "/images/coxinha.webp",
    "desc": "Crispy chicken croquette.",
    "options": [],
    "tag": "Favourite"
  },
  {
    "id": "coxinha-corte",
    "category": "snacks",
    "name": "Coxinha box (6)",
    "price": 18.0,
    "image": "/images/coxinha-corte.webp",
    "desc": "Six coxinhas to share.",
    "options": []
  },
  {
    "id": "paoqueijo",
    "category": "snacks",
    "name": "Pão de queijo (6)",
    "price": 7.0,
    "image": "/images/paoqueijo.webp",
    "desc": "Brazilian cheese bread.",
    "options": []
  },
  {
    "id": "pastel-queijo",
    "category": "snacks",
    "name": "Cheese pastel",
    "price": 5.0,
    "image": "/images/pastel-queijo.webp",
    "desc": "Crisp fried pastry with cheese.",
    "options": []
  },
  {
    "id": "brigadeiros",
    "category": "sweet",
    "name": "Brigadeiros",
    "price": 6.0,
    "image": "/images/brigadeiros.webp",
    "desc": "A box of chocolate treats.",
    "options": []
  },
  {
    "id": "bolo",
    "category": "sweet",
    "name": "Chocolate cake slice",
    "price": 4.5,
    "image": "/images/bolo.webp",
    "desc": "Chocolate cake with topping.",
    "options": []
  },
  {
    "id": "acai",
    "category": "sweet",
    "name": "Açaí bowl",
    "price": 7.5,
    "image": "/images/acai.webp",
    "desc": "Açaí with banana.",
    "options": []
  },
  {
    "id": "suco",
    "category": "drinks",
    "name": "Fruit juice",
    "price": 4.0,
    "image": "/images/suco.webp",
    "desc": "Ask for today’s flavour.",
    "options": []
  },
  {
    "id": "cola",
    "category": "drinks",
    "name": "Cola",
    "price": 2.2,
    "image": "/images/cola.webp",
    "desc": "Served cold.",
    "options": []
  },
  {
    "id": "agua",
    "category": "drinks",
    "name": "Water",
    "price": 1.5,
    "image": "/images/agua.webp",
    "desc": "Still or sparkling.",
    "options": []
  }
]

const eur = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' })
export function formatEUR(v) {
  return eur.format(v)
}

export function isOpenNow() {
  return true
}
