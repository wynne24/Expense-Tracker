import dayjs from "dayjs";

export function idToName(id) {
  return id?.replaceAll("-", " ").replace(/\b\w/g, st => st.toUpperCase());
}
export function nameToId(name) {
  return name?.replaceAll(" ", "-").toLowerCase().trim();
}

export function money(number) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(number);
}

export function date(date) {
  return date.format('YYYY-MM-DD HH:mm:ss');
}
export function dateDisplay(date) {
  return dayjs(date).format('MMM DD, YY');
}

export function total(currency, num) {
  const absNum = Math.abs(num);
  return (num < 0 ? '-' : '') + currency + money(absNum);
}