export function validateTime(time) {
  if (!/^\d{1,2}:\d{2}$/.test(time)) return false;

  const [h, m] = time.split(':').map(Number);
  return h >= 0 && h <= 23 && m >= 0 && m <= 59;
}
