export const products = [
  {
    id: 1, slug: 'kashmiri-honey-kulfi',
    name: 'Kashmiri Honey Kulfi', nameMr: 'काश्मिरी हनी कुल्फी',
    category: 'Kulfi', weight: '80g', price: 40,
    description: 'Rich saffron-infused kulfi with pure Kashmiri honey and pistachios.',
    descriptionMr: 'काश्मिरी केशर आणि मधाने बनवलेली समृद्ध कुल्फी.',
    img: 'https://images.unsplash.com/photo-1567206563114-c179706f7d57?w=600&h=400&fit=crop&auto=format',
    badge: 'bestseller', flavour: 'Honey',
  },
  {
    id: 2, slug: 'chocobar',
    name: 'Chocobar', nameMr: 'चॉकोबार',
    category: 'Choco bar', weight: '60g', price: 30,
    description: 'Creamy vanilla ice cream coated in rich Belgian chocolate.',
    descriptionMr: 'बेल्जियन चॉकलेटमध्ये व्हॅनिला आइसक्रीम.',
    img: 'https://images.unsplash.com/photo-1548365328-8c6db3220e4c?w=600&h=400&fit=crop&auto=format',
    badge: null, flavour: 'Chocolate',
  },
  {
    id: 3, slug: 'mango-cup',
    name: 'Mango Cup', nameMr: 'आंबा कप',
    category: 'Cup', weight: '100ml', price: 32,
    description: 'Alphonso mango pulp blended into a smooth, refreshing cup.',
    descriptionMr: 'हापूस आंब्याच्या रसाने बनवलेला कप.',
    img: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600&h=400&fit=crop&auto=format',
    badge: 'new', flavour: 'Mango',
  },
  {
    id: 4, slug: 'strawberry-cone',
    name: 'Strawberry Cone', nameMr: 'स्ट्रॉबेरी कोन',
    category: 'Cone', weight: '90g', price: 35,
    description: 'Fresh strawberry ice cream in a crispy waffle cone.',
    descriptionMr: 'क्रिस्पी कोनमध्ये स्ट्रॉबेरी आइसक्रीम.',
    img: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=600&h=400&fit=crop&auto=format',
    badge: null, flavour: 'Strawberry',
  },
  {
    id: 5, slug: 'family-pack-vanilla',
    name: 'Vanilla Family Pack', nameMr: 'व्हॅनिला फॅमिली पॅक',
    category: 'Family pack', weight: '500ml', price: 120,
    description: 'Classic vanilla ice cream for the whole family.',
    descriptionMr: 'संपूर्ण कुटुंबासाठी क्लासिक व्हॅनिला.',
    img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&h=400&fit=crop&auto=format',
    badge: 'popular', flavour: 'Vanilla',
  },
  {
    id: 6, slug: 'kesar-pista-kulfi',
    name: 'Kesar Pista Kulfi', nameMr: 'केशर पिस्ता कुल्फी',
    category: 'Kulfi', weight: '80g', price: 45,
    description: 'Traditional kulfi with saffron and crushed pistachios.',
    descriptionMr: 'केशर आणि पिस्त्याने बनवलेली पारंपारिक कुल्फी.',
    img: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=600&h=400&fit=crop&auto=format',
    badge: null, flavour: 'Kesar',
  },
  {
    id: 7, slug: 'butterscotch-cup',
    name: 'Butterscotch Cup', nameMr: 'बटरस्कॉच कप',
    category: 'Cup', weight: '100ml', price: 32,
    description: 'Smooth butterscotch ice cream with caramel swirls.',
    descriptionMr: 'कॅरामेलसह स्मूथ बटरस्कॉच.',
    img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&h=400&fit=crop&auto=format',
    badge: null, flavour: 'Butterscotch',
  },
  {
    id: 8, slug: 'choco-vanilla-cone',
    name: 'Choco Vanilla Cone', nameMr: 'चॉको व्हॅनिला कोन',
    category: 'Cone', weight: '90g', price: 38,
    description: 'Double flavour cone — chocolate and vanilla swirl.',
    descriptionMr: 'चॉकलेट आणि व्हॅनिला स्विर्ल कोन.',
    img: 'https://images.unsplash.com/photo-1538489949601-cbabf5b0c105?w=600&h=400&fit=crop&auto=format',
    badge: null, flavour: 'Chocolate',
  },
];

export const categories = ['Ice cream', 'Cup', 'Cone', 'Choco bar', 'Family pack', 'Kulfi'];
export const flavours = ['Mango', 'Chocolate', 'Strawberry', 'Vanilla', 'Honey', 'Kesar', 'Butterscotch'];
export const weights = ['50g', '60g', '80g', '90g', '100ml', '120g', '500ml'];

export const reviews = [
  { id: 1, name: 'Priya Deshmukh', city: 'Pune', text: 'The Kashmiri Honey Kulfi is absolutely divine! My kids love it.', rating: 5, avatar: 'PD' },
  { id: 2, name: 'Rahul Patil', city: 'Nashik', text: 'Best quality kulfi at a great price. Delivery was on time!', rating: 5, avatar: 'RP' },
  { id: 3, name: 'Sunita Jadhav', city: 'Solapur', text: 'Pure ingredients, great taste. We order every week from our shop.', rating: 4, avatar: 'SJ' },
  { id: 4, name: 'Anand More', city: 'Satara', text: 'Excellent product and reliable distribution. Highly recommend!', rating: 5, avatar: 'AM' },
];

export const users = [
  { id: 1, name: 'Vijay Kulkarni', phone: '9876543210', email: 'vijay@gmail.com', business: 'Vijay Sweets', city: 'Pune', type: 'Distributor', status: 'Approved', gst: '27AAACV0123A1Z5' },
  { id: 2, name: 'Meena Sawant', phone: '9765432109', email: 'meena@gmail.com', business: 'Meena Store', city: 'Nashik', type: 'Retailer', status: 'Pending', gst: '' },
  { id: 3, name: 'Suresh Gaikwad', phone: '9654321098', email: 'suresh@gmail.com', business: 'Gaikwad Distributors', city: 'Satara', type: 'Distributor', status: 'Approved', gst: '27AABCG4567B1Z2' },
  { id: 4, name: 'Lata Bhor', phone: '9543210987', email: 'lata@gmail.com', business: 'Lata Ice Cream', city: 'Solapur', type: 'Retailer', status: 'Disabled', gst: '' },
  { id: 5, name: 'Ganesh Thorat', phone: '9432109876', email: 'ganesh@gmail.com', business: 'Thorat Traders', city: 'Kolhapur', type: 'Distributor', status: 'Pending', gst: '' },
];

export const inquiries = [
  { id: 1, name: 'Rajesh Pawar', phone: '9821345670', city: 'Ahmednagar', message: 'Interested in bulk order for Kashmiri Honey Kulfi and Chocobar.', status: 'New', date: '2026-09-18', type: 'Distributor' },
  { id: 2, name: 'Shruti Bane', phone: '9712345678', city: 'Latur', message: 'Need pricing for family packs. We run a retail shop.', status: 'Contacted', date: '2026-09-17', type: 'Retailer' },
  { id: 3, name: 'Manoj Shinde', phone: '9603456789', city: 'Osmanabad', message: 'Want to become a distributor in Osmanabad area.', status: 'Closed', date: '2026-09-15', type: 'Distributor' },
  { id: 4, name: 'Kavita Nimse', phone: '9504567890', city: 'Beed', message: 'Interested in franchise for Beed.', status: 'New', date: '2026-09-19', type: 'Franchise' },
];

export const dispatches = [
  { id: 'D001', destination: 'Pune – Vijay Kulkarni', date: '2026-09-19', driver: 'Sunil Kamble', vehicle: 'MH-12 AB 3456', items: [{name:'Kashmiri Honey Kulfi', qty:200},{name:'Chocobar',qty:150}], status: 'In Transit' },
  { id: 'D002', destination: 'Nashik – Meena Sawant', date: '2026-09-18', driver: 'Ramesh Shinde', vehicle: 'MH-09 CD 7890', items: [{name:'Mango Cup',qty:100},{name:'Kesar Pista Kulfi',qty:80}], status: 'Delivered' },
  { id: 'D003', destination: 'Satara – Suresh Gaikwad', date: '2026-09-17', driver: 'Pravin Jadhav', vehicle: 'MH-11 EF 1234', items: [{name:'Vanilla Family Pack',qty:50}], status: 'Delivered' },
];

export const stock = [
  { id: 1, name: 'Kashmiri Honey Kulfi', nameMr: 'काश्मिरी हनी कुल्फी', qty: 320, minQty: 100, unit: 'pcs', status: 'ok' },
  { id: 2, name: 'Chocobar', nameMr: 'चॉकोबार', qty: 85, minQty: 100, unit: 'pcs', status: 'low' },
  { id: 3, name: 'Mango Cup', nameMr: 'आंबा कप', qty: 420, minQty: 150, unit: 'pcs', status: 'ok' },
  { id: 4, name: 'Strawberry Cone', nameMr: 'स्ट्रॉबेरी कोन', qty: 30, minQty: 80, unit: 'pcs', status: 'critical' },
  { id: 5, name: 'Vanilla Family Pack', nameMr: 'व्हॅनिला फॅमिली पॅक', qty: 180, minQty: 50, unit: 'pcs', status: 'ok' },
  { id: 6, name: 'Kesar Pista Kulfi', nameMr: 'केशर पिस्ता कुल्फी', qty: 110, minQty: 100, unit: 'pcs', status: 'ok' },
  { id: 7, name: 'Butterscotch Cup', nameMr: 'बटरस्कॉच कप', qty: 60, minQty: 80, unit: 'pcs', status: 'low' },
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
  { name: 'Kashmiri Kulfi', sales: 3200 },
  { name: 'Chocobar', sales: 2800 },
  { name: 'Mango Cup', sales: 2400 },
  { name: 'Kesar Pista', sales: 1900 },
  { name: 'Vanilla Pack', sales: 1400 },
  { name: 'Strawberry Cone', sales: 1100 },
];

export const franchiseStock = [
  { id: 1, name: 'Kashmiri Honey Kulfi', received: 200, sold: 140, left: 60, daysLeft: 3, status: 'amber' },
  { id: 2, name: 'Chocobar', received: 150, sold: 80, left: 70, daysLeft: 5, status: 'green' },
  { id: 3, name: 'Mango Cup', received: 100, sold: 98, left: 2, daysLeft: 0, status: 'red' },
  { id: 4, name: 'Kesar Pista Kulfi', received: 80, sold: 30, left: 50, daysLeft: 8, status: 'green' },
  { id: 5, name: 'Vanilla Family Pack', received: 40, sold: 35, left: 5, daysLeft: 1, status: 'red' },
];

export const districts = [
  'Pune', 'Nashik', 'Satara', 'Solapur', 'Kolhapur', 'Ahmednagar', 'Sangli',
  'Latur', 'Osmanabad', 'Beed', 'Aurangabad', 'Jalgaon', 'Raigad', 'Thane',
];
