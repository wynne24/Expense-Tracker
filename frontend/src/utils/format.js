
export function idToName(id) {
  return id.replaceAll("-", " ").replace(/\b\w/g, st => st.toUpperCase())
}

export function money(number) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(number);
}