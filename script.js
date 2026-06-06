/**
 * ════════════════════════════════════════════════════
 *  VOYAGER 2.0 — script.js
 *  Full-featured Travel Itinerary Planner
 *  No backend · No API keys · Pure JS ES6+
 * ════════════════════════════════════════════════════
 */
'use strict';

/* ═══════════════════════ CONSTANTS / DATA ═══════════════════ */

/** All known destinations with lat/lng for maps */
const DESTINATION_DB = [
  // India
  { name:'Goa', state:'Goa', lat:15.2993, lng:74.1240, emoji:'🌊', tag:'Beach', style:['solo','romantic','family'], budget:'mid', desc:'Sun, sand, and seafood on India\'s vibrant coast.', bestTime:'Nov–Feb', avgCost:15000, rating:4.7 },
  { name:'Manali', state:'Himachal Pradesh', lat:32.2432, lng:77.1892, emoji:'🏔', tag:'Mountains', style:['adventure','romantic','solo'], budget:'mid', desc:'Snow peaks, river camps and the dramatic Rohtang Pass.', bestTime:'May–Sep', avgCost:18000, rating:4.8 },
  { name:'Jaipur', state:'Rajasthan', lat:26.9124, lng:75.7873, emoji:'🏰', tag:'Heritage', style:['family','luxury','romantic'], budget:'mid', desc:'Pink City with majestic forts, palaces and spice markets.', bestTime:'Oct–Mar', avgCost:14000, rating:4.6 },
  { name:'Rishikesh', state:'Uttarakhand', lat:30.0869, lng:78.2676, emoji:'🏞', tag:'Adventure', style:['adventure','solo'], budget:'budget', desc:'Rafting, bungee, yoga and the sacred Ganges.', bestTime:'Mar–Jun', avgCost:7000, rating:4.5 },
  { name:'Hampi', state:'Karnataka', lat:15.3350, lng:76.4600, emoji:'🏛', tag:'Heritage', style:['solo','adventure'], budget:'budget', desc:'Ancient Vijayanagara ruins on a lunar boulder landscape.', bestTime:'Oct–Feb', avgCost:6000, rating:4.6 },
  { name:'Andaman', state:'Islands', lat:11.7401, lng:92.6586, emoji:'🏝', tag:'Island', style:['romantic','family','luxury'], budget:'mid', desc:'Crystal waters, coral reefs and pristine white beaches.', bestTime:'Nov–Apr', avgCost:25000, rating:4.8 },
  { name:'Udaipur', state:'Rajasthan', lat:24.5854, lng:73.7125, emoji:'👑', tag:'Luxury', style:['luxury','romantic'], budget:'luxury', desc:'City of Lakes — palace hotels and royal sunsets.', bestTime:'Oct–Mar', avgCost:35000, rating:4.9 },
  { name:'Varanasi', state:'Uttar Pradesh', lat:25.3176, lng:82.9739, emoji:'🕯', tag:'Spiritual', style:['solo','family'], budget:'budget', desc:'The oldest living city — Ganga ghats and ancient temples.', bestTime:'Oct–Mar', avgCost:8000, rating:4.5 },
  { name:'Munnar', state:'Kerala', lat:10.0889, lng:77.0595, emoji:'🍃', tag:'Nature', style:['romantic','family'], budget:'mid', desc:'Rolling tea gardens and spice estates in the Western Ghats.', bestTime:'Sep–Mar', avgCost:12000, rating:4.7 },
  { name:'Mcleod Ganj', state:'Himachal Pradesh', lat:32.2424, lng:76.3234, emoji:'🕌', tag:'Culture', style:['solo','adventure'], budget:'budget', desc:'Tibetan culture, momos and mountain serenity.', bestTime:'Mar–Jun', avgCost:7500, rating:4.5 },
  { name:'Varkala', state:'Kerala', lat:8.7379, lng:76.7163, emoji:'🏖', tag:'Beach', style:['solo','romantic'], budget:'budget', desc:'Dramatic cliffside beaches with Ayurvedic healing.', bestTime:'Oct–Feb', avgCost:9000, rating:4.6 },
  { name:'Coorg', state:'Karnataka', lat:12.4244, lng:75.7382, emoji:'🌿', tag:'Nature', style:['romantic','family'], budget:'budget', desc:'Coffee plantations and misty hills — nature\'s own spa.', bestTime:'Oct–Mar', avgCost:9500, rating:4.7 },
  { name:'Leh Ladakh', state:'J&K', lat:34.1526, lng:77.5771, emoji:'🏔', tag:'Adventure', style:['adventure','solo'], budget:'mid', desc:'High-altitude desert, monasteries and the world\'s highest roads.', bestTime:'Jun–Sep', avgCost:22000, rating:4.9 },
  { name:'Ranthambore', state:'Rajasthan', lat:26.0173, lng:76.5026, emoji:'🐯', tag:'Wildlife', style:['family','luxury'], budget:'luxury', desc:'Tiger safaris in a dramatic fortress landscape.', bestTime:'Oct–Jun', avgCost:30000, rating:4.7 },
  { name:'Kerala Backwaters', state:'Kerala', lat:9.4981, lng:76.3388, emoji:'🛶', tag:'Wellness', style:['romantic','luxury','family'], budget:'luxury', desc:'Houseboat cruises through serene backwaters.', bestTime:'Sep–Mar', avgCost:28000, rating:4.8 },
  // International
  { name:'Maldives', state:'Island Nation', lat:3.2028, lng:73.2207, emoji:'🌴', tag:'Island', style:['romantic','luxury'], budget:'luxury', desc:'Overwater bungalows and unparalleled marine beauty.', bestTime:'Nov–Apr', avgCost:80000, rating:5.0 },
  { name:'Dubai', state:'UAE', lat:25.2048, lng:55.2708, emoji:'🏙', tag:'Urban Luxury', style:['luxury','business','family'], budget:'luxury', desc:'Iconic skyline, world-class shopping, desert safaris.', bestTime:'Nov–Mar', avgCost:60000, rating:4.8 },
  { name:'Bali', state:'Indonesia', lat:-8.3405, lng:115.0920, emoji:'🌺', tag:'Culture', style:['solo','romantic','family'], budget:'mid', desc:'Spiritual rice terraces, surf and vibrant nightlife.', bestTime:'Apr–Sep', avgCost:35000, rating:4.9 },
];

/** Activity templates by travel style */
const ACTIVITIES = {
  adventure:[
    {t:'06:00 AM',i:'🏕',n:'Sunrise Trek',d:'Guided hike to a scenic viewpoint or glacier.',c:400,tags:['Trekking','Nature']},
    {t:'09:00 AM',i:'🍳',n:'Campfire Breakfast',d:'High-energy trail breakfast at base camp.',c:250,tags:['Food']},
    {t:'11:00 AM',i:'🧗',n:'Rock Climbing',d:'Rappelling and climbing with certified guides.',c:900,tags:['Extreme','Guided']},
    {t:'01:00 PM',i:'🥪',n:'Packed Trail Lunch',d:'Lunch amid nature with a valley view.',c:200,tags:['Food']},
    {t:'03:00 PM',i:'🚵',n:'Mountain Biking / Kayaking',d:'Adrenaline sport in the wilderness.',c:700,tags:['Sport','Adventure']},
    {t:'05:30 PM',i:'🏊',n:'River / Lake Swim',d:'Cool off in natural freshwater.',c:100,tags:['Nature','Free']},
    {t:'07:00 PM',i:'🌅',n:'Sunset at Summit',d:'Golden hour panorama from the peak.',c:0,tags:['Scenic','Free']},
    {t:'08:30 PM',i:'🔥',n:'Bonfire Dinner',d:'Barbeque and stargazing in the open.',c:500,tags:['Food','Social']},
  ],
  family:[
    {t:'07:30 AM',i:'🍽',n:'Hotel Breakfast Buffet',d:'Family breakfast with local and continental options.',c:800,tags:['Food']},
    {t:'09:30 AM',i:'🏰',n:'Heritage Site / Museum',d:'Guided tour of a fort, palace or science museum.',c:600,tags:['Culture','Kids']},
    {t:'12:30 PM',i:'🍛',n:'Family Restaurant Lunch',d:'Multi-cuisine lunch at a family-friendly restaurant.',c:1500,tags:['Food']},
    {t:'02:30 PM',i:'🎡',n:'Theme Park / Water Park',d:'Afternoon of rides and splash zones.',c:1200,tags:['Fun','Kids']},
    {t:'05:00 PM',i:'🛍',n:'Local Market Shopping',d:'Souvenirs, handicrafts and street snacks.',c:1000,tags:['Shopping']},
    {t:'07:00 PM',i:'🎭',n:'Cultural Show',d:'Folk dance or puppet show performance.',c:700,tags:['Culture','Entertainment']},
    {t:'09:00 PM',i:'🍦',n:'Dessert Walk',d:'Stroll with local sweets and ice creams.',c:300,tags:['Food']},
  ],
  solo:[
    {t:'07:00 AM',i:'☕',n:'Local Café Morning',d:'Explore a neighbourhood café, journal and plan.',c:200,tags:['Relaxing']},
    {t:'09:00 AM',i:'🏛',n:'Museum / Art Gallery',d:'Independent exploration at your own pace.',c:300,tags:['Culture']},
    {t:'12:00 PM',i:'🥗',n:'Street Food Lunch',d:'Sample the best local street food at a market.',c:250,tags:['Food','Local']},
    {t:'02:00 PM',i:'🚶',n:'Old Town Walk',d:'Wander historic lanes and discover hidden gems.',c:0,tags:['Exploration','Free']},
    {t:'04:30 PM',i:'📸',n:'Photography Session',d:'Capture the essence of the destination.',c:0,tags:['Creative','Free']},
    {t:'06:30 PM',i:'🍺',n:'Rooftop Sundowner',d:'Local craft beer or cocktail with a view.',c:600,tags:['Social']},
    {t:'09:00 PM',i:'🎸',n:'Live Music Night',d:'Attend a gig, open mic or local concert.',c:400,tags:['Nightlife']},
  ],
  luxury:[
    {t:'08:00 AM',i:'🥐',n:'Gourmet In-Room Breakfast',d:'Chef-curated breakfast served in your suite.',c:1800,tags:['Fine Dining']},
    {t:'10:00 AM',i:'🧖',n:'Signature Spa Session',d:'Full-body massage and hydrotherapy treatment.',c:3500,tags:['Wellness']},
    {t:'12:30 PM',i:'🍾',n:'Fine Dining Lunch',d:'Award-winning restaurant with curated wine pairing.',c:4000,tags:['Fine Dining']},
    {t:'03:00 PM',i:'🚁',n:'Helicopter Sightseeing',d:'Private aerial tour of the destination.',c:9000,tags:['Exclusive','Scenic']},
    {t:'06:00 PM',i:'🛥',n:'Sunset Yacht Cruise',d:'Private boat with champagne and canapés.',c:5000,tags:['Exclusive']},
    {t:'08:30 PM',i:'🥩',n:'Chef\'s Table Dinner',d:'Exclusive tasting menu by resident chef.',c:6000,tags:['Fine Dining']},
    {t:'11:00 PM',i:'🎰',n:'Premium Lounge / Casino',d:'Exclusive evening entertainment.',c:2500,tags:['Nightlife']},
  ],
  business:[
    {t:'06:30 AM',i:'🏃',n:'Hotel Gym / Morning Run',d:'Energise before a full day of meetings.',c:0,tags:['Fitness']},
    {t:'07:30 AM',i:'🥐',n:'Working Breakfast',d:'Continental breakfast with email catch-up.',c:700,tags:['Food']},
    {t:'09:00 AM',i:'💼',n:'Conference / Meetings',d:'Full-day business sessions at the venue.',c:0,tags:['Work']},
    {t:'01:00 PM',i:'🍱',n:'Business Lunch',d:'Client lunch at premium dining.',c:2000,tags:['Food','Networking']},
    {t:'03:00 PM',i:'📊',n:'Workshops / Networking',d:'Afternoon sessions and industry mixers.',c:0,tags:['Work']},
    {t:'06:00 PM',i:'🤝',n:'Cocktail Hour',d:'Evening mixer at hotel bar.',c:1500,tags:['Networking']},
    {t:'08:30 PM',i:'🍽',n:'Team / Client Dinner',d:'Dinner at a premium restaurant.',c:2500,tags:['Food']},
  ],
  romantic:[
    {t:'08:00 AM',i:'🌹',n:'Breakfast in Bed',d:'Room service with fresh fruits, pastries & coffee.',c:1200,tags:['Couples']},
    {t:'10:30 AM',i:'🛶',n:'Couples Boat Ride',d:'Peaceful water ride at a lake or river.',c:800,tags:['Couples']},
    {t:'12:30 PM',i:'🍝',n:'Candlelit Lunch',d:'Intimate lunch at a scenic restaurant.',c:2000,tags:['Fine Dining','Couples']},
    {t:'03:00 PM',i:'🏖',n:'Beach / Garden Stroll',d:'Explore hand-in-hand at leisure.',c:0,tags:['Relaxing','Free']},
    {t:'05:30 PM',i:'🧴',n:'Couples Spa',d:'Side-by-side aromatherapy massage.',c:3000,tags:['Wellness','Couples']},
    {t:'07:30 PM',i:'🌅',n:'Sunset Viewpoint',d:'Watch the golden hour together.',c:0,tags:['Scenic','Free']},
    {t:'09:00 PM',i:'🍷',n:'Private Dinner',d:'Private rooftop or beach dinner by candlelight.',c:4000,tags:['Couples','Fine Dining']},
  ],
};

/** Hotel configs per hotel type */
const HOTEL_CONFIG = {
  hostel:   { ppn: 600,  label: 'Hostel / Dorm',   emoji: '🛏', stars: 1 },
  budget:   { ppn: 1400, label: 'Budget Hotel',     emoji: '🏩', stars: 2 },
  standard: { ppn: 3500, label: 'Standard Hotel',   emoji: '🏨', stars: 3 },
  deluxe:   { ppn: 8000, label: 'Deluxe Hotel',     emoji: '🏩', stars: 4 },
  luxury:   { ppn: 20000,label: 'Luxury Resort',    emoji: '🏰', stars: 5 },
  villa:    { ppn: 8000, label: 'Villa / Airbnb',   emoji: '🏡', stars: 4 },
};

/** Transport cost (one way, per person) */
const TRANSPORT_COST = {
  flight: 8000, train: 1500, bus: 800, car: 1500, bike: 400, cruise: 15000,
};

/** Hotel recommendations per type */
const HOTEL_RECS = {
  hostel: [
    { name:'The Backpacker Hub', emoji:'🛏', stars:1, features:['Social Lounge','Free WiFi','Lockers','Events'], price:'₹500–800/night', badge:'Best Value' },
    { name:'Zostel Chain',        emoji:'🏕', stars:1, features:['Rooftop','Community Kitchen','Tours','Beds'], price:'₹450–750/night', badge:'Most Popular' },
    { name:'Moustache Hostel',    emoji:'🎒', stars:1, features:['Bar','Social Events','Private Rooms','WiFi'], price:'₹550–900/night', badge:'Traveller Fav' },
  ],
  budget: [
    { name:'OYO Premium',       emoji:'🏩', stars:2, features:['AC Room','TV','WiFi','24x7 Support'], price:'₹900–1800/night', badge:'Smart Value' },
    { name:'Treebo Select',     emoji:'🏨', stars:2, features:['Clean Rooms','Breakfast','WiFi'], price:'₹1000–2000/night', badge:'Reliable' },
    { name:'FabHotel Express',  emoji:'🏪', stars:2, features:['AC','Parking','Café'], price:'₹800–1600/night', badge:'Budget Pick' },
  ],
  standard: [
    { name:'Lemon Tree Hotels',   emoji:'🍋', stars:3, features:['Pool','Gym','Restaurant','Spa','WiFi'], price:'₹2500–5000/night', badge:'Editor\'s Choice' },
    { name:'The Fern Hotels',     emoji:'🌿', stars:3, features:['Eco-friendly','Pool','Restaurant','Bar'], price:'₹2800–5500/night', badge:'Eco Certified' },
    { name:'Radisson Blu Select', emoji:'🔵', stars:3, features:['Pool','Gym','3 Restaurants','Spa'], price:'₹3000–6000/night', badge:'Premium 3★' },
  ],
  deluxe: [
    { name:'JW Marriott',      emoji:'⭐', stars:4, features:['2 Pools','Multiple Restaurants','Spa','Concierge','Valet'], price:'₹6000–14000/night', badge:'Luxe Pick' },
    { name:'The Lalit Hotels', emoji:'🌟', stars:4, features:['Heritage Wing','Pool','Spa','Bar','Fine Dining'], price:'₹5500–12000/night', badge:'Heritage Luxury' },
    { name:'Hyatt Regency',    emoji:'🔷', stars:4, features:['Rooftop Pool','Gym','Club Lounge','3 Restaurants'], price:'₹7000–15000/night', badge:'Business Fav' },
  ],
  luxury: [
    { name:'The Oberoi Group',   emoji:'🏰', stars:5, features:['Butler','Private Pool','Spa','Fine Dining','Helipad'], price:'₹20000–60000/night', badge:'#1 Luxury' },
    { name:'Taj Hotels & Palaces',emoji:'👑',stars:5, features:['Heritage','Pool','Jiva Spa','Multiple Venues'], price:'₹18000–50000/night', badge:'Iconic Brand' },
    { name:'The Leela Palace',   emoji:'💎', stars:5, features:['Royal Experience','Spa','Rooftop Pool','Suites'], price:'₹22000–70000/night', badge:'World Class' },
  ],
  villa: [
    { name:'Private Sea-view Villa',    emoji:'🌊', stars:4, features:['Private Pool','Chef','Sea View','3 BHK'], price:'₹8000–20000/night', badge:'Exclusive' },
    { name:'Plantation Heritage Stay',  emoji:'🌿', stars:4, features:['Farm Fresh','Plantation Walk','Cooking Class'], price:'₹5000–15000/night', badge:'Unique Stay' },
    { name:'Mountain Chalet Airbnb',    emoji:'🏔', stars:4, features:['Fireplace','Mountain View','Kitchen','Jacuzzi'], price:'₹4000–12000/night', badge:'Cosy Escape' },
  ],
};

/** Simulated weather per destination */
const WEATHER_DB = {
  'Goa':             { icon:'🌤', temp:30, cond:'Partly Cloudy', humidity:75, wind:14, best:'Evening' },
  'Manali':          { icon:'❄', temp:8,  cond:'Snow/Cold',     humidity:55, wind:22, best:'Afternoon' },
  'Jaipur':          { icon:'☀', temp:35, cond:'Sunny & Hot',   humidity:30, wind:10, best:'Morning' },
  'Rishikesh':       { icon:'🌥', temp:25, cond:'Mild & Breezy', humidity:60, wind:18, best:'Morning' },
  'Andaman':         { icon:'🌊', temp:28, cond:'Tropical',      humidity:80, wind:15, best:'All Day' },
  'Udaipur':         { icon:'☀', temp:32, cond:'Sunny',          humidity:35, wind:8,  best:'Sunset' },
  'Leh Ladakh':      { icon:'🌨', temp:5,  cond:'Cold & Clear',  humidity:20, wind:30, best:'Noon' },
  'Maldives':        { icon:'🌴', temp:29, cond:'Tropical',      humidity:82, wind:12, best:'Morning' },
  'Bali':            { icon:'🌺', temp:27, cond:'Humid & Warm',  humidity:78, wind:10, best:'Morning' },
  'Dubai':           { icon:'☀', temp:38, cond:'Hot & Sunny',   humidity:45, wind:8,  best:'Evening' },
};

/** Packing lists by travel style */
const PACKING_LISTS = {
  essentials: [
    {n:'Passport / ID',imp:true},{n:'Visa / Permits',imp:true},{n:'Travel Insurance Docs',imp:true},
    {n:'Emergency Cash (₹)',imp:true},{n:'Credit / Debit Cards',imp:true},{n:'Hotel Booking Printouts',imp:false},
    {n:'Tickets (flight/train/bus)',imp:true},{n:'Itinerary Copy',imp:false},
  ],
  clothing: [
    {n:'T-shirts / Tops',imp:false},{n:'Trousers / Jeans',imp:false},{n:'Innerwear',imp:true},
    {n:'Socks',imp:false},{n:'Comfortable Walking Shoes',imp:true},{n:'Formal Outfit',imp:false},
    {n:'Rain Jacket / Windcheater',imp:false},{n:'Swimwear',imp:false},
  ],
  toiletries: [
    {n:'Toothbrush & Paste',imp:true},{n:'Shampoo & Conditioner',imp:false},{n:'Soap / Body Wash',imp:false},
    {n:'Deodorant',imp:false},{n:'Sunscreen (SPF 50+)',imp:true},{n:'Moisturiser',imp:false},
    {n:'Razor / Shaving Kit',imp:false},{n:'Sanitary Products',imp:false},
  ],
  electronics: [
    {n:'Phone & Charger',imp:true},{n:'Power Bank (10000mAh+)',imp:true},{n:'Universal Adapter',imp:false},
    {n:'Earphones / Headphones',imp:false},{n:'Camera + Memory Cards',imp:false},{n:'Laptop / Tablet',imp:false},
  ],
  health: [
    {n:'Personal Medications',imp:true},{n:'First Aid Kit',imp:true},{n:'Pain Reliever',imp:false},
    {n:'Antacid / ORS Sachets',imp:false},{n:'Insect Repellent',imp:false},{n:'Motion Sickness Pills',imp:false},
  ],
  adventure: [
    {n:'Trekking Boots',imp:true},{n:'Trekking Poles',imp:false},{n:'Headlamp + Batteries',imp:true},
    {n:'Waterproof Backpack',imp:true},{n:'Quick-Dry Towel',imp:false},{n:'Sleeping Bag',imp:false},
  ],
  family: [
    {n:'Kids\' Snacks',imp:true},{n:'Baby Wipes',imp:false},{n:'Kids\' Entertainment Tablet',imp:false},
    {n:'Stroller / Carrier',imp:false},{n:'Favourite Toy / Comfort Item',imp:false},{n:'Kids\' Sunscreen',imp:true},
  ],
  luxury: [
    {n:'Formal Wear',imp:true},{n:'Evening Gown / Suit',imp:false},{n:'Designer Accessories',imp:false},
    {n:'Perfume',imp:false},{n:'Jewellery Case',imp:false},{n:'Loafers / Heels',imp:false},
  ],
  romantic: [
    {n:'Couple Outfits',imp:false},{n:'Scented Candles',imp:false},{n:'Love Notes',imp:false},
    {n:'Partner\'s Favourite Snacks',imp:false},{n:'Couples\' Game Cards',imp:false},{n:'Anniversary Gift',imp:false},
  ],
};

/** Expense category colours */
const EXP_COLORS = {
  food:'#e07b40', transport:'#4fa3c8', hotel:'#d4a850',
  activity:'#50c878', shopping:'#c85090', misc:'#9a8f7a',
};
const EXP_ICONS = { food:'🍽', transport:'🚗', hotel:'🏨', activity:'🎯', shopping:'🛍', misc:'📦' };

/* ═══════════════════════ APP STATE ═══════════════════════ */
let STATE = {
  formData: null,
  itinerary: [],
  totalCost: 0,
  hotelCost: 0,
  transportCost: 0,
  expenses: [],
  packingItems: {},
  destInfo: null,
  leafletMap: null,
  mapMarkers: [],
  currentRecTab: 'budget',
  currentRecStyle: 'all',
};

/* ═══════════════════════ HELPERS ═══════════════════════ */
const $  = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);
const fmt = n => '₹' + Number(n).toLocaleString('en-IN');
const fmtDate = (str, add = 0) => {
  const d = new Date(str); d.setDate(d.getDate() + add);
  return d.toLocaleDateString('en-IN', { weekday:'short', day:'2-digit', month:'short', year:'numeric' });
};
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

/* ═══════════════════════ PAGE LOADER ═══════════════════════ */
window.addEventListener('load', () => {
  setTimeout(() => $('pageLoader').classList.add('done'), 1800);
});

/* ═══════════════════════ HERO CANVAS PARTICLES ═══════════ */
(function initParticles() {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  $('heroCanvas').appendChild(canvas);
  let W, H, particles = [];

  const resize = () => {
    W = canvas.width = $('hero').offsetWidth;
    H = canvas.height = $('hero').offsetHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.r = Math.random() * 1.5 + 0.3;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.alpha = Math.random() * 0.5 + 0.1;
      this.color = Math.random() > 0.5 ? '#d4a850' : '#4fa3c8';
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color; ctx.globalAlpha = this.alpha; ctx.fill();
    }
  }

  for (let i = 0; i < 120; i++) particles.push(new Particle());

  const animate = () => {
    ctx.clearRect(0, 0, W, H);
    // Draw connections
    particles.forEach((p, i) => {
      particles.slice(i + 1).forEach(q => {
        const dx = p.x - q.x, dy = p.y - q.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = '#d4a850';
          ctx.globalAlpha = (1 - dist / 100) * 0.08;
          ctx.lineWidth = 0.5; ctx.stroke();
        }
      });
      p.update(); p.draw();
    });
    requestAnimationFrame(animate);
  };
  animate();
})();

/* ═══════════════════════ HEADER SCROLL ═══════════════════ */
window.addEventListener('scroll', () => {
  const h = $('siteHeader');
  h.style.boxShadow = window.scrollY > 10 ? '0 4px 32px rgba(0,0,0,.35)' : 'none';
  // Highlight active nav
  $$('.nav-link').forEach(a => {
    const sec = document.querySelector(a.getAttribute('href'));
    if (sec) {
      const r = sec.getBoundingClientRect();
      a.classList.toggle('active', r.top <= 80 && r.bottom >= 80);
    }
  });
}, { passive: true });

/* ════════════ MOBILE NAV ════════════ */
$('navBurger').addEventListener('click', () => {
  $('mainNav').classList.toggle('open');
});
$$('.nav-link').forEach(a => a.addEventListener('click', () => {
  $('mainNav').classList.remove('open');
}));

/* ════════════ THEME TOGGLE ════════════ */
const applyTheme = t => {
  document.documentElement.setAttribute('data-theme', t);
  $('themeToggle').textContent = t === 'dark' ? '☀' : '🌙';
  localStorage.setItem('vg-theme', t);
};
$('themeToggle').addEventListener('click', () => {
  applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});
applyTheme(localStorage.getItem('vg-theme') || 'dark');

/* ════════════ DESTINATION AUTOCOMPLETE ════════════ */
const fDest = $('fDest'), suggestDrop = $('suggestDrop');
fDest.addEventListener('input', () => {
  const q = fDest.value.trim().toLowerCase();
  if (q.length < 2) { suggestDrop.classList.remove('open'); return; }
  const matches = DESTINATION_DB.filter(d => d.name.toLowerCase().includes(q) || d.state.toLowerCase().includes(q)).slice(0, 6);
  if (!matches.length) { suggestDrop.classList.remove('open'); return; }
  suggestDrop.innerHTML = matches.map(d =>
    `<div class="suggest-item" data-name="${d.name}">
      <span>${d.emoji}</span>
      <span><strong>${d.name}</strong> <span style="color:var(--txt2);font-size:.78rem">${d.state}</span></span>
      <span style="margin-left:auto;font-size:.7rem;color:var(--gold)">${d.tag}</span>
    </div>`
  ).join('');
  suggestDrop.classList.add('open');
  suggestDrop.querySelectorAll('.suggest-item').forEach(el => {
    el.addEventListener('click', () => {
      fDest.value = el.dataset.name;
      suggestDrop.classList.remove('open');
    });
  });
});
document.addEventListener('click', e => {
  if (!e.target.closest('.input-suggest-wrap')) suggestDrop.classList.remove('open');
});

/* ════════════ RADIO CARD SELECTION ════════════ */
function initRadioCards(gridId, cls) {
  const grid = $(gridId);
  if (!grid) return;
  grid.querySelectorAll('label').forEach(card => {
    card.addEventListener('click', () => {
      grid.querySelectorAll('label').forEach(c => c.classList.remove('sel'));
      card.classList.add('sel');
    });
  });
}
initRadioCards('styleGrid', 'sel');
initRadioCards('modeGrid', 'sel');
initRadioCards('hotelGrid', 'sel');

/* ════════════ FORM VALIDATION ════════════ */
const setErr = (id, msg) => {
  const e = $(`e-${id}`), inp = $(id) || document.querySelector(`[name="${id}"]`);
  if (e) e.textContent = msg;
  if ($(id)) $(id).classList.toggle('inv', !!msg);
};
const clearErrs = () => {
  ['fName','fDest','fDate','fDays','fBudget','fTravellers','tStyle','tMode','hType']
    .forEach(id => setErr(id, ''));
};

const validateForm = () => {
  clearErrs();
  let ok = true;
  const v = {
    name:       $('fName').value.trim(),
    dest:       $('fDest').value.trim(),
    date:       $('fDate').value,
    days:       parseInt($('fDays').value),
    budget:     parseFloat($('fBudget').value),
    travellers: parseInt($('fTravellers').value) || 1,
    style:      document.querySelector('input[name="tStyle"]:checked')?.value || '',
    mode:       document.querySelector('input[name="tMode"]:checked')?.value  || '',
    hotel:      document.querySelector('input[name="hType"]:checked')?.value  || '',
  };
  if (v.name.length < 2)    { setErr('fName','Enter your full name.'); ok=false; }
  if (!v.dest)               { setErr('fDest','Enter a destination.'); ok=false; }
  if (!v.date)               { setErr('fDate','Pick a start date.'); ok=false; }
  if (!v.days || v.days < 1){ setErr('fDays','At least 1 day required.'); ok=false; }
  if (v.days > 30)           { setErr('fDays','Max 30 days.'); ok=false; }
  if (!v.budget || v.budget < 1){ setErr('fBudget','Enter a valid budget.'); ok=false; }
  if (!v.travellers || v.travellers < 1){ setErr('fTravellers','At least 1 traveller.'); ok=false; }
  if (!v.style)              { setErr('tStyle','Choose a travel style.'); ok=false; }
  if (!v.mode)               { setErr('tMode','Choose a travel mode.'); ok=false; }
  if (!v.hotel)              { setErr('hType','Choose hotel type.'); ok=false; }
  return ok ? v : null;
};

/* ════════════ ITINERARY GENERATOR ════════════ */
const generateItinerary = (v) => {
  const tmpl = ACTIVITIES[v.style];
  return Array.from({ length: v.days }, (_, i) => {
    const base = (i * 3) % tmpl.length;
    const acts = Array.from({ length: 5 }, (__, j) => tmpl[(base + j) % tmpl.length]);
    return {
      day: i + 1,
      date: fmtDate(v.date, i),
      acts,
      dayTotal: acts.reduce((s, a) => s + a.c, 0),
      mode: v.mode,
      weather: getWeather(v.dest),
    };
  });
};

const getWeather = dest => {
  const w = WEATHER_DB[dest];
  if (w) return w;
  // Generic fallback
  return { icon:'🌤', temp:28, cond:'Pleasant', humidity:65, wind:12, best:'Morning' };
};

/* ════════════ COST CALCULATOR ════════════ */
const calcCosts = (v) => {
  const hCost  = HOTEL_CONFIG[v.hotel].ppn * v.days * v.travellers;
  const tCost  = TRANSPORT_COST[v.mode] * v.travellers * 2; // round-trip
  const actCost = 0; // already inside itinerary
  // Estimate activity cost from template
  const tmpl = ACTIVITIES[v.style];
  const avgDayCost = tmpl.reduce((s, a) => s + a.c, 0) / tmpl.length * 5;
  const itinCost = avgDayCost * v.days * v.travellers;
  const total = hCost + tCost + itinCost;
  return { total: Math.round(total), hCost, tCost, itinCost: Math.round(itinCost) };
};

/* ════════════ MAIN GENERATE HANDLER ════════════ */
$('plannerForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const v = validateForm();
  if (!v) return;

  // Loading state
  const btn = $('generateBtn');
  btn.classList.add('loading');
  btn.disabled = true;
  $('btnText').textContent = 'Generating…';

  await new Promise(r => setTimeout(r, 900));

  // Build state
  STATE.formData = v;
  STATE.itinerary = generateItinerary(v);
  const costs = calcCosts(v);
  STATE.totalCost = costs.total;
  STATE.hotelCost = costs.hCost;
  STATE.transportCost = costs.tCost;
  STATE.destInfo = DESTINATION_DB.find(d => d.name.toLowerCase() === v.dest.toLowerCase()) || null;

  // Render all sections
  renderMap(v, STATE.destInfo);
  renderDashboard(v, costs);
  renderHotelSection(v);
  renderPacking(v);
  renderExpenses(v);
  showWeatherWidget(v.dest);
  renderRecommendations(STATE.currentRecTab, STATE.currentRecStyle);

  // Show sections
  ['map-section','dashboard','hotels-section','packing','expenses']
    .forEach(id => $(id).style.display = '');

  // Save to localStorage
  saveState();

  btn.classList.remove('loading');
  btn.disabled = false;
  $('btnText').textContent = '✦ Generate Full Itinerary';

  // Scroll to map
  setTimeout(() => $('map-section').scrollIntoView({ behavior:'smooth', block:'start' }), 200);
});

/* ════════════ MAP (LEAFLET) ════════════ */
const renderMap = (v, destInfo) => {
  const lat = destInfo?.lat || 20.5937;
  const lng = destInfo?.lng || 78.9629;

  $('mapTitle').textContent = `Exploring ${v.dest}`;

  // Init or reset map
  if (STATE.leafletMap) {
    STATE.leafletMap.remove();
    STATE.leafletMap = null;
  }

  const map = L.map('leafletMap', {
    center: [lat, lng], zoom: 13,
    zoomControl: true, scrollWheelZoom: false,
  });
  STATE.leafletMap = map;

  // Tile layer — OpenStreetMap (free, no key)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© <a href="https://openstreetmap.org">OpenStreetMap</a> contributors',
  }).addTo(map);

  const pinList = $('mapPinList');
  pinList.innerHTML = '';
  STATE.mapMarkers = [];

  const addMarker = (mlat, mlng, label, color, icon) => {
    const circleMarker = L.circleMarker([mlat, mlng], {
      radius: 8, fillColor: color, color: '#fff', weight: 2, opacity: 1, fillOpacity: 0.9,
    }).addTo(map).bindPopup(`<strong>${icon} ${label}</strong>`);
    STATE.mapMarkers.push(circleMarker);

    // Sidebar pin
    const item = document.createElement('div');
    item.className = 'pin-item';
    item.innerHTML = `<span class="pin-dot" style="background:${color}"></span><span>${icon} ${label}</span>`;
    item.addEventListener('click', () => { map.flyTo([mlat, mlng], 15); circleMarker.openPopup(); });
    pinList.appendChild(item);
  };

  // Main destination
  addMarker(lat, lng, v.dest + ' Centre', '#d4a850', '📍');

  // Simulate nearby points
  const offsets = [
    [0.010, 0.008,  'City Museum',         '#4fa3c8','🏛'],
    [0.005,-0.012,  'Local Market',         '#e07b40','🛍'],
    [-0.009,0.007,  'Scenic Viewpoint',     '#4fa3c8','🌅'],
    [0.013,-0.005,  'Recommended Restaurant','#e07b40','🍽'],
    [-0.005,-0.010, 'Adventure Base Camp',  '#50c878','🧗'],
    [0.008, 0.014,  'Popular Beach/Garden', '#50c878','🌿'],
  ];

  // Hotel pin
  addMarker(lat + 0.003, lng - 0.003, HOTEL_CONFIG[v.hotel].label, '#d4a850', '🏨');

  offsets.forEach(([dy, dx, lbl, clr, ic]) => {
    addMarker(lat + dy, lng + dx, lbl, clr, ic);
  });

  // Draw route polyline between first few points
  const routeCoords = STATE.mapMarkers.slice(0, 5).map(m => m.getLatLng());
  L.polyline(routeCoords, { color: '#d4a850', weight: 2, dashArray: '6 4', opacity: 0.6 }).addTo(map);

  // Add scale
  L.control.scale({ imperial: false }).addTo(map);
};

/* ════════════ DASHBOARD ════════════ */
const renderDashboard = (v, costs) => {
  const modeLabel = { flight:'✈ Flight', train:'🚆 Train', bus:'🚌 Bus', car:'🚗 Self Drive', bike:'🏍 Bike', cruise:'🛳 Cruise' };
  const hotelLabel = HOTEL_CONFIG[v.hotel].label;

  $('dashTitle').textContent = `${v.name}'s Trip to ${v.dest}`;
  $('sv-days').textContent       = `${v.days} Days`;
  $('sv-cost').textContent       = fmt(costs.total);
  $('sv-daily').textContent      = fmt(Math.round(v.budget / v.days));
  $('sv-travellers').textContent = `${v.travellers} ${v.travellers > 1 ? 'People' : 'Person'}`;
  $('sv-mode').textContent       = modeLabel[v.mode] || v.mode;
  $('sv-hotel').textContent      = hotelLabel;

  // Budget
  $('bv-budget').textContent    = fmt(v.budget);
  $('bv-cost').textContent      = fmt(costs.total);
  $('bv-hotel').textContent     = fmt(costs.hCost);
  $('bv-transport').textContent = fmt(costs.tCost);

  const remain = v.budget - costs.total;
  const pct = clamp((costs.total / v.budget) * 100, 0, 100);
  $('bv-remain').textContent = remain >= 0 ? fmt(remain) : `-${fmt(Math.abs(remain))}`;

  setTimeout(() => { $('bv-fill').style.width = pct + '%'; }, 100);

  if (remain >= 0) {
    if (pct < 70) {
      $('bv-fill').style.background = 'linear-gradient(90deg,#50c878,#a8e063)';
      $('bv-remain').style.color = '#50c878';
      $('bv-msg').style.color    = '#50c878';
      $('bv-msg').textContent    = `✅ Well within budget — ${fmt(remain)} to spare. Consider upgrading one experience!`;
    } else {
      $('bv-fill').style.background = 'linear-gradient(90deg,#f0a830,#f5c842)';
      $('bv-remain').style.color = '#f0a830';
      $('bv-msg').style.color    = '#f0a830';
      $('bv-msg').textContent    = `⚠️ Budget is tight — only ${fmt(remain)} remaining. Plan each expense carefully.`;
    }
  } else {
    $('bv-fill').style.background = 'linear-gradient(90deg,#e05050,#ff8080)';
    $('bv-remain').style.color = '#e05050';
    $('bv-msg').style.color    = '#e05050';
    $('bv-msg').textContent    = `❌ Over budget by ${fmt(Math.abs(remain))}. Reduce hotel category or travel days.`;
  }

  // Breakdown bars
  const total = costs.total || 1;
  const breakdown = [
    { label:'Accommodation', val: costs.hCost,    pct: costs.hCost/total*100,    color:'#d4a850' },
    { label:'Transport',     val: costs.tCost,    pct: costs.tCost/total*100,    color:'#4fa3c8' },
    { label:'Activities',    val: costs.itinCost, pct: costs.itinCost/total*100, color:'#50c878' },
  ];
  $('breakdownBars').innerHTML = breakdown.map(b => `
    <div class="breakdown-item">
      <span>${b.label}</span>
      <div class="bar-track"><div class="bar-fill" style="width:${b.pct.toFixed(1)}%;background:${b.color}"></div></div>
      <span class="bar-val">${fmt(b.val)}</span>
    </div>`).join('');

  // Itinerary
  renderItineraryList(STATE.itinerary);
};

const renderItineraryList = (itinerary) => {
  $('itineraryList').innerHTML = itinerary.map((day, idx) => `
    <div class="day-card${idx===0?' open':''}" id="dc-${day.day}">
      <div class="day-head" onclick="toggleDay(${day.day})">
        <div class="day-head-left">
          <div class="day-num">Day ${day.day}</div>
          <div class="day-date-str">${day.date}</div>
        </div>
        <div class="day-head-right">
          <span class="day-weather">${day.weather.icon} ${day.weather.temp}°C</span>
          <span class="day-cost-badge">${fmt(day.dayTotal)}</span>
          <span class="day-chevron">▾</span>
        </div>
      </div>
      <div class="day-body">
        <div class="acts-timeline">
          ${day.acts.map(a => `
            <div class="act-row">
              <span class="act-time">${a.t}</span>
              <div class="act-dot"></div>
              <div class="act-card">
                <div class="act-info">
                  <div class="act-icon-name">
                    <span class="act-icon">${a.i}</span>
                    <span class="act-name">${a.n}</span>
                  </div>
                  <div class="act-desc">${a.d}</div>
                  ${a.tags ? `<div class="act-tags">${a.tags.map(t=>`<span class="act-tag">${t}</span>`).join('')}</div>` : ''}
                </div>
                <span class="act-cost-pill">${a.c > 0 ? fmt(a.c) : 'Free'}</span>
              </div>
            </div>`).join('')}
        </div>
        <div class="day-transport-bar">
          <span>Getting around today:</span>
          <span class="dtb-mode">${modeIcon(day.mode)} ${modeLabel(day.mode)}</span>
          <span style="margin-left:auto;font-size:.75rem;color:var(--txt2)">Weather: ${day.weather.cond} · Best time: ${day.weather.best}</span>
        </div>
      </div>
    </div>`).join('');
};

window.toggleDay = (n) => {
  const el = $(`dc-${n}`);
  if (el) el.classList.toggle('open');
};

$('expandAllBtn').addEventListener('click', () => {
  const allOpen = $$('.day-card.open').length === $$('.day-card').length;
  $$('.day-card').forEach(c => allOpen ? c.classList.remove('open') : c.classList.add('open'));
  $('expandAllBtn').textContent = allOpen ? 'Expand All' : 'Collapse All';
});

const modeIcon = m => ({ flight:'✈️', train:'🚆', bus:'🚌', car:'🚗', bike:'🏍', cruise:'🛳' }[m] || '🚶');
const modeLabel = m => ({ flight:'Flight connections', train:'Train routes', bus:'Bus routes', car:'Self-driving', bike:'Bike trip', cruise:'Cruise routes' }[m] || 'Walking');

/* ════════════ HOTEL SECTION ════════════ */
const renderHotelSection = (v) => {
  const recs = HOTEL_RECS[v.hotel] || HOTEL_RECS['standard'];
  $('hotelSubtitle').textContent = `${HOTEL_CONFIG[v.hotel].label} options for ${v.dest}`;
  $('hotelCards').innerHTML = recs.map((h, i) => `
    <div class="h-rec-card" style="animation-delay:${i*.1}s">
      <div class="h-rec-thumb">
        <span>${h.emoji}</span>
        <span class="h-rec-badge">${h.badge}</span>
      </div>
      <div class="h-rec-body">
        <div class="h-rec-name">${h.name}</div>
        <div class="h-rec-stars">${'★'.repeat(h.stars)}${'☆'.repeat(5-h.stars)}</div>
        <div class="h-rec-price">${h.price}</div>
        <div class="h-rec-features">${h.features.map(f=>`<span class="h-feat-tag">${f}</span>`).join('')}</div>
        <button class="btn btn-outline btn-sm h-rec-btn" onclick="alert('In a full app, this would open a booking flow for ${h.name}.')">View & Book →</button>
      </div>
    </div>`).join('');
};

/* ════════════ PACKING LIST ════════════ */
const renderPacking = (v) => {
  const categories = ['essentials','clothing','toiletries','electronics','health'];
  if (v.style === 'adventure') categories.push('adventure');
  if (v.style === 'family')    categories.push('family');
  if (v.style === 'luxury')    categories.push('luxury');
  if (v.style === 'romantic')  categories.push('romantic');

  const catIcons = { essentials:'📋', clothing:'👕', toiletries:'🧴', electronics:'📱', health:'💊', adventure:'🧗', family:'👨‍👩‍👧', luxury:'💎', romantic:'💑', misc:'📦' };
  const catLabels = { essentials:'Essentials', clothing:'Clothing', toiletries:'Toiletries', electronics:'Electronics', health:'Health & Safety', adventure:'Adventure Gear', family:'Family Extras', luxury:'Luxury Extras', romantic:'Romantic Touches', misc:'Custom Items' };

  // Build items
  STATE.packingItems = {};
  categories.forEach(cat => {
    STATE.packingItems[cat] = (PACKING_LISTS[cat] || []).map((item, i) => ({
      id: `${cat}-${i}`, name: item.n, important: item.imp, checked: false,
    }));
  });

  renderPackingCategories(categories, catIcons, catLabels);
};

const renderPackingCategories = (cats, icons, labels) => {
  const container = $('packingCategories');
  container.innerHTML = Object.entries(STATE.packingItems).map(([cat, items]) => `
    <div class="pack-cat">
      <div class="pack-cat-header">
        <span class="pack-cat-icon">${icons[cat] || '📦'}</span>
        <span>${labels[cat] || cat}</span>
        <span style="margin-left:auto;font-size:.72rem;color:var(--txt2)">${items.filter(i=>i.checked).length}/${items.length}</span>
      </div>
      ${items.map(item => `
        <div class="pack-item${item.checked?' checked':''}" id="pi-${item.id}" onclick="togglePackItem('${item.id}','${cat}')">
          <div class="pack-cb">${item.checked?'✓':''}</div>
          <span class="pack-label">${item.name}</span>
          ${item.important?'<span class="pack-important">MUST</span>':''}
        </div>`).join('')}
    </div>`).join('');
  updatePackingProgress();
};

window.togglePackItem = (id, cat) => {
  const items = STATE.packingItems[cat];
  if (!items) return;
  const item = items.find(i => i.id === id);
  if (item) { item.checked = !item.checked; }
  renderPackingCategories(null, { essentials:'📋', clothing:'👕', toiletries:'🧴', electronics:'📱', health:'💊', adventure:'🧗', family:'👨‍👩‍👧', luxury:'💎', romantic:'💑', misc:'📦' }, { essentials:'Essentials', clothing:'Clothing', toiletries:'Toiletries', electronics:'Electronics', health:'Health & Safety', adventure:'Adventure Gear', family:'Family Extras', luxury:'Luxury Extras', romantic:'Romantic Touches', misc:'Custom Items' });
  saveState();
};

const updatePackingProgress = () => {
  const all = Object.values(STATE.packingItems).flat();
  const checked = all.filter(i => i.checked).length;
  const pct = all.length ? Math.round((checked / all.length) * 100) : 0;
  $('packingPercent').textContent = pct + '%';
  $('packingFill').style.width = pct + '%';
  $('packingMsg').textContent = pct === 100 ? '🎉 All packed! Ready to go!' : pct > 60 ? '👍 Almost there!' : pct > 0 ? '🧳 Keep going…' : 'Start checking items off!';
};

$('addCustomItem').addEventListener('click', () => {
  const name = $('customItemInput').value.trim();
  const cat  = $('customItemCat').value;
  if (!name) return;
  if (!STATE.packingItems[cat]) STATE.packingItems[cat] = [];
  STATE.packingItems[cat].push({ id: `${cat}-${Date.now()}`, name, important: false, checked: false });
  $('customItemInput').value = '';
  const icons  = { essentials:'📋', clothing:'👕', toiletries:'🧴', electronics:'📱', health:'💊', misc:'📦' };
  const labels = { essentials:'Essentials', clothing:'Clothing', toiletries:'Toiletries', electronics:'Electronics', health:'Health & Safety', misc:'Custom Items' };
  renderPackingCategories(null, icons, labels);
  saveState();
});

$('printPackingBtn').addEventListener('click', () => window.print());

/* ════════════ EXPENSE TRACKER ════════════ */
const renderExpenses = (v) => {
  STATE.expenses = [];
  $('expBudgetDisplay').textContent = fmt(v.budget);
  $('expRemaining').textContent     = fmt(v.budget);
  $('expRemaining').style.color     = 'var(--green)';
  updateExpenseUI();
};

$('addExpenseBtn').addEventListener('click', () => {
  const desc   = $('expDesc').value.trim();
  const amount = parseFloat($('expAmount').value);
  const cat    = $('expCat').value;
  const day    = parseInt($('expDay').value) || 1;
  if (!desc || !amount || amount <= 0) return;
  STATE.expenses.push({ id: Date.now(), desc, amount, cat, day });
  $('expDesc').value = ''; $('expAmount').value = ''; $('expDay').value = '';
  updateExpenseUI();
  saveState();
});

$('clearExpBtn').addEventListener('click', () => {
  STATE.expenses = [];
  updateExpenseUI();
  saveState();
});

const updateExpenseUI = () => {
  const total = STATE.expenses.reduce((s, e) => s + e.amount, 0);
  const budget = STATE.formData?.budget || 0;
  const remain = budget - total;
  $('expTotal').textContent   = fmt(total);
  $('expRemaining').textContent = fmt(Math.abs(remain));
  $('expRemaining').style.color = remain >= 0 ? 'var(--green)' : 'var(--red)';
  if (budget) $('expBudgetDisplay').textContent = fmt(budget);

  // List
  const log = $('expenseList');
  if (!STATE.expenses.length) {
    log.innerHTML = '<p style="color:var(--txt2);font-size:.85rem;text-align:center;padding:2rem 0">No expenses added yet.</p>';
  } else {
    log.innerHTML = [...STATE.expenses].reverse().map(e => `
      <div class="exp-entry">
        <span class="exp-entry-icon">${EXP_ICONS[e.cat]||'📦'}</span>
        <div class="exp-entry-info">
          <div class="exp-entry-desc">${e.desc}</div>
          <div class="exp-entry-meta">Day ${e.day} · ${e.cat}</div>
        </div>
        <span class="exp-entry-amount">${fmt(e.amount)}</span>
        <span class="exp-entry-del" onclick="deleteExpense(${e.id})">✕</span>
      </div>`).join('');
  }

  // Pie chart
  drawPieChart();
};

window.deleteExpense = (id) => {
  STATE.expenses = STATE.expenses.filter(e => e.id !== id);
  updateExpenseUI();
  saveState();
};

const drawPieChart = () => {
  const canvas = $('expPieCanvas');
  const ctx    = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  // Group by category
  const groups = {};
  STATE.expenses.forEach(e => { groups[e.cat] = (groups[e.cat]||0) + e.amount; });
  const total = Object.values(groups).reduce((s,v)=>s+v, 0);

  if (!total) {
    ctx.fillStyle = 'rgba(255,255,255,.08)';
    ctx.beginPath(); ctx.arc(W/2,H/2,80,0,Math.PI*2); ctx.fill();
    ctx.fillStyle = 'var(--txt2)'; ctx.font = '13px Outfit'; ctx.textAlign = 'center';
    ctx.fillText('No data', W/2, H/2+5);
    $('expLegend').innerHTML = '';
    return;
  }

  let angle = -Math.PI / 2;
  const entries = Object.entries(groups);
  entries.forEach(([cat, val]) => {
    const slice = (val / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(W/2, H/2);
    ctx.arc(W/2, H/2, 90, angle, angle + slice);
    ctx.closePath();
    ctx.fillStyle = EXP_COLORS[cat] || '#9a8f7a';
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.3)';
    ctx.lineWidth = 2; ctx.stroke();
    angle += slice;
  });

  // Centre hole
  ctx.beginPath(); ctx.arc(W/2,H/2,40,0,Math.PI*2);
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--bg2').trim() || '#111929';
  ctx.fill();
  ctx.fillStyle = '#d4a850'; ctx.font = 'bold 11px Outfit'; ctx.textAlign = 'center';
  ctx.fillText(fmt(total), W/2, H/2+4);

  $('expLegend').innerHTML = entries.map(([cat, val]) => `
    <div class="exp-leg-item">
      <span class="exp-leg-dot" style="background:${EXP_COLORS[cat]||'#9a8f7a'}"></span>
      <span class="exp-leg-name">${EXP_ICONS[cat]||''} ${cat}</span>
      <span class="exp-leg-val">${fmt(val)}</span>
    </div>`).join('');
};

/* ════════════ WEATHER WIDGET ════════════ */
const showWeatherWidget = (dest) => {
  const w = getWeather(dest);
  $('ww-dest').textContent    = dest;
  $('ww-icon').textContent    = w.icon;
  $('ww-temp').textContent    = w.temp + '°C';
  $('ww-cond').textContent    = w.cond;
  $('ww-humidity').textContent = w.humidity + '%';
  $('ww-wind').textContent    = w.wind + ' km/h';
  $('ww-best').textContent    = w.best;
  $('weatherWidget').style.display = '';
};
$('wwClose').addEventListener('click', () => { $('weatherWidget').style.display = 'none'; });

/* ════════════ RECOMMENDATIONS ════════════ */
const renderRecommendations = (range, styleFilter) => {
  let list = DESTINATION_DB.filter(d => d.budget === range);
  if (styleFilter !== 'all') list = list.filter(d => d.style.includes(styleFilter));
  $('recGrid').innerHTML = list.length ? list.map((d, i) => `
    <div class="rec-card" style="animation-delay:${i*.07}s">
      <div class="rec-thumb">
        <span style="font-size:3.5rem">${d.emoji}</span>
        <div class="rec-thumb-tags">
          <span class="rec-tag">${d.tag}</span>
          ${d.style.slice(0,2).map(s=>`<span class="rec-tag">${s}</span>`).join('')}
        </div>
      </div>
      <div class="rec-body">
        <div class="rec-name">${d.name}</div>
        <div class="rec-state">📍 ${d.state}</div>
        <p class="rec-desc">${d.desc}</p>
        <div class="rec-meta">
          <span class="rec-meta-item">⭐ <strong>${d.rating}/5</strong></span>
          <span class="rec-meta-item">💰 <strong>${fmt(d.avgCost)}</strong>/trip</span>
          <span class="rec-meta-item">🗓 <strong>${d.bestTime}</strong></span>
        </div>
      </div>
    </div>`).join('')
    : '<p style="color:var(--txt2);text-align:center;padding:3rem 0;width:100%;grid-column:1/-1">No destinations match. Try a different filter.</p>';
};

renderRecommendations('budget','all');

$$('.rtab').forEach(tab => {
  tab.addEventListener('click', () => {
    $$('.rtab').forEach(t=>t.classList.remove('active'));
    tab.classList.add('active');
    STATE.currentRecTab = tab.dataset.r;
    renderRecommendations(STATE.currentRecTab, STATE.currentRecStyle);
  });
});

$('recStyleFilter').addEventListener('change', () => {
  STATE.currentRecStyle = $('recStyleFilter').value;
  renderRecommendations(STATE.currentRecTab, STATE.currentRecStyle);
});

/* ════════════ DOWNLOAD PDF ════════════ */
$('downloadBtn').addEventListener('click', () => {
  $$('.day-card').forEach(c=>c.classList.add('open'));
  window.print();
  setTimeout(() => { $$('.day-card:not(:first-child)').forEach(c=>c.classList.remove('open')); }, 1000);
});

/* ════════════ SHARE MODAL ════════════ */
$('shareBtn').addEventListener('click', () => {
  const url = window.location.href;
  $('shareLinkInput').value = url;
  $('shareModal').style.display = 'flex';
});
$('closeShareModal').addEventListener('click', () => { $('shareModal').style.display='none'; });
$('shareModal').addEventListener('click', e => { if(e.target===$('shareModal')) $('shareModal').style.display='none'; });

$('copyLinkBtn').addEventListener('click', () => {
  navigator.clipboard.writeText($('shareLinkInput').value);
  $('copyLinkBtn').textContent = 'Copied!';
  setTimeout(()=>{ $('copyLinkBtn').textContent='Copy'; }, 2000);
});

$('shareWhatsApp').addEventListener('click', () => {
  const t = encodeURIComponent(`Check out my trip itinerary to ${STATE.formData?.dest || 'this destination'} on Voyager! ${window.location.href}`);
  window.open(`https://wa.me/?text=${t}`, '_blank');
});
$('shareEmail').addEventListener('click', () => {
  const sub = encodeURIComponent(`My ${STATE.formData?.dest || 'Travel'} Itinerary — Voyager`);
  const body = encodeURIComponent(`Hey! I planned a trip using Voyager. Check it out here: ${window.location.href}`);
  window.location.href = `mailto:?subject=${sub}&body=${body}`;
});
$('shareTelegram').addEventListener('click', () => {
  const t = encodeURIComponent(`My trip itinerary to ${STATE.formData?.dest || 'a destination'}: ${window.location.href}`);
  window.open(`https://t.me/share/url?url=${t}`, '_blank');
});

/* ════════════ RESET ════════════ */
$('resetBtn').addEventListener('click', () => {
  $('plannerForm').reset();
  $$('.style-card,.mode-card,.hotel-card').forEach(c=>c.classList.remove('sel'));
  clearErrs();
  ['map-section','dashboard','hotels-section','packing','expenses']
    .forEach(id => $(id).style.display='none');
  $('weatherWidget').style.display='none';
  STATE = { formData:null, itinerary:[], totalCost:0, hotelCost:0, transportCost:0, expenses:[], packingItems:{}, destInfo:null, leafletMap:null, mapMarkers:[], currentRecTab:'budget', currentRecStyle:'all' };
  localStorage.removeItem('vg-state');
  window.scrollTo({ top:0, behavior:'smooth' });
});

/* ════════════ LOCAL STORAGE ════════════ */
const STORE_KEY = 'vg-state';

const saveState = () => {
  const payload = {
    formData: STATE.formData,
    itinerary: STATE.itinerary,
    totalCost: STATE.totalCost,
    hotelCost: STATE.hotelCost,
    transportCost: STATE.transportCost,
    expenses: STATE.expenses,
    packingItems: STATE.packingItems,
  };
  localStorage.setItem(STORE_KEY, JSON.stringify(payload));
};

const loadState = () => {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return;
    const s = JSON.parse(raw);
    if (!s.formData) return;

    STATE.formData     = s.formData;
    STATE.itinerary    = s.itinerary;
    STATE.totalCost    = s.totalCost;
    STATE.hotelCost    = s.hotelCost;
    STATE.transportCost= s.transportCost;
    STATE.expenses     = s.expenses || [];
    STATE.packingItems = s.packingItems || {};

    const v = s.formData;

    // Restore form values
    $('fName').value = v.name;
    $('fDest').value = v.dest;
    $('fDate').value = v.date;
    $('fDays').value = v.days;
    $('fBudget').value = v.budget;
    $('fTravellers').value = v.travellers || 1;

    // Restore radio selections
    ['tStyle','tMode','hType'].forEach(n => {
      const key = n === 'tStyle' ? 'style' : n === 'tMode' ? 'mode' : 'hotel';
      const radio = document.querySelector(`input[name="${n}"][value="${v[key]}"]`);
      if (radio) { radio.checked = true; radio.closest('label').classList.add('sel'); }
    });

    const costs = { total: s.totalCost, hCost: s.hotelCost, tCost: s.transportCost, itinCost: s.totalCost - s.hotelCost - s.transportCost };
    STATE.destInfo = DESTINATION_DB.find(d => d.name.toLowerCase() === v.dest.toLowerCase()) || null;

    renderMap(v, STATE.destInfo);
    renderDashboard(v, costs);
    renderHotelSection(v);

    // Restore packing
    $('packingCategories').innerHTML = '';
    if (Object.keys(STATE.packingItems).length) {
      const icons  = { essentials:'📋', clothing:'👕', toiletries:'🧴', electronics:'📱', health:'💊', adventure:'🧗', family:'👨‍👩‍👧', luxury:'💎', romantic:'💑', misc:'📦' };
      const labels = { essentials:'Essentials', clothing:'Clothing', toiletries:'Toiletries', electronics:'Electronics', health:'Health & Safety', adventure:'Adventure Gear', family:'Family Extras', luxury:'Luxury Extras', romantic:'Romantic Touches', misc:'Custom Items' };
      renderPackingCategories(null, icons, labels);
    }

    updateExpenseUI();
    showWeatherWidget(v.dest);

    ['map-section','dashboard','hotels-section','packing','expenses']
      .forEach(id => $(id).style.display = '');
  } catch(err) {
    console.warn('State restore failed:', err);
  }
};

/* ════════════ INTERSECTION OBSERVER ════════════ */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });

$$('.section').forEach(s => {
  s.style.opacity = '0';
  s.style.transform = 'translateY(24px)';
  s.style.transition = 'opacity .7s ease, transform .7s ease';
  io.observe(s);
});

/* ════════════ SMOOTH ANCHOR SCROLL ════════════ */
$$('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior:'smooth', block:'start' }); }
  });
});

/* ════════════ INIT ════════════ */
document.addEventListener('DOMContentLoaded', loadState);