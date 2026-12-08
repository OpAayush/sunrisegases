(() => {
  if (typeof navigator === 'undefined' || !navigator.modelContext || typeof navigator.modelContext.registerTool !== 'function') {
    return;
  }

  const controller = new AbortController();
  const { signal } = controller;
  window.addEventListener('pagehide', () => controller.abort(), { once: true });

  let catalogPromise = null;
  const loadCatalog = () => {
    if (!catalogPromise) {
      catalogPromise = fetch('/feeds/openai-products.jsonl')
        .then((r) => (r.ok ? r.text() : ''))
        .then((txt) =>
          txt
            .split('\n')
            .filter(Boolean)
            .map((line) => {
              try {
                return JSON.parse(line);
              } catch {
                return null;
              }
            })
            .filter(Boolean)
        )
        .catch(() => []);
    }
    return catalogPromise;
  };

  navigator.modelContext.registerTool(
    {
      name: 'search_products',
      description: 'Search Sunrise Gases catalog of industrial, medical, specialty, cryogenic, refrigerant, welding, equipment, and fire safety products in Nagpur.',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Product name, gas, or keyword (e.g. oxygen, argon, dry ice, medical, helium)' },
          limit: { type: 'number', description: 'Max number of matching products to return (default 10)' }
        },
        required: ['query']
      },
      async execute({ query, limit = 10 }) {
        const items = await loadCatalog();
        const q = String(query || '').toLowerCase().trim();
        const max = Math.max(1, Math.min(Number(limit) || 10, 30));
        const matches = items
          .filter((p) => {
            const hay = `${p.title || ''} ${p.description || ''} ${p.product_category || ''}`.toLowerCase();
            return q ? hay.includes(q) : true;
          })
          .slice(0, max)
          .map((p) => ({
            title: p.title,
            category: p.product_category,
            url: p.url,
            availability: p.availability,
            description: p.description
          }));
        return { count: matches.length, products: matches };
      }
    },
    { signal }
  );

  navigator.modelContext.registerTool(
    {
      name: 'get_contact_info',
      description: 'Get Sunrise Gases phone numbers, WhatsApp, email, Sadar office and MIDC Hingna Road godown addresses, and 24x7 Nagpur delivery coverage.',
      inputSchema: { type: 'object', properties: {} },
      async execute() {
        return {
          name: 'Sunrise Gases',
          primaryPhone: '+91-7743916090',
          whatsappPhone: '+91-9422416090',
          email: 'info@sunrisegases.com',
          hours: '24 hours, 7 days a week',
          serviceArea: 'Nagpur and up to 200 km across Vidarbha',
          locations: [
            { name: 'Sadar Office', address: 'Meghraj Chawl, 212A, Gandhi Chowk, Sadar, Nagpur 440001' },
            { name: 'MIDC Hingna Road Office & Godown', address: 'Sharma Engineering Works, W52, MIDC, Hingna Road, Nagpur 440016' }
          ]
        };
      }
    },
    { signal }
  );

  navigator.modelContext.registerTool(
    {
      name: 'build_quote_link',
      description: 'Generate a pre-filled WhatsApp quote link and phone dial link for ordering or refilling gas cylinders from Sunrise Gases in Nagpur.',
      inputSchema: {
        type: 'object',
        properties: {
          product: { type: 'string', description: 'Gas or product name' },
          quantity: { type: 'string', description: 'Cylinder size or quantity' },
          location: { type: 'string', description: 'Delivery area in Nagpur or Vidarbha' }
        },
        required: ['product']
      },
      async execute({ product, quantity = '', location = 'Nagpur' }) {
        const text = `Hi Sunrise Gases, I need ${product}${quantity ? ` (${quantity})` : ''} in ${location}. Please share availability and quote.`;
        return {
          whatsappUrl: `https://wa.me/919422416090?text=${encodeURIComponent(text)}`,
          telUrl: 'tel:+917743916090',
          contactPage: 'https://sunrisegases.com/contact/'
        };
      }
    },
    { signal }
  );
})();
