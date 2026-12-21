/** Today's date written like the app shows it, e.g. "December 20, 2026". */
export function todayLong(): string {
  return new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}
