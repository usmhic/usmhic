// Seals the private contact details for lib/contact.ts, so they never appear as text in the
// repository, the HTML or the JavaScript. This stops scrapers, not a determined reader:
// never seal anything that must stay secret.
//
//   node scripts/seal.mjs '{"email":"me@example.com", ...}'
const key = 'press-and-hold';
const bytes = new TextEncoder().encode(JSON.stringify(JSON.parse(process.argv[2])));
console.log(
  Buffer.from(bytes.map((b, i) => b ^ key.charCodeAt(i % key.length) ^ (i & 255))).toString('base64'),
);
