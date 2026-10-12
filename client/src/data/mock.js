// ---------------------------------------------------------------------------
// Demo data for the website.
//
// - `products` and `reviews` are loaded into the database by server/prisma/seed.js
//   (command: npx prisma db seed). The public website reads them from the database.
// - Everything below them is still demo data used by the admin and franchise pages
//   until those pages are connected to the database.
//
// To confirm with the owner: prices, weights and descriptions of every product.
// ---------------------------------------------------------------------------

export const products = [
  {
    id: 1, slug: 'kashmiri-honey-kulfi',
    name: 'Kashmiri Honey Kulfi', nameMr: 'काश्मिरी हनी कुल्फी',
    category: 'Kulfi', weight: '80g', price: 40,
    description: 'Rich saffron-infused kulfi with pure Kashmiri honey and pistachios.',
    descriptionMr: 'काश्मिरी केशर आणि मधाने बनवलेली समृद्ध कुल्फी.',
    img: 'https://res.cloudinary.com/w2p40kzt/image/upload/f_auto,q_auto,w_1000/v1791807794/Kashmiri_honey.jpg',
    badge: 'bestseller', flavour: 'Honey',
  },
  {
    id: 2, slug: 'grand-pista',
    name: 'Grand Pista', nameMr: 'ग्रँड पिस्ता',
    category: 'Kulfi', weight: '60g', price: 30,
    description: 'A rich, creamy kulfi loaded with pistachios.',
    descriptionMr: 'पिस्त्याने भरलेली समृद्ध आणि मलाईदार कुल्फी.',
    img: 'https://res.cloudinary.com/w2p40kzt/image/upload/f_auto,q_auto,w_1000/v1791807794/Grand_pista.jpg',
    badge: null, flavour: 'Pista',
  },
  {
    id: 3, slug: 'mango-kulfi',
    name: 'Mango Kulfi', nameMr: 'आंबा कुल्फी',
    category: 'Kulfi', weight: '100ml', price: 32,
    description: 'Smooth, creamy kulfi made with ripe mango.',
    descriptionMr: 'पिकलेल्या आंब्याने बनवलेली मलाईदार कुल्फी.',
    img: 'https://res.cloudinary.com/w2p40kzt/image/upload/f_auto,q_auto,w_1000/v1791807794/Mango.jpg',
    badge: 'new', flavour: 'Mango',
  },
  {
    id: 4, slug: 'gulkand-kulfi',
    name: 'Gulkand Kulfi', nameMr: 'गुलकंद कुल्फी',
    category: 'Kulfi', weight: '90g', price: 35,
    description: 'Traditional kulfi with the sweet, cooling flavour of gulkand (rose petal preserve).',
    descriptionMr: 'गुलकंदाच्या गोड आणि थंडाव्याच्या चवीची पारंपारिक कुल्फी.',
    img: 'https://res.cloudinary.com/w2p40kzt/image/upload/f_auto,q_auto,w_1000/v1791807794/Gulkand.jpg',
    badge: null, flavour: 'Gulkand',
  },
  {
    id: 6, slug: 'pista-kulfi',
    name: 'Pista Kulfi', nameMr: 'पिस्ता कुल्फी',
    category: 'Kulfi', weight: '80g', price: 45,
    description: 'Traditional kulfi with saffron and crushed pistachios.',
    descriptionMr: 'केशर आणि पिस्त्याने बनवलेली पारंपारिक कुल्फी.',
    img: 'https://res.cloudinary.com/w2p40kzt/image/upload/f_auto,q_auto,w_1000/v1791807794/Pista.jpg',
    badge: null, flavour: 'Pista',
  },
  {
    id: 8, slug: 'mawa-kulfi',
    name: 'Mawa Kulfi', nameMr: 'मावा कुल्फी',
    category: 'Kulfi', weight: '90g', price: 38,
    description: 'Traditional kulfi made with thickened milk (mawa), rich and creamy.',
    descriptionMr: 'मावा घालून बनवलेली समृद्ध आणि मलाईदार पारंपारिक कुल्फी.',
    img: 'https://res.cloudinary.com/w2p40kzt/image/upload/f_auto,q_auto,w_1000/v1791807794/Mava.jpg',
    badge: null, flavour: 'Mawa',
  },

  // ---- Removed from the website: these two were sample products from the Figma
  // ---- design and have no photo from the owner. If the owner sells them, copy a
  // ---- block back into the list above (without the // marks) and add a photo link.
  //
  // {
  //   id: 5, slug: 'family-pack-vanilla',
  //   name: 'Vanilla Family Pack', nameMr: 'व्हॅनिला फॅमिली पॅक',
  //   category: 'Family pack', weight: '500ml', price: 120,
  //   description: 'Classic vanilla ice cream for the whole family.',
  //   descriptionMr: 'संपूर्ण कुटुंबासाठी क्लासिक व्हॅनिला.',
  //   img: 'PASTE_CLOUDINARY_LINK_HERE',
  //   badge: 'popular', flavour: 'Vanilla',
  // },
  // {
  //   id: 7, slug: 'butterscotch-cup',
  //   name: 'Butterscotch Cup', nameMr: 'बटरस्कॉच कप',
  //   category: 'Cup', weight: '100ml', price: 32,
  //   description: 'Smooth butterscotch ice cream with caramel swirls.',
  //   descriptionMr: 'कॅरामेलसह स्मूथ बटरस्कॉच.',
  //   img: 'PASTE_CLOUDINARY_LINK_HERE',
  //   badge: null, flavour: 'Butterscotch',
  // },
];

// The Products page filters still read these two lists (see Step 5 to make them automatic).
export const categories = ['Kulfi'];
export const flavours = ['Honey', 'Pista', 'Mango', 'Gulkand', 'Mawa'];
export const weights = ['50g', '60g', '80g', '90g', '100ml', '120g', '500ml'];

export const reviews = [
  { id: 1, name: 'Priya Deshmukh', city: 'Pune', text: 'The Kashmiri Honey Kulfi is absolutely divine! My kids love it.', rating: 5, avatar: 'PD' },
  { id: 2, name: 'Rahul Patil', city: 'Nashik', text: 'Best quality kulfi at a great price. Delivery was on time!', rating: 5, avatar: 'RP' },
  { id: 3, name: 'Sunita Jadhav', city: 'Solapur', text: 'Pure ingredients, great taste. We order every week from our shop.', rating: 4, avatar: 'SJ' },
  { id: 4, name: 'Anand More', city: 'Satara', text: 'Excellent product and reliable distribution. Highly recommend!', rating: 5, avatar: 'AM' },
];

// ---------------------------------------------------------------------------
// Demo data for the admin and franchise pages (not connected to the database yet)
// ---------------------------------------------------------------------------

export const users = [
  { id: 1, name: 'Vijay Kulkarni', phone: '9876543210', email: 'vijay@gmail.com', business: 'Vijay Sweets', city: 'Pune', type: 'Distributor', status: 'Approved', gst: '27AAACV0123A1Z5' },
  { id: 2, name: 'Meena Sawant', phone: '9765432109', email: 'meena@gmail.com', business: 'Meena Store', city: 'Nashik', type: 'Retailer', status: 'Pending', gst: '' },
  { id: 3, name: 'Suresh Gaikwad', phone: '9654321098', email: 'suresh@gmail.com', business: 'Gaikwad Distributors', city: 'Satara', type: 'Distributor', status: 'Approved', gst: '27AABCG4567B1Z2' },
  { id: 4, name: 'Lata Bhor', phone: '9543210987', email: 'lata@gmail.com', business: 'Lata Ice Cream', city: 'Solapur', type: 'Retailer', status: 'Disabled', gst: '' },
  { id: 5, name: 'Ganesh Thorat', phone: '9432109876', email: 'ganesh@gmail.com', business: 'Thorat Traders', city: 'Kolhapur', type: 'Distributor', status: 'Pending', gst: '' },
];

export const inquiries = [
  { id: 1, name: 'Rajesh Pawar', phone: '9821345670', city: 'Ahmednagar', message: 'Interested in bulk order for Kashmiri Honey Kulfi and Grand Pista.', status: 'New', date: '2026-09-18', type: 'Distributor' },
  { id: 2, name: 'Shruti Bane', phone: '9712345678', city: 'Latur', message: 'Need pricing for Mango Kulfi. We run a retail shop.', status: 'Contacted', date: '2026-09-17', type: 'Retailer' },
  { id: 3, name: 'Manoj Shinde', phone: '9603456789', city: 'Osmanabad', message: 'Want to become a distributor in Osmanabad area.', status: 'Closed', date: '2026-09-15', type: 'Distributor' },
  { id: 4, name: 'Kavita Nimse', phone: '9504567890', city: 'Beed', message: 'Interested in franchise for Beed.', status: 'New', date: '2026-09-19', type: 'Franchise' },
];

export const dispatches = [
  { id: 'D001', destination: 'Pune – Vijay Kulkarni', date: '2026-09-19', driver: 'Sunil Kamble', vehicle: 'MH-12 AB 3456', items: [{name:'Kashmiri Honey Kulfi', qty:200},{name:'Grand Pista',qty:150}], status: 'In Transit' },
  { id: 'D002', destination: 'Nashik – Meena Sawant', date: '2026-09-18', driver: 'Ramesh Shinde', vehicle: 'MH-09 CD 7890', items: [{name:'Mango Kulfi',qty:100},{name:'Pista Kulfi',qty:80}], status: 'Delivered' },
  { id: 'D003', destination: 'Satara – Suresh Gaikwad', date: '2026-09-17', driver: 'Pravin Jadhav', vehicle: 'MH-11 EF 1234', items: [{name:'Mawa Kulfi',qty:50}], status: 'Delivered' },
];

export const stock = [
  { id: 1, name: 'Kashmiri Honey Kulfi', nameMr: 'काश्मिरी हनी कुल्फी', qty: 320, minQty: 100, unit: 'pcs', status: 'ok' },
  { id: 2, name: 'Grand Pista', nameMr: 'ग्रँड पिस्ता', qty: 85, minQty: 100, unit: 'pcs', status: 'low' },
  { id: 3, name: 'Mango Kulfi', nameMr: 'आंबा कुल्फी', qty: 420, minQty: 150, unit: 'pcs', status: 'ok' },
  { id: 4, name: 'Gulkand Kulfi', nameMr: 'गुलकंद कुल्फी', qty: 30, minQty: 80, unit: 'pcs', status: 'critical' },
  { id: 5, name: 'Pista Kulfi', nameMr: 'पिस्ता कुल्फी', qty: 110, minQty: 100, unit: 'pcs', status: 'ok' },
  { id: 6, name: 'Mawa Kulfi', nameMr: 'मावा कुल्फी', qty: 60, minQty: 80, unit: 'pcs', status: 'low' },
];

export const workers = [
  { id: 1, name: 'Dnyaneshwar Powar', type: 'Operator', phone: '9876001234', wage: 600, attendance: { '2026-09-19': { present: true, hours: 8 }, '2026-09-18': { present: true, hours: 8 } } },
  { id: 2, name: 'Santosh Kale', type: 'Labourer', phone: '9876002345', wage: 450, attendance: { '2026-09-19': { present: false, hours: 0 }, '2026-09-18': { present: true, hours: 6 } } },
  { id: 3, name: 'Pushpa Mane', type: 'Labourer', phone: '9876003456', wage: 400, attendance: { '2026-09-19': { present: true, hours: 8 }, '2026-09-18': { present: true, hours: 8 } } },
  { id: 4, name: 'Vikram Bhosale', type: 'Operator', phone: '9876004567', wage: 650, attendance: { '2026-09-19': { present: true, hours: 7 }, '2026-09-18': { present: false, hours: 0 } } },
  { id: 5, name: 'Rekha Pawar', type: 'Labourer', phone: '9876005678', wage: 420, attendance: { '2026-09-19': { present: true, hours: 8 }, '2026-09-18': { present: true, hours: 8 } } },
];

export const salesData = [
  { month: 'Oct', sales: 42000 }, { month: 'Nov', sales: 38000 }, { month: 'Dec', sales: 35000 },
  { month: 'Jan', sales: 40000 }, { month: 'Feb', sales: 45000 }, { month: 'Mar', sales: 62000 },
  { month: 'Apr', sales: 88000 }, { month: 'May', sales: 120000 }, { month: 'Jun', sales: 135000 },
  { month: 'Jul', sales: 110000 }, { month: 'Aug', sales: 95000 }, { month: 'Sep', sales: 70000 },
];

export const productSalesData = [
  { name: 'Kashmiri Honey', sales: 3200 },
  { name: 'Grand Pista', sales: 2800 },
  { name: 'Mango Kulfi', sales: 2400 },
  { name: 'Pista Kulfi', sales: 1900 },
  { name: 'Mawa Kulfi', sales: 1400 },
  { name: 'Gulkand Kulfi', sales: 1100 },
];

export const franchiseStock = [
  { id: 1, name: 'Kashmiri Honey Kulfi', received: 200, sold: 140, left: 60, daysLeft: 3, status: 'amber' },
  { id: 2, name: 'Grand Pista', received: 150, sold: 80, left: 70, daysLeft: 5, status: 'green' },
  { id: 3, name: 'Mango Kulfi', received: 100, sold: 98, left: 2, daysLeft: 0, status: 'red' },
  { id: 4, name: 'Pista Kulfi', received: 80, sold: 30, left: 50, daysLeft: 8, status: 'green' },
  { id: 5, name: 'Mawa Kulfi', received: 40, sold: 35, left: 5, daysLeft: 1, status: 'red' },
];

export const districts = [
  'Pune', 'Nashik', 'Satara', 'Solapur', 'Kolhapur', 'Ahmednagar', 'Sangli',
  'Latur', 'Osmanabad', 'Beed', 'Aurangabad', 'Jalgaon', 'Raigad', 'Thane',
];