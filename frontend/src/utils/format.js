import dayjs from "dayjs";

export function idToName(id) {
  return id?.replaceAll("-", " ").replace(/\b\w/g, st => st.toUpperCase());
}
export function nameToId(name) {
  return name?.replaceAll(" ", "-").toLowerCase().trim();
}

export function money(number) {
  const value = Number(number);

  let display = 0;
  const thousand = number / 1_000; 
  const million = number / 1_000_000;
  const billion = number / 1_000_000_000;
  
  if (number >= 100_000_000_000) {
    display = `${new Intl.NumberFormat("en-US", {
      maximumFractionDigits: 1,
    }).format(billion)}B`;
  }

  if (number < 100_000_000_000 && number >= 100_000_000) {
    display = `${new Intl.NumberFormat("en-US", {
      maximumFractionDigits: 1,
    }).format(million)}M`;
  }

  if (number < 100_000_000 && number >= 10_000_000) {
    display = `${new Intl.NumberFormat("en-US", {
      maximumFractionDigits: 1,
    }).format(thousand)}K`;
  }

  if (display) {
    return display;
  } else {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(value);
  }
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