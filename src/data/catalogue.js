import list from './storefronts.json';
export const categories = ['Fashion', 'Beauty and Cosmetics', 'Electronics', 'Lifestyle', 'Home and Living', 'General Retail', 'Food and Beverage'];
const t = (order, name, category, demo, description) => ({ id: `sf-${order}`, name, slug: name.toLowerCase(), category, description, demo, order, gallery: [], features: [], functionality: [], customization: ['Brand colours and logo', 'Content and product categories'], startingPrice: 'Confirmed on enquiry', published: true, featured: order < 4, added: '2026-12-25' });
export const storefronts = [
    t(1, 'Maison', 'Fashion', 'https://maison.itssomehai.workers.dev/', 'A fashion and lifestyle storefront.'),
    t(2, 'Bloomora', 'Beauty and Cosmetics', 'https://bloomora.itssomehai.workers.dev/', 'A beauty and lifestyle storefront.'),
    t(3, 'TechVault', 'Electronics', 'https://techvault.itssomehai.workers.dev/', 'An electronics storefront.'),
    t(4, 'StyleCraft', 'Fashion', 'https://stylecraft.sushma906041.workers.dev/', 'A fashion e-commerce storefront.')
];
// Replace with GET /api/storefronts when the backend exists.
export const getStorefronts = () => storefronts.filter(s => s.published).sort((a, b) => a.order - b.order);
export const packages = [
    ['Ready-Made Storefront', 'Starting from under $100', 'Template, branding, basic listings, responsive pages. Eligible standard projects: 24 hours after all content and approvals.'],
    ['Essential Website', '$100–$300', 'Business or landing pages, contact form, basic SEO, small fixes.'],
    ['Business E-commerce', '$300–$1,000', 'Catalogue, cart, checkout, payment gateway, basic orders and inventory.'],
    ['Managed Commerce Growth', '$1,000–$3,000', 'Custom platform, accounts, dashboard, automation, agreed ongoing support.'],
    ['Advanced Commerce', '$3,000–$10,000+', 'Complex workflows, large catalogues, cloud architecture, custom software.']
];

// EcomDive storefronts are managed in storefronts.json.
for (const s of storefronts) s.featured = false;
storefronts.push(...list.map(s => ({ ...s, id: s.slug, demo: s.domain || s.design, image: `/assets/storefronts/${s.slug}/desktop.webp`, gallery: [], features: [], functionality: [], customization: ['Brand colours and logo', 'Layout and content', 'Product categories'], startingPrice: 'Confirmed on enquiry', published: true, added: '2026-12-30' })));
