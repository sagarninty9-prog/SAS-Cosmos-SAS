// ===== Photos =====
// Put your pictures in the "images" folder using the names in PHOTO-LIST.txt.
// Until a file exists, a stand-in or a "Photo coming soon" box is shown.
const PHOTO_STAND_INS = {
  'images/igidae-1.jpg': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Dongbaek_island_looking_from_Igidae_Park.jpg/1280px-Dongbaek_island_looking_from_Igidae_Park.jpg',
  'images/igidae-2.jpg': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Igidae_Trail_in_Busan.jpg/1280px-Igidae_Trail_in_Busan.jpg',
  'images/igidae-3.jpg': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Igidae_View_1.png/1280px-Igidae_View_1.png'
};

function usePhotoStandIn(img) {
  const wanted = img.getAttribute('src');
  if (!wanted || !wanted.startsWith('images/')) {
    if (wanted && wanted.startsWith('http') && img.dataset.wanted) showPlaceholder(img, img.dataset.wanted);
    return;
  }
  img.dataset.wanted = wanted;
  if (PHOTO_STAND_INS[wanted]) img.src = PHOTO_STAND_INS[wanted];
  else showPlaceholder(img, wanted);
}

function showPlaceholder(img, wanted) {
  img.src = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#5f8286"/>' +
    '<g font-family="sans-serif" fill="#fff" text-anchor="middle"><text x="300" y="190" font-size="28">Photo coming soon</text>' +
    `<text x="300" y="230" font-size="20">${wanted}</text></g></svg>`);
}

document.addEventListener('error', (e) => {
  if (e.target.tagName === 'IMG') usePhotoStandIn(e.target);
}, true);
document.querySelectorAll('img[src^="images/"]').forEach((img) => {
  if (img.complete && !img.naturalWidth) usePhotoStandIn(img);
});

function tourApp() {
  return {
    currentView: 'home',
    tourSubTab: 'packages',
    galleryMode: 'grid',
    galleryCat: 'all',
    activeActivity: 'all',
    mobileMenu: false,
    chatOpen: false,
    theme: document.documentElement.dataset.theme || 'light',
    counts: {},
    slideIdx: 0,
    lightboxPhoto: { src: '', alt: '' },
    chatInput: '',
    messages: [],
    chatSuggestions: [
      'What tours are available?',
      'How much does it cost?',
      'Where do we meet?',
      'Is hiking gear included?',
      'How do I book?'
    ],

    // Map state
    mapInstance: null,
    tileLayer: null,
    routeLayer: null,
    activePin: 'Yongho-ro HQ',
    mapInfo: 'Base headquarters in Nam-gu, Busan.',
    distanceText: 'HQ Reference Point: 35.1366° N, 129.0844° E',

    // Form state
    form: { name: '', email: '', subject: '', message: '' },
    formStatus: '',
    formStatusType: '',

    // Live structured knowledge base (used by UI + AI Concierge)
    packages: [
      {
        id: 'namgu',
        name: 'Namgu Environmental Park',
        activity: 'walking',
        tag: 'Walking guide',
        price: 50000,
        priceLabel: '₩50,000',
        gear: 'Standard walking attire',
        mapIndex: 0,
        desc: 'Guided visit with a full explanation of the park and its environmental significance.',
        img: 'https://imgs.search.brave.com/fMQ5UBpYBP-wZAoDNUj2_tBcgp5-sZlmg3sLwrxaniM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdG9y/YWdlLmRvb3BlZGlh/LmNvLmtyL3VwbG9h/ZC9fdXBsb2FkL2Nv/bW0vdHJhdmVsa29y/ZWEvMjAwNjEwLzA4/LzQwMF8xMTYwMzE2/OTI4MzE5LmpwZw'
      },
      {
        id: 'igidae',
        name: 'Igidae Coastal Trail',
        activity: 'cycling',
        tag: 'Cycling',
        price: 100000,
        priceLabel: '₩100,000',
        gear: 'Coastal cycling route',
        mapIndex: 1,
        desc: 'A cycling day along the coast.',
        img: 'https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDAyMDRfNTgg%2FMDAxNzA3MDAwMjQzODg1.qCqKZiC6ViNKP0NegXRm4CHZfy5yUNhukzaRTrfADpMg.qaLLMRCom8EsZs3YH3KmOGCEz4tX4PfDe4lSy87rEf0g.JPEG.chahyang88%2F0bslikidawalk007.jpg%234000x3000'
      },
      {
        id: 'sogeum',
        name: 'Sogeum Park',
        activity: 'walking',
        tag: 'Walking guide',
        price: 50000,
        priceLabel: '₩50,000',
        gear: 'Standard walking attire',
        mapIndex: 2,
        desc: 'Guided visit with a full explanation of the place and its environmental significance.',
        img: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20240827_96%2F1724744518775HL2Ox_JPEG%2FIMG_3359.jpeg'
      },
      {
        id: 'bongrisan',
        name: 'Bongrisan Park',
        activity: 'walking',
        tag: 'Walking guide',
        price: 100000,
        priceLabel: '₩100,000',
        gear: 'Standard walking attire',
        mapIndex: 3,
        desc: 'Guided visit with a full explanation of the place and its environmental significance.',
        img: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fpup-review-phinf.pstatic.net%2FMjAyNjAyMjRfMjY0%2FMDAxNzcxOTI0ODM1MzU5.qy1rq3k8CTZJF5bPElX6_03aPCs_PfJv2KGkSJQrGlMg.uZTZBHsIP7Ltr9jcsY-zvAht6ucKAOpVgjISN14NeCUg.JPEG%2F20260222_170216.jpg.jpg'
      },
      {
        id: 'geumnyeonsan',
        name: 'Geumnyeonsan',
        activity: 'hiking',
        tag: 'Hiking, gear included',
        price: 150000,
        priceLabel: '₩150,000',
        gear: 'Hiking gear included',
        mapIndex: 4,
        desc: 'Guided hike with a detailed nature guide. Hiking gear is included.',
        img: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fblogfiles.pstatic.net%2FMjAyNjA5MTlfMTgw%2FMDAxNzg5ODE1MDgzOTYx.gAYbaxGzs9vGHnP2WGdGiNy83FyoERlU5by_obiju64g.xuMFdRlLdYyZSff_iL3YOAiycBcufqo3in7o9OXvGRYg.JPEG%2FSE-e04f4d48-44f7-411f-b3c3-4621d8f96aba.jpg%2F1050x1400'
      }
    ],

    itinerary: [
      { time: '09:00', place: 'Yongho-ro Meeting Point', title: 'Welcome & Route Briefing', detail: 'Meet your local guide and review custom tour preferences.', duration: '30 min' },
      { time: '09:45', place: 'Selected Busan Trail or Park', title: 'Guided Nature & Story Exploration', detail: 'Full environmental explanation, coastal cycling, or mountain hike.', duration: '180 min' },
      { time: '13:00', place: 'Scenic Overlook', title: 'Local Break & Custom Extras', detail: 'Rest stop and optional tailored add-ons before wrap-up.', duration: '150 min' }
    ],

    faqs: [
      { q: 'Can every tour be adjusted to my needs?', a: 'Yes. Every one-day tour can be customized with extra services on request.' },
      { q: 'Is hiking gear provided?', a: 'Hiking gear is included in the Geumnyeonsan package (₩150,000 per day).' },
      { q: 'How can I contact SAS Cosmous Tours & Travels?', a: 'Our headquarters is on Yongho-ro, Busan, Korea. Email sascosmostours@gmail.com or call 010-6718-0503.' },
      { q: 'How long is a tour?', a: 'Each tour is a one-day experience. The current sample schedule runs from 09:00 to about 13:00, with a break and optional extras.' },
      { q: 'Where is the meeting point?', a: 'The meeting point is Yongho-ro in Nam-gu, Busan. Your exact meeting details can be confirmed through the contact form.' },
      { q: 'Can I change or cancel a booking?', a: 'Please contact us at sascosmostours@gmail.com or 010-6718-0503 to discuss changes or cancellation.' },
      { q: 'What happens if it rains?', a: 'Weather may affect outdoor plans. Please contact the guide before your tour to confirm the route and weather arrangements.' },
      { q: 'How do I make a reservation?', a: 'Choose a tour package and use the booking section to add it. You can also contact us by email or phone.' }
    ],

    busanSpots: [
      { name: 'Namgu Environmental Park & Yongho-ro HQ', short: 'Namgu Park (₩50k)', lat: 35.1366, lng: 129.0844, desc: 'Walking guide + environmental story • ₩50,000/day' },
      { name: 'Igidae Coastal Trail', short: 'Igidae Coast (₩100k)', lat: 35.1256, lng: 129.1208, desc: 'Coastal cycling day tour • ₩100,000/day' },
      { name: 'Sogeum Park', short: 'Sogeum Park (₩50k)', lat: 35.1480, lng: 129.0980, desc: 'Guided park walk & environmental focus • ₩50,000/day' },
      { name: 'Bongrisan Park', short: 'Bongrisan (₩100k)', lat: 35.0915, lng: 129.0580, desc: 'Guided mountain park walk • ₩100,000/day' },
      { name: 'Geumnyeonsan', short: 'Geumnyeonsan (₩150k)', lat: 35.1586, lng: 129.1194, desc: 'Guided hike with hiking gear included • ₩150,000/day' }
    ],

    worldHubs: [
      { name: 'Tokyo, JP', lat: 35.6762, lng: 139.6503 },
      { name: 'Kathmandu, NP', lat: 27.7172, lng: 85.3240 },
      { name: 'London, UK', lat: 51.5072, lng: -0.1276 },
      { name: 'New York, US', lat: 40.7128, lng: -74.0060 },
      { name: 'Sydney, AU', lat: -33.8688, lng: 151.2093 }
    ],

    photos: [
      {
        category: 'Namgu',
        alt: 'Namgu Environmental Park - Photo 1',
        src: 'https://imgs.search.brave.com/c1xcikpwD3X_hH0QvLUSJn8FdbyH_lIFjiH_5mcJDY0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWc2/LnluYS5jby5rci9l/dGMvaW5uZXIvS1Iv/MjAyNS8wNy8xNi9B/S1IyMDI1MDcxNjEy/NzgwMDU0Ml8xMV9p/X1A0LmpwZw'
      },
      {
        category: 'Namgu',
        alt: 'Namgu Environmental Park - Photo 2',
        src: 'https://imgs.search.brave.com/U9o-GZ7x0hyOTOJkOiA_BeGx3aBldiqirGCV1VK6vdM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tYmxv/Z3RodW1iLXBoaW5m/LnBzdGF0aWMubmV0/L01qQXhPVEEzTVRS/Zk1qY3cvTURBeE5U/WXpNRGN4TlRNMk16/VTQuU05leU4waTJW/bTlzUWhSY1ZuSVZi/cGVtWGlRVDl3aGM1/ODZRelF6R1pFd2cu/X1JsN2tsa096dGhG/c1FwSEwzR3k4M1Na/OXczeWtpRlEyUzdT/dHBJeXJhVWcuSlBF/Ry5zdXJmZXJnb2xk/LzAwMV9EU0MwOTYy/OS5qcGc_dHlwZT13/ODAw'
      },
      {
        category: 'Namgu',
        alt: 'Namgu Environmental Park - Photo 3',
        src: 'https://imgs.search.brave.com/tf1IbP4Y7Bx_-uQCZhlfENuXsEsktEj5jdrZI2VVDGk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdG9y/YWdlLmRvb3BlZGlh/LmNvLmtyL3VwbG9h/ZC9fdXBsb2FkL2Nv/bW0vdHJhdmVsa29y/ZWEvMjAwNjEwLzA4/LzQwMF8xMTYwMzE2/OTI2OTUwLmpwZw'
      },
      {
        category: 'Namgu',
        alt: 'Namgu Environmental Park - Photo 4',
        src: 'https://imgs.search.brave.com/4cnOxrzS7w-kX0BP12cfGdRbK8SzLmWAazzT5TX3Iz4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdG9y/YWdlLmRvb3BlZGlh/LmNvLmtyL3VwbG9h/ZC9fdXBsb2FkL2Nv/bW0vdHJhdmVsa29y/ZWEvMjAwNjEwLzA4/LzQwMF8xMTYwMzE2/OTI3MjUuanBn'
      },
      {
        category: 'Igidae',
        alt: 'Igidae Coastal Trail - Photo 1',
        src:'https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDEyMjFfMjkw%2FMDAxNzM0NzU0Mjc4MzUy.ylWhMecphnmPCECI2duwwwwH2I2xRKWkrBqTXSyhb0cg.zkHAf0kZB5AMhjquX9GAI1OzPovDCQRkCIaMXAt9w6Yg.JPEG%2F20241216%25A3%25DF173216.jpg%233024x3024'
      },
      {
        category: 'Igidae',
        alt: 'Igidae Coastal Trail - Photo 2',
        src: 'https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDEwMTdfMTA2%2FMDAxNzI5MTQ1NDIwNjk3.E8ElJ0ocFAOAP8xhFk9Nix5cjXo-VPTy4huUHflucwUg.3LIxJ_Y7pouSK3M7AsD0RO7H41m-DanLpT9hpSu6RHwg.JPEG%2FDSCN8839%25A3%25AD01.jpeg%233804x2854'
      },
      {
        category: 'Igidae',
        alt: 'Igidae Coastal Trail - Photo 3',
        src: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fpup-review-phinf.pstatic.net%2FMjAyNjEwMDVfMTg1%2FMDAxNzkxMTgzMjM4NzE2.cu4YSuQLaFEL2EK40CF_MfDUTukWQwEEy7HtLPyTbvYg.eEHcvRKShPQij78jgFQ6ofDwTiBhhZZ3gTcoqbb_uZMg.JPEG%2F20261005_120810.jpg.jpg'
      },
      {
        category: 'Igidae',
        alt: 'Igidae Coastal Trail - Photo 4',
        src: 'https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDAyMDRfNTgg%2FMDAxNzA3MDAwMjQzODg1.qCqKZiC6ViNKP0NegXRm4CHZfy5yUNhukzaRTrfADpMg.qaLLMRCom8EsZs3YH3KmOGCEz4tX4PfDe4lSy87rEf0g.JPEG.chahyang88%2F0bslikidawalk007.jpg%234000x3000'
      },
      {
        category: 'Sogeum',
        alt: 'Sogeum Park - Photo 1',
        src: 'https://s.pstatic.net/dthumb.phinf/?src=%22https%3A%2F%2Fpup-post-phinf.pstatic.net%2FMjAyNjExMjZfMjQy%2FMDAxNzk1NjU2NDc0MTk0.dgIR5eAW7Im2ppdqgAV5s7rsXfDxoDGo4su_S5nB0Vwg.dwjZe3OX5f-L9twtugNsFDVeFipSP5W7rR_BAQHehtQg.JPEG%2FPOST_IMAGE_ENC_20261126_102746_231.jpg%22&type=w1080_q90'
      },
      {
        category: 'Sogeum',
        alt: 'Sogeum Park - Photo 2',
        src: 'https://s.pstatic.net/dthumb.phinf/?src=%22https%3A%2F%2Fpup-post-phinf.pstatic.net%2FMjAyNjExMjZfOTMg%2FMDAxNzk1NjU2NDcyMDQ0.PweO9gch3r7FiezFKadRIOMQlxJ_Rqeo2YoHpROLf0Ug.4qx83UShB0XoXOKrfXFYiKoHqiXNZiDER3iNaHNvPnYg.JPEG%2FPOST_IMAGE_ENC_20261126_102745_873.jpg%22&type=w1080_q90'
      },
      {
        category: 'Sogeum',
        alt: 'Sogeum Park - Photo 3',
        src: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20240827_103%2F1724744511082MA160_JPEG%2F%25C0%25D4%25B1%25B8%25B0%25D4%25C0%25CC%25C6%25AE_%25281%2529.jpeg'
      },
      {
        category: 'Sogeum',
        alt: 'Sogeum Park - Photo 4',
        src: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20240827_96%2F1724744518775HL2Ox_JPEG%2FIMG_3359.jpeg'
      },
      {
        category: 'Bongrisan',
        alt: 'Bongrisan Park - Photo 1',
        src: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fpup-review-phinf.pstatic.net%2FMjAyNjAyMjRfMjgy%2FMDAxNzcxOTI0ODM3ODIx.UGs-OKgvyZ_t7bwrgS3OdQ9xwmzM_U-rh6kIyOf9awsg.heok57aVmgRoyDchTa1o_ghsT67ZvQleePrf06An6bog.JPEG%2F20260222_170237.jpg.jpg'
      },
      {
        category: 'Bongrisan',
        alt: 'Bongrisan Park - Photo 2',
        src: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fpup-review-phinf.pstatic.net%2FMjAyNjAyMjRfMjUz%2FMDAxNzcxOTI0ODM2NDM4.FrVzpCc0k7WhRZKzNfC5B1cHMvgnjliJJgR3qd3D0pMg.74IXUyT9B8Q2SN5ZUsUUju0kT7t1vAhj5MBQ6cr7A0gg.JPEG%2F20260222_170224.jpg.jpg'
      },
      {
        category: 'Bongrisan',
        alt: 'Bongrisan Park - Photo 3',
        src: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fpup-review-phinf.pstatic.net%2FMjAyNjAyMjRfOTIg%2FMDAxNzcxOTI0ODM1MzEx.in5VF-9sJP-4UEogUETrB30tsXuLcX1fIWux8jAxikAg.sFjRGAxDCfDBrUJWuy4MqzZbRzK_v28BlHeoBH9Kpdwg.JPEG%2F20260222_170213.jpg.jpg'
      },
      {
        category: 'Bongrisan',
        alt: 'Bongrisan Park - Photo 4',
        src: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fpup-review-phinf.pstatic.net%2FMjAyNjAyMjRfMjY0%2FMDAxNzcxOTI0ODM1MzU5.qy1rq3k8CTZJF5bPElX6_03aPCs_PfJv2KGkSJQrGlMg.uZTZBHsIP7Ltr9jcsY-zvAht6ucKAOpVgjISN14NeCUg.JPEG%2F20260222_170216.jpg.jpg'
      },
      {
        category: 'Geumnyeonsan',
        alt: 'Geumnyeonsan - Photo 1',
        src: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fblogfiles.pstatic.net%2FMjAyNjA5MTlfMTgw%2FMDAxNzg5ODE1MDgzOTYx.gAYbaxGzs9vGHnP2WGdGiNy83FyoERlU5by_obiju64g.xuMFdRlLdYyZSff_iL3YOAiycBcufqo3in7o9OXvGRYg.JPEG%2FSE-e04f4d48-44f7-411f-b3c3-4621d8f96aba.jpg%2F1050x1400'
      },
      {
        category: 'Geumnyeonsan',
        alt: 'Geumnyeonsan - Photo 2',
        src: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fpup-review-phinf.pstatic.net%2FMjAyNjExMDRfMTAz%2FMDAxNzkzNzk4MDA0Njcy.PIWKKFzCYOnV_nQpZArnsQi4THy9e4hEcqDCIBF-KdQg.36oIHmQ83mmwOuCZhTxHsmReHHwMP6n6-tqOp9HjiiQg.JPEG%2F73CE94F1-0FD9-476F-B695-C6E97EA53150.jpeg'
      },
      {
        category: 'Geumnyeonsan',
        alt: 'Geumnyeonsan - Photo 3',
        src: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fpup-review-phinf.pstatic.net%2FMjAyNjAxMzFfNzYg%2FMDAxNzY5ODY4MTEwNjc1.mr8Yafy6vkaQUbembXHIfcxCVMJHu7Gcb-J-TdJNuS4g.Skk8bgWNQqhsREJL4lWBCYOWR6RCKCCRDmAcX9tJtlgg.JPEG%2F00850B47-2A2F-49BE-A766-E9EC83F9BC42.jpeg'
      },
      {
        category: 'Geumnyeonsan',
        alt: 'Geumnyeonsan - Photo 4',
        src: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fpup-review-phinf.pstatic.net%2FMjAyNTA4MjZfMjU0%2FMDAxNzU2MjEzODczODg5.7LjPayOvGuSDFBzuub7kuv9j6oxDDpEAIcPwKrh84-Eg.wWL_dDCZU03bwGkoiNmpHVLMqPtg4lvSamuRtbPmNP4g.JPEG%2F1000015804.jpg.jpg'
      }
    ],

    initApp() {
      const validViews = ['home', 'tours', 'map', 'gallery', 'contact'];
      const hash = location.hash.replace('#', '');
      if (validViews.includes(hash)) this.currentView = hash;
      if (!this.messages.length) {
        this.messages.push({
          role: 'bot',
          text: 'Hello! I can help you choose a tour, see prices, check the schedule, or find the meeting point.'
        });
      }
      if (this.currentView === 'map') {
        this.$nextTick(() => this.initMap());
      }

      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          this.mobileMenu = false;
          this.chatOpen = false;
          const lb = document.getElementById('lightbox');
          if (lb && lb.open) lb.close();
        }
      });
    },

    switchView(view) {
      this.currentView = view;
      this.mobileMenu = false;
      history.replaceState(null, '', '#' + view);
      if (view === 'map') {
        this.$nextTick(() => this.initMap());
      }
    },

    toggleTheme() {
      this.theme = this.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = this.theme;
      try { localStorage.setItem('theme', this.theme); } catch (e) {}
      if (this.mapInstance) this.updateMapTiles();
    },

    // Computed getters
    get filteredPackages() {
      if (this.activeActivity === 'all') return this.packages;
      return this.packages.filter((p) => p.activity === this.activeActivity);
    },

    get selectedCount() {
      return Object.values(this.counts).reduce((sum, n) => sum + (n || 0), 0);
    },

    get formattedTotal() {
      const total = this.packages.reduce((sum, p) => sum + p.price * (this.counts[p.name] || 0), 0);
      return '₩' + total.toLocaleString('en-US');
    },

    get filteredPhotos() {
      if (this.galleryCat === 'all') return this.photos;
      return this.photos.filter((p) => p.category === this.galleryCat);
    },

    // Cart & booking helpers
    addToSelection(pkg) {
      this.counts[pkg.name] = (this.counts[pkg.name] || 0) + 1;
      this.syncSubjectWithSelection();
    },

    clearSelection() {
      this.counts = {};
      this.form.subject = '';
    },

    syncSubjectWithSelection() {
      const picked = Object.entries(this.counts)
        .filter(([, qty]) => qty > 0)
        .map(([name, qty]) => `${name} x${qty}`);
      if (picked.length) {
        this.form.subject = `Booking: ${picked.join(', ')} (${this.formattedTotal})`;
      }
    },

    bookPackage(pkgName) {
      this.form.subject = `Inquiry for: ${pkgName}`;
      this.switchView('contact');
    },

    // Gallery helpers
    openLightbox(photo) {
      this.lightboxPhoto = photo;
      document.getElementById('lightbox').showModal();
    },
    nextSlide() { this.slideIdx = (this.slideIdx + 1) % this.photos.length; },
    prevSlide() { this.slideIdx = (this.slideIdx - 1 + this.photos.length) % this.photos.length; },

    // Leaflet Map API
    initMap() {
      if (!window.L) return;
      if (!this.mapInstance) {
        const mapContainer = document.getElementById('worldMap');
        if (!mapContainer) return;
        this.mapInstance = L.map(mapContainer).setView([35.1366, 129.0844], 12);
        this.updateMapTiles();
        this.busanSpots.forEach((s) => {
          L.marker([s.lat, s.lng]).addTo(this.mapInstance).bindPopup(`<strong>${s.name}</strong><br>${s.desc}`);
        });
        this.worldHubs.forEach((h) => {
          L.circleMarker([h.lat, h.lng], { radius: 7, color: '#e4572e', fillOpacity: 0.85 })
            .addTo(this.mapInstance)
            .bindPopup(`<strong>${h.name}</strong><br>International Traveler Hub`);
        });
      }
      setTimeout(() => this.mapInstance.invalidateSize(), 60);
    },

    updateMapTiles() {
      if (!this.mapInstance) return;
      if (this.tileLayer) this.mapInstance.removeLayer(this.tileLayer);
      const url = this.theme === 'dark'
        ? 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
        : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
      this.tileLayer = L.tileLayer(url, { maxZoom: 19, attribution: '&copy; OpenStreetMap' }).addTo(this.mapInstance);
    },

    focusMapSpot(index) {
      this.switchView('map');
      this.$nextTick(() => {
        const spot = this.busanSpots[index] || this.busanSpots[0];
        this.activePin = spot.name;
        this.mapInfo = spot.desc;
        this.distanceText = `Coordinates: ${spot.lat.toFixed(4)}° N, ${spot.lng.toFixed(4)}° E`;
        if (this.mapInstance) this.mapInstance.flyTo([spot.lat, spot.lng], 14);
      });
    },

    focusWorldHub(hub) {
      this.activePin = hub.name;
      const km = this.calcDistanceKm(hub.lat, hub.lng, 35.1366, 129.0844);
      this.mapInfo = `Traveler origin hub: ${hub.name}`;
      this.distanceText = `Direct distance to Busan HQ: ${km.toLocaleString('en-US')} km`;
      if (this.mapInstance) {
        if (this.routeLayer) this.mapInstance.removeLayer(this.routeLayer);
        this.routeLayer = L.polyline([[hub.lat, hub.lng], [35.1366, 129.0844]], { color: '#e4572e', dashArray: '6, 8' }).addTo(this.mapInstance);
        this.mapInstance.fitBounds(this.routeLayer.getBounds(), { padding: [40, 40] });
      }
    },

    drawBusanRoute() {
      if (!this.mapInstance) return;
      if (this.routeLayer) this.mapInstance.removeLayer(this.routeLayer);
      const coords = this.busanSpots.map((s) => [s.lat, s.lng]);
      this.routeLayer = L.polyline(coords, { color: '#12626d', weight: 4 }).addTo(this.mapInstance);
      this.mapInstance.fitBounds(this.routeLayer.getBounds(), { padding: [35, 35] });
      this.activePin = 'All 5 Busan Tour Stops';
      this.mapInfo = 'Connected route across Namgu, Igidae, Sogeum, Bongrisan & Geumnyeonsan.';
      this.distanceText = '5 One-Day Packages • ₩50,000 – ₩150,000';
    },

    calcDistanceKm(lat1, lon1, lat2, lon2) {
      const toRad = (v) => (v * Math.PI) / 180;
      const R = 6371;
      const dLat = toRad(lat2 - lat1);
      const dLon = toRad(lon2 - lon1);
      const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
      return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
    },

    // ===== Dynamic Knowledge-Base AI Engine (Zero Hardcoded Replies) =====
    generateDynamicReply(query) {
      const clean = query.toLowerCase().trim();
      const tokens = clean.split(/[^a-z0-9가-힣]+/).filter((w) => w.length > 1);

      if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(clean)) {
        return {
          text: 'Hello! Welcome to SAS Cosmous Tours & Travels. I can help with tour choices, prices, schedules, meeting points, booking, and cancellations.',
          action: { label: 'View Available Tours', type: 'view', payload: 'tours' }
        };
      }

      if (/thank|thanks|appreciate/.test(clean)) {
        return {
          text: 'You are welcome! Let me know if you need help choosing a tour or making a booking.',
          action: { label: 'Open Tour Builder', type: 'view', payload: 'tours' }
        };
      }

      if (/meet|meeting point|where.*start|where.*go|location/.test(clean)) {
        return {
          text: 'The meeting point is Yongho-ro in Nam-gu, Busan. The exact arrangement can be confirmed when you contact the guide.',
          action: { label: 'Go to Contact Form', type: 'view', payload: 'contact' }
        };
      }

      if (/long|duration|hours|time.*tour|schedule/.test(clean)) {
        return {
          text: 'Tours are one-day experiences. The sample schedule runs from 09:00 to around 13:00, with briefing, exploration, and a rest stop.',
          action: { label: 'View Day Schedule', type: 'schedule', payload: 'schedule' }
        };
      }

      if (/gear|equipment|bring|wear|what.*need/.test(clean)) {
        return {
          text: 'Hiking gear is included in the Geumnyeonsan package. Other walking or cycling tours require standard walking or suitable cycling attire.',
          action: { label: 'View Geumnyeonsan', type: 'book', payload: 'Geumnyeonsan' }
        };
      }

      if (/book|reserve|reservation|booking|how.*join/.test(clean)) {
        return {
          text: 'You can choose a package in the Tour Builder and add it to your booking summary. For final confirmation, use the contact form, email, or phone.',
          action: { label: 'Open Tour Builder', type: 'view', payload: 'tours' }
        };
      }

      if (/cancel|change|reschedule|refund/.test(clean)) {
        return {
          text: 'Please contact SAS Cosmous Tours & Travels to discuss changing or cancelling a booking. Email sascosmostours@gmail.com or call 010-6718-0503.',
          action: { label: 'Go to Contact Form', type: 'view', payload: 'contact' }
        };
      }

      if (/rain|weather|bad weather/.test(clean)) {
        return {
          text: 'Outdoor routes can be affected by weather. Please contact the guide before the tour to confirm the route and weather arrangements.',
          action: { label: 'Contact the Guide', type: 'view', payload: 'contact' }
        };
      }

      // 1. Price / budget filtering (e.g., "under 100000", "cheap", "50,000", "price")
      const numMatch = clean.replace(/,/g, '').match(/\b(50000|100000|150000|\d{5,6})\b/);
      if (numMatch || /cheap|budget|afford|lowest|start/.test(clean)) {
        const cap = numMatch ? Number(numMatch[1]) : Math.min(...this.packages.map((p) => p.price));
        const matches = this.packages.filter((p) => p.price <= cap);
        if (matches.length) {
          const summary = matches.map((p) => `${p.name} (${p.priceLabel}, ${p.tag})`).join('; ');
          return {
            text: `Found ${matches.length} tour(s) at or under ₩${cap.toLocaleString('en-US')}: ${summary}.`,
            action: { label: `Book ${matches[0].name}`, type: 'book', payload: matches[0].name }
          };
        }
      }

      if (/all|list|packages|tours|options|menu|price|cost/.test(clean) && !this.packages.some((p) => clean.includes(p.id))) {
        const list = this.packages.map((p) => `${p.name} (${p.priceLabel})`).join(' • ');
        return {
          text: `Available day tours (${this.packages.length}): ${list}.`,
          action: { label: 'Open Tour Builder', type: 'view', payload: 'tours' }
        };
      }

      // 2. Score every package, itinerary step, FAQ, and map hub dynamically
      const candidates = [
        ...this.packages.map((p) => ({
          source: `${p.name} ${p.activity} ${p.tag} ${p.gear} ${p.desc} ${p.priceLabel}`,
          text: `${p.name} (${p.tag}, ${p.priceLabel}/day): ${p.desc} ${p.gear}. Extra services available on request.`,
          action: { label: `Book ${p.name}`, type: 'book', payload: p.name }
        })),
        ...this.itinerary.map((s) => ({
          source: `${s.time} ${s.place} ${s.title} ${s.detail} schedule timeline`,
          text: `At ${s.time} (${s.place} — ${s.duration}): ${s.title}. ${s.detail}`,
          action: { label: 'View Day Schedule', type: 'schedule', payload: 'schedule' }
        })),
        ...this.faqs.map((f) => ({
          source: `${f.q} ${f.a} contact phone email address hq yongho`,
          text: `${f.a}`,
          action: { label: 'Go to Contact Form', type: 'view', payload: 'contact' }
        })),
        ...this.worldHubs.map((h) => {
          const km = this.calcDistanceKm(h.lat, h.lng, 35.1366, 129.0844);
          return {
            source: `${h.name} flight distance hub map`,
            text: `${h.name} is approximately ${km.toLocaleString('en-US')} km from our Yongho-ro HQ in Busan.`,
            action: { label: `Show ${h.name} on Map`, type: 'hub', payload: h }
          };
        })
      ];

      let best = null;
      let bestScore = 0;

      for (const item of candidates) {
        const hay = item.source.toLowerCase();
        let score = 0;
        for (const t of tokens) {
          if (hay.includes(t)) score += t.length;
        }
        if (score > bestScore) {
          bestScore = score;
          best = item;
        }
      }

      if (best && bestScore >= 3) {
        return { text: best.text, action: best.action };
      }

      // Fallback built dynamically from available data keys
      const topics = this.packages.map((p) => p.name).join(', ');
      return {
        text: `I couldn't find "${query}" in our current tour records. Available topics include: ${topics}, daily schedule (09:00–13:00), or distance from world hubs.`,
        action: { label: 'Browse All Tours', type: 'view', payload: 'tours' }
      };
    },

    sendChat() {
      const clean = this.chatInput.trim();
      if (!clean) return;
      this.chatInput = '';
      this.messages.push({ role: 'user', text: clean });
      const reply = this.generateDynamicReply(clean);
      this.messages.push({ role: 'bot', text: reply.text, action: reply.action });
      this.$nextTick(() => {
        const box = document.getElementById('aiMessages');
        if (box) box.scrollTop = box.scrollHeight;
      });
    },

    sendSuggestion(question) {
      this.chatInput = question;
      this.sendChat();
    },

    runChatAction(action) {
      if (!action) return;
      if (action.type === 'book') this.bookPackage(action.payload);
      if (action.type === 'view') this.switchView(action.payload);
      if (action.type === 'schedule') {
        this.switchView('tours');
        this.tourSubTab = 'schedule';
      }
      if (action.type === 'hub') {
        this.switchView('map');
        this.$nextTick(() => this.focusWorldHub(action.payload));
      }
    },

    // Contact Form Validation
    submitBooking() {
      this.formStatus = '';
      this.formStatusType = '';
      const name = this.form.name.trim();
      const email = this.form.email.trim();
      const msg = this.form.message.trim();

      if (!name || !email || !msg) {
        this.formStatusType = 'err';
        this.formStatus = 'Please fill in your name, email, and message.';
        return;
      }
      if (!email.includes('@')) {
        this.formStatusType = 'err';
        this.formStatus = 'Please enter a valid email address.';
        return;
      }

      const body = `Name: ${name}\nEmail: ${email}\n\n${msg}`;
      const sub = this.form.subject.trim() || 'Tour inquiry';
      window.location.href = `mailto:sascosmostours@gmail.com?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(body)}`;
      this.formStatusType = 'success';
      this.formStatus = `Thanks, ${name}. Your email app should open with the message ready to send.`;
      this.form = { name: '', email: '', subject: '', message: '' };
    }
  };
}
