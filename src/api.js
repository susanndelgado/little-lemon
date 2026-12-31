export function fetchAPI(date) {
  const times = [];
  let seed = date.getDate();
  for (let hour = 17; hour <= 23; hour++) {
    for (const minute of ['00', '30']) {
      seed = (seed * 185852) % (2 ** 35 - 31);
      if (seed / (2 ** 35 - 31) < 0.5) times.push(`${hour}:${minute}`);
    }
  }
  return times;
}
export function submitAPI(formData) {
  return Boolean(formData.date && formData.time && formData.guests && formData.occasion);
}
