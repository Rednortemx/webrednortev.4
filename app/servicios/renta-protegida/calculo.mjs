const pesos = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});
export const money = (cents) => pesos.format(cents / 100);

export function monthlyCents(raw) {
  const text = raw.trim().replace(/^\$\s*/, '');
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(text)) return null;
  const [integer, decimal = ''] = text.replaceAll(',', '').split('.');
  const cents = Number(integer) * 100 + Number(decimal.padEnd(2, '0'));
  return cents > 0 && Number.isSafeInteger(cents * 44) ? cents : null;
}

export function illustration(cents) {
  if (!Number.isSafeInteger(cents) || cents < 1000000 || !Number.isSafeInteger(cents * 44)) return null;
  const difference = Math.round((cents * 44) / 100) - Math.round((cents * 33) / 100);
  return { maximum: cents * 4, difference };
}
