export function cn(...classes: (string | false | null | undefined)[]) {
  return classes
    .flat(Infinity)
    .filter(Boolean)
    .join(" ");
}

export function getCurrentYear(): number {
  return new Date().getFullYear();
}
