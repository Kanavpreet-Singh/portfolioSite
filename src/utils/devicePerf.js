// Devices that should get static versions of decorative effects up front:
// data-saver on, or very little memory / very few cores.
export function prefersLite() {
  const nav = typeof navigator !== "undefined" ? navigator : {};
  const conn = nav.connection;
  return Boolean(
    (conn && conn.saveData) ||
      (nav.deviceMemory && nav.deviceMemory <= 2) ||
      (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2)
  );
}
