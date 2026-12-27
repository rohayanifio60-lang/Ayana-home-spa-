import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRAND_NAME,
  SERVICE_SPECS,
  WHATSAPP_DISPLAY_NUMBER,
  WHATSAPP_INTERNATIONAL_NUMBER,
  buildBookingMessage,
  buildWhatsappUrl,
  filterServicesByCategory,
  formatWhatsappDisplay,
} from './booking';

test('contains all 5 requested massage services without prices', () => {
  assert.equal(SERVICE_SPECS.length, 5);
  const names = SERVICE_SPECS.map((s) => s.name);
  assert.deepEqual(names, [
    'Body Massage',
    'Massage Lulur',
    'Massage Totok Wajah',
    'Deep Tissue Massage',
    'Swedish Massage',
  ]);

  // Ensure no price strings (Rp, IDR, $, digits followed by k/rb/000) appear in any spec text
  const pricePattern = /\b(Rp\.?|IDR|\$|\d+[.,]\d{3}|\d+\s*(rb|ribu|k))\b/i;
  for (const service of SERVICE_SPECS) {
    const combined = [
      service.name,
      service.subtitle,
      service.durationLabel,
      service.shortDescription,
      service.fullDescription,
      ...service.benefits,
    ].join(' ');
    assert.equal(
      pricePattern.test(combined),
      false,
      `Found unexpected price-like text in service "${service.name}"`
    );
    assert.ok(
      service.pressureLevel.trim().length > 0,
      `Expected non-empty pressureLevel in service "${service.name}"`
    );
  }
});

test('formats WhatsApp display number cleanly', () => {
  assert.equal(formatWhatsappDisplay(WHATSAPP_DISPLAY_NUMBER), '0814-0161-0376');
  assert.equal(formatWhatsappDisplay('12345'), '12345');
});

test('builds WhatsApp URL targeting official Indonesian number with encoded message', () => {
  const url = buildWhatsappUrl({
    serviceName: 'Swedish Massage',
    therapistPreference: 'Terapis Wanita',
    customerName: 'Budi',
    locationNote: 'Hotel Senayan Kamar 402',
  });

  assert.ok(url.startsWith(`https://wa.me/${WHATSAPP_INTERNATIONAL_NUMBER}?text=`));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes(BRAND_NAME));
  assert.ok(decoded.includes('Swedish Massage'));
  assert.ok(decoded.includes('Terapis Wanita'));
  assert.ok(decoded.includes('Budi'));
  assert.ok(decoded.includes('Hotel Senayan Kamar 402'));
  assert.equal(decoded.includes('harga'), false);
});

test('default booking message requests 24-hour outcall availability', () => {
  const msg = buildBookingMessage();
  assert.ok(msg.includes('24 jam'));
  assert.ok(msg.includes('ketersediaan terapis'));
});

test('filters services accurately by category', () => {
  assert.equal(filterServicesByCategory(SERVICE_SPECS, 'all').length, 5);
  assert.equal(filterServicesByCategory(SERVICE_SPECS, 'relaksasi').length, 2);
  assert.equal(filterServicesByCategory(SERVICE_SPECS, 'perawatan').length, 2);
  assert.equal(filterServicesByCategory(SERVICE_SPECS, 'terapi').length, 1);
  assert.equal(filterServicesByCategory(SERVICE_SPECS, 'terapi')[0].id, 'deep-tissue-massage');
});
