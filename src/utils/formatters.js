// Format currency to BRL
export function formatCurrency(value) {
  const num = parseFloat(value) || 0;
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(num);
}

// Parse currency string to number
export function parseCurrency(str) {
  if (typeof str === 'number') return str;
  const clean = str.replace(/[^\d,]/g, '').replace(',', '.');
  return parseFloat(clean) || 0;
}

// Format currency input (mask)
export function maskCurrency(value) {
  const digits = value.replace(/\D/g, '');
  if (!digits) return '';
  const num = parseInt(digits, 10) / 100;
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
}

// Format date to Brazilian format
export function formatDate(date) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

// Format date short
export function formatDateShort(date) {
  return new Intl.DateTimeFormat('pt-BR').format(date);
}

// Generate unique ID
export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

// Create empty service
export function createEmptyService() {
  return {
    id: generateId(),
    name: '',
    quantity: 1,
    unitPrice: '',
  };
}

// Calculate service subtotal
export function getSubtotal(service) {
  const qty = parseFloat(service.quantity) || 0;
  const price = parseCurrency(service.unitPrice);
  return qty * price;
}

// Calculate grand total
export function getTotal(services) {
  return services.reduce((sum, s) => sum + getSubtotal(s), 0);
}

// Format phone number
export function maskPhone(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 10) {
    return digits
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{4})(\d)/, '$1-$2');
  }
  return digits
    .replace(/(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d)/, '$1-$2');
}

// Generate quote number
export function generateQuoteNumber() {
  const now = new Date();
  const year = now.getFullYear();
  const seq = Math.floor(Math.random() * 9000) + 1000;
  return `ORV-${year}-${seq}`;
}
