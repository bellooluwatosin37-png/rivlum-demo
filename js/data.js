/* 9 Yards Realtors: content taken from their live site (9yardsrealtor.com). Stock images from Unsplash are marked "Illustration". */
var NY = {};
NY.site = 'https://9yardsrealtor.com/wp-content/uploads/';
NY.logo = NY.site + '2025/05/cropped-Logo-Original-1024x482.png';
NY.phone = '+91-9719733333';
NY.tel = 'tel:+919719733333';
NY.mail = 'info@9yardsrealtor.com';
NY.addr = '3rd Floor, Sai Plaza, Sahastradhara Road, Dehradun';
NY.own = 'https://michael-unlikelytechnology.web.app/';
NY.un = function (id, w) { return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + (w || 1600) + '&q=75'; };
NY.img = {
  hero1: '1795803942914-b42248d39e2a',
  hero2: '1542708993627-b6e5bbae43c4',
  hero3: '1595433306946-233f47e4af3a',
  villa: '1706855203772-c249b75fe016',
  villa2: '1721815693498-cc28507c0ba2',
  apt1: '1624204386084-dd8c05e32226',
  apt2: '1551361415-69c87624334f',
  pool: '1571896349842-33c89424de2d',
  ridge: '1672917585946-339e22ac54dc',
  terrace: '1704916902292-2d9eae6cd667',
  hills: '1764428950478-deb290c90fe2'
};
NY.amen = [
  ['Surveillance system', 'cam'], ['24x7 security', 'shield'], ['Children\u2019s play area', 'play'], ['Landscape garden', 'leaf'],
  ['Firefighting system', 'fire'], ['AC community hall', 'hall'], ['Swimming pool', 'pool'], ['Fitness centre', 'gym']
];
var w = function (p) { return NY.site + p; };
NY.projects = [
  {
    id: 'blossom-farms', name: 'Blossom Farms', short: 'Blossom Farms', type: 'farm', typeLabel: 'Farm and villa plots', flagship: true,
    area: 'Sunderpur', where: 'Sunderpur, 1.8 km from the Delhi\u2013Dehradun Expressway', offset: '1.8 km from the Delhi\u2013Dehradun Expressway',
    lead: 'Step into a world of luxurious living and beautifully crafted spaces.',
    body: 'A secure gated community with wide internal roads, a clubhouse, swimming pool, kids\u2019 play area and natural orchards. The aim is a peaceful, family-friendly place where luxury meets sustainability.',
    facts: [['Roads', '30 ft wide'], ['Utilities', 'Water and electricity connection'], ['Status', 'Ready to build'], ['Buyers', 'NRI friendly']],
    cover: NY.un(NY.img.villa, 1400), coverTag: 'Illustration', gallery: [NY.un(NY.img.villa, 1400), NY.un(NY.img.pool, 1400), NY.un(NY.img.villa2, 1400), NY.un(NY.img.terrace, 1400)], galleryTag: 'Illustrations',
    amenities: [0, 1, 2, 3, 4, 5, 6, 7]
  },
  {
    id: 'ats-heavenly-foothills', name: '1900 sq yd plotted area near ATS Heavenly Foothills', short: 'Near ATS Heavenly Foothills', type: 'residential', typeLabel: 'Residential plots', flagship: false,
    area: 'Sahastradhara Road', where: 'Near ATS Heavenly Foothills, Sahastradhara Road, Dehradun', offset: 'Next to ATS Heavenly Foothills',
    lead: 'Looking to build luxury builder floors or invest in high-potential land?',
    body: 'This premium 1900 sq yd plotted area suits upscale development in a peaceful and well-connected location.',
    facts: [['Plot size', '1900 sq yd area'], ['Best for', 'Builder floors and investment'], ['Road', 'Sahastradhara Road'], ['Visit', 'Guided site visits']],
    cover: w('2025/07/WhatsApp-Image-2025-05-21-at-13.34.14-1.jpeg'), coverTag: 'Site photo',
    gallery: ['2025/07/WhatsApp-Image-2025-05-21-at-13.34.27.jpeg', '2025/07/WhatsApp-Image-2025-05-21-at-13.34.26.jpeg', '2025/07/WhatsApp-Image-2025-05-21-at-13.34.21.jpeg', '2025/07/WhatsApp-Image-2025-05-21-at-13.34.15-1.jpeg', '2025/07/WhatsApp-Image-2025-05-21-at-13.34.12.jpeg', '2025/07/WhatsApp-Image-2025-05-21-at-13.34.09-1.jpeg'].map(w), galleryTag: 'Site photos',
    amenities: []
  },
  {
    id: 'r3-land-nagal-hatnala', name: 'R3 land at Nagal Hatnala', short: 'R3 land, Nagal Hatnala', type: 'residential', typeLabel: 'Residential plots', flagship: false,
    area: 'Nagal Hatnala', where: 'Nagal Hatnala, Dehradun, 1 km from Sahastradhara Road', offset: '1 km from Sahastradhara Road',
    lead: 'The perfect plot to build your dream home or invest in a growing location.',
    body: 'A residential R3 plot at Nagal Hatnala, just 1 km from Sahastradhara Road, with excellent value and peaceful surroundings.',
    facts: [['Category', 'Residential R3'], ['Distance', '1 km from Sahastradhara Road'], ['Area', 'Nagal Hatnala'], ['Visit', 'Guided site visits']],
    cover: w('2019/10/WhatsApp-Image-2025-05-21-at-13.11.45.jpeg'), coverTag: 'Site photo',
    gallery: ['2019/10/WhatsApp-Image-2025-05-21-at-13.11.42-1.jpeg', '2019/10/WhatsApp-Image-2025-05-21-at-13.11.44-1.jpeg', '2019/10/WhatsApp-Image-2025-05-21-at-13.11.45-1.jpeg', '2019/10/WhatsApp-Image-2025-05-21-at-13.11.40-1.jpeg', '2019/10/WhatsApp-Image-2025-05-21-at-13.11.39-1.jpeg', '2019/10/WhatsApp-Image-2025-05-21-at-13.11.38.jpeg'].map(w), galleryTag: 'Site photos',
    amenities: []
  },
  {
    id: 'kirsali-chowk', name: 'Plot near Kirsali Chowk, Kulhan, Karanpur', short: 'Kirsali Chowk, Karanpur', type: 'residential', typeLabel: 'Residential plot', flagship: false,
    area: 'Sahastradhara Road', where: 'Kirsali Chowk\u2013Kulhan\u2013Karanpur belt, Sahastradhara Road, Dehradun', offset: '80 m off Sahastradhara Road',
    lead: 'Tranquil surroundings with city convenience.',
    body: 'Just 80 metres off Sahastradhara Road in the sought-after Kirsali Chowk\u2013Kulhan\u2013Karanpur belt. A 30 ft internal road gives easy access for vehicles and future development, and the green, low-noise neighbourhood is healthy to live in.',
    facts: [['Distance', '80 m off Sahastradhara Road'], ['Internal road', '30 ft'], ['Setting', 'Green, low-noise'], ['Visit', 'Guided site visits']],
    cover: NY.un(NY.img.hero2, 1400), coverTag: 'Illustration',
    gallery: [NY.un(NY.img.hero2, 1400), NY.un(NY.img.terrace, 1400), NY.un(NY.img.hero1, 1400)], galleryTag: 'Illustrations, site photos on request',
    amenities: []
  },
  {
    id: 'danda-nooriwala', name: 'Near Danda Nooriwala, Sahastradhara Road', short: 'Near Danda Nooriwala', type: 'residential', typeLabel: 'Residential plot', flagship: false,
    area: 'Sahastradhara Road', where: 'Near Danda Nooriwala, Sahastradhara Road, Dehradun', offset: 'On the Sahastradhara Road belt',
    lead: 'Build your home or invest in a fast-growing part of Dehradun.',
    body: 'A residential plot near Danda Nooriwala with scenic surroundings, great connectivity and long-term value.',
    facts: [['Category', 'Residential plot'], ['Road', 'Sahastradhara Road'], ['Setting', 'Scenic surroundings'], ['Visit', 'Guided site visits']],
    cover: w('2025/07/IMG_20250707_115824142_HDR.jpg'), coverTag: 'Site photo',
    gallery: ['2025/07/IMG_20250707_115824142_HDR.jpg', '2025/07/IMG_20250707_115930869_HDR.jpg', '2025/07/IMG_20250708_173105243_HDR.jpg', '2025/07/IMG_20250708_173352499_HDR.jpg', '2025/07/IMG_20250708_173729484_HDR.jpg', '2025/07/IMG_20250708_173734344_HDR.jpg'].map(w), galleryTag: 'Site photos',
    amenities: []
  }
];
NY.faq = [
  ['What does 9 Yards Realtors offer?', 'Real estate sales, including residential and farmhouse plots, plus consulting, project development and investment guidance in Dehradun.'],
  ['How do I book a plot?', 'Call the team or visit the office. They guide you through the site visit, plot selection, the booking process and the legal formalities.'],
  ['Do you offer site visits?', 'Yes. Guided site visits help you understand the location, the surroundings and the plot options before you decide.'],
  ['Are the plots ready for construction?', 'At Blossom Farms, yes. Plots come with road access, electricity and a water connection.'],
  ['Can I buy more than one plot at Blossom Farms?', 'Yes, subject to availability and legal compliance. There is no limit on the number of plots.'],
  ['Are loans available?', 'Plot loans may be available through select banking partners, depending on eligibility and project approvals. The team can guide you.'],
  ['Can NRI clients invest?', 'Yes. NRI investors are welcome, with help on documentation and virtual tours.'],
  ['Are there pre-launch benefits?', 'Special discounts are offered on pre-launch bookings. Ask the sales team about current offers.']
];
NY.quotes = [
  ['I had a great experience with Nine Yards Realtor. The team was professional, transparent, and helped me find the perfect plot in Dehradun.', 'Amit Sharma', 'Delhi'],
  ['Blossom Farms is a beautiful and peaceful project. The location is excellent and the amenities are well planned.', 'Priya Mehta', 'Chandigarh'],
  ['From the first visit to the final paperwork, everything was smooth. Nine Yards Realtor really delivers on quality and service.', 'Ravi Verma', 'Dehradun']
];
