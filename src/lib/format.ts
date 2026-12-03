const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

/** Whole-dollar price, e.g. $1,290. Listing prices are stored as whole US dollars. */
export function formatPrice(dollars: number) {
  return usd.format(dollars);
}

export function plural(count: number, one: string, many = `${one}s`) {
  return `${count} ${count === 1 ? one : many}`;
}
