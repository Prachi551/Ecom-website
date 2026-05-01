export const toINR = (usdPrice) => {
  const inr = usdPrice * 84
  return `₹${Math.round(inr).toLocaleString('en-IN')}`
}