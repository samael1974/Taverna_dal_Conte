export const sections = ['cucina', 'birre', 'vini', 'distillati', 'te'] as const
export type Section = (typeof sections)[number]
export type Product = {
  id: string
  name: string
  section: Section
  group: string
  price: number | null
  detail?: string
  pickup?: 'birre' | 'vini' | 'te'
}

type Listing = [name: string, price: number | null, detail?: string]
const productList: Product[] = []

function add(section: Section, group: string, listings: Listing[], pickup?: Product['pickup']) {
  for (const [name, price, detail] of listings) {
    const slug = name.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')
    productList.push({ id: `${section}-${group}-${slug}`, section, group, name, price, detail, pickup })
  }
}

add('cucina', 'starts', [
  ['Acciughe Rizzoli', 12], ['Tagliere di salumi e formaggi', 12, '1 persona'],
  ['Tagliere di salumi e formaggi per due', 19, '2 persone'],
])
add('cucina', 'pasta', [
  ['Tortellini di Valeggio', 12, 'Burro e salvia'], ['Tortelli di agnello', 12, 'Burro e salvia'],
  ['Bigoli cacio e pepe', 12],
])
add('cucina', 'meat', [
  ['Polpette di manzo', 13, '12 pz'], ['Pulled Pork', 13, '200 g'],
  ['Arrosticini di pecora', 15, '9 pz'], ['Battuta di manzo “Joseph Niels 1926”', 16],
  ['Costine di maiale alla Guinness', 17], ['Tagliata di manzo', 19], ['Tagliata di pollo', 14],
  ['Spiedone di maiale e pollo', 15], ['Galletto Vallespluga', 16], ['Picanha di agnello', 19.5],
])
add('cucina', 'burger', [
  ['Hamburger vegano', 9], ['Hamburger di pollo', 11], ['Hamburger di manzo', 15],
  ['Hamburger di Black Angus', 15], ['Hamburger di agnello', 15.5],
  ['Tavern’s Burger', 15], ['Double Beef Burger', 20],
  ['Panino Bomba Verde', 7], ['Panino Parma Boss', 7],
])
add('cucina', 'bruschetta', [
  ['Bruschetta Classica', 7, 'Normale'], ['Bruschetta Classica grande', 13],
  ['Bruschetta Delicata', 7, 'Normale'], ['Bruschetta Delicata grande', 13],
  ['Bruschetta Lealidamolì', 8, 'Normale'], ['Bruschetta Lealidamolì grande', 15],
  ['Bruschetta Taverna', 8, 'Normale'], ['Bruschetta Taverna grande', 15],
])
add('cucina', 'fried', [
  ['Mozzarelline', 6, '10 pz'], ['Olive all’ascolana', 6, '10 pz'],
  ['Patatine fritte', 5], ['Patatine buccia', 6], ['Stick di polenta', 6.5],
  ['Pepite di pollo', 6, '8 pz'], ['Hot Jalapeños', 6, '4 pz'],
  ['Alette e coscette di pollo', 7], ['Crispy pollo', 7, '5 pz'],
  ['Frittelline di ricotta e menta', 7], ['Petali di cipolla', 7],
  ['Tortellini fritti di Valeggio', 7], ['Verdure miste pastellate', 7],
])
add('cucina', 'sides', [
  ['Chicken Salad', 12], ['Patate al forno', 4], ['Verdure di stagione al forno', 4],
  ['Insalatina e pomodorini', 4, 'Piccola'], ['Insalatina e pomodorini grande', 7.5],
])
add('cucina', 'kids', [
  ['Pasta corta', 5, '100 g'], ['Hot Dog', 6], ['Polpette di manzo', 8, '7 pz'],
  ['Cotoletta di pollo', 11],
])
add('cucina', 'dessert', [
  ['Salame di cioccolato', 4.5], ['Birramisù', 5], ['Cheesecake', 5],
  ['Tortino al cioccolato caramellato', 6], ['Tortino al cioccolato fondente', 6],
  ['Torta delle Rose di nonna Ada', 6], ['Gelato fiordilatte', 2.5, '1 pallina'],
  ['Gelato fiordilatte, 2 palline', 4.5], ['Gelato fiordilatte, 3 palline', 6],
])
add('cucina', 'soft', [
  ['Acqua naturale o frizzante', 3, '75 cl'], ['Acqua naturale o frizzante in lattina', 1.5, '33 cl'],
  ['Coca-Cola o Coca-Cola Zero', 3], ['Cedrata Tassoni', 3], ['Lemonsoda', 3],
  ['Tonica Schweppes', 3], ['Succo ACE', 3], ['Caffè', 2], ['Cappuccino', 2.5],
  ['Caffè decaffeinato', 2.5], ['Caffè d’orzo', 2.5], ['Caffè ginseng', 2.5],
])
add('birre', 'draft', [
  ['Andechs Hell', 3, '20 cl · 4,8%'], ['Andechs Doppelbock Dunkel', 4, '20 cl · 7,1%'],
  ['Andechs Weissbier', 3.5, '30 cl · 5,5%'], ['Allgäuer Zwickel', 3.5, '30 cl · 5,3%'],
  ['Guinness', 4, '28 cl · 4,2%'],
])
add('birre', 'bottles', [
  ['Andechs Birra Analcolica', 6.5, '50 cl · Weizen'], ['Põhjala Prenzlauer Berg', 6.5, '33 cl · Berliner Weisse'],
  ['De La Senne Taras Boulba', 6.5, '33 cl · Belgian Pale Ale'],
  ['Acme Krudelia', 6.5, '33 cl · Weiss'], ['Acme Spitze', 6.5, '33 cl · Kölsch'],
  ['Acme Panama', 6.5, '33 cl · IPA'], ['Brewfist Nina', 6.5, '33 cl · Pils'],
  ['Brewfist Jale', 6.5, '33 cl · Extra Special Bitter'], ['Lambrate Robb de Matt', 6.5, '33 cl'],
  ['Blanche de Namur', 6.5, '33 cl · Blanche'], ['Brewski Blackpac', 7.5, '33 cl · Imperial Stout'],
  ['Brewski Nibs', 8, '33 cl · Imperial Chocolate Stout'], ['Brewski Night Pusher', 7, '33 cl'],
  ['Boon Oude Geuze VAT 91', 15, '37,5 cl · Geuze'], ['Boon Oude Geuze VAT 92', 15, '37,5 cl · Geuze'],
  ['Boon Framboise', 12, '37,5 cl'], ['Burning Sky Choose Any Memory', 30, '75 cl · Raspberry Saison'],
], 'birre')
add('vini', 'glass', [
  ['Prosecco Extra Dry · Bellenda', 3.5, '10 cl'], ['Champagne al calice', 9, '10 cl'],
  ['Custoza “Mael” · Corte Gardoni', 3.5, '10 cl'], ['Manto · Rocca di Savio', 3.5, '10 cl'],
  ['Valpolicella Classico · Begali', 3.5, '10 cl'], ['Rosso di Corte · Corte Gardoni', 4, '10 cl'],
])
add('vini', 'localWine', [
  ['Manto · Rocca di Savio', 17, '2025 · Chardonnay'], ['Custoza “Mael” · Corte Gardoni', 18, '2024'],
], 'vini')
add('vini', 'sparkling', [
  ['Brut 1er Cru · Rochet-Bocart', 60, 'Champagne'],
], 'vini')
add('vini', 'riesling', [
  ['Gönnheimer · Gunderloch', 25, '2022'], ['Trocken · Gunderloch', 27, '2022'],
], 'vini')
add('vini', 'white', [
  ['Verdicchio Castelli di Jesi Superiore “Domine”', 19, '2020'],
], 'vini')
add('vini', 'red', [
  ['Dogliani “Sorì San Martino” · Boschis Francesco', 25, '2020'],
  ['Nebbiolo · Piercarlo Culasso', 25, '2024'],
], 'vini')
add('vini', 'sweetWine', [
  ['Moscato d’Asti · Massolino', 18, '2023'], ['Brachetto “Petali di rose” · Scagliola', 18, '2022'],
  ['Tokaji Late Harvest · Royal Tokaji', 25, '2019'],
], 'vini')
add('distillati', 'whisky', [
  ['Bladnoch Samsara', 10, '46,7% · Lowlands'], ['Clydeside Stobcross', 7, '46% · Lowlands'],
  ['Glasgow 1770 The Original', 10, '46% · Lowlands'], ['Glasgow 1770 Peated', 10, '46% · Lowlands'],
])
add('distillati', 'rum', [
  ['English Harbour Reserve 10 anni', 6.5, '40% · Antigua'],
  ['The Antigua Distillery Heavy 2012', 8, '66% · Antigua'], ['Plantation XO', 7, '40% · Barbados'],
])
add('distillati', 'liqueurs', [
  ['Chartreuse Verde', 5, '55%'], ['Chartreuse Gialla', 5],
  ['Limoncello', 3, '4 cl'], ['Fireball', 4, '4 cl'], ['Baileys', 4, '4 cl'],
  ['Mozart Dark Chocolate', 4, '4 cl'], ['Mozart White Chocolate', 4, '4 cl'],
])
add('distillati', 'brandy', [
  ['Gran Duque de Alba', 5], ['Lepanto', 6], ['Ximénez-Spínola', 10],
  ['Luis Felipe Gran Reserva', 15], ['Ararat', 15], ['Segnana Gentile', 3], ['Sarpa Barrique di Poli', 4],
])
add('te', 'tea', [
  ['Jasmine Chung Feng', 4.5, 'Cina'], ['Xia Zhou Bi Feng', 6, 'Cina'],
  ['Pai Mu Tan', 4.5, 'Cina'], ['Tie Kuan Yin', 4.5, 'Cina'], ['Sunon', 4.5, 'Cina'],
  ['Ginger Hot', null], ['Rosa d’Inverno', null], ['Himalaya', null],
], 'te')
add('te', 'infusion', [
  ['Arancio, cannella e vaniglia', 4.5], ['Magia Blu', 4.5], ['Fiore d’Argento', 4.5],
], 'te')

export const products: readonly Product[] = productList
export const official = 'https://tavernadalconte.it'
export const officialMenus: Record<Section, string> = {
  cucina: `${official}/menu/`,
  birre: `${official}/birre-in-bottiglia/`,
  vini: `${official}/carta-vini/`,
  distillati: `${official}/liquori/`,
  te: `${official}/te-infusi-e-tisane/`,
}
export const phone = '+390376800660'
export const whatsapp = 'https://wa.me/393295412945'
export const booking = `${official}/prenotazioni/`
export const facebook = 'https://www.facebook.com/TavernadalConte'
export const directions = 'https://www.google.com/maps/dir/?api=1&destination=Taverna%20Dal%20Conte%2C%20Via%20Belvedere%201%2C%20Monzambano'
