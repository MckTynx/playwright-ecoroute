/** Fake, unique signup details. Signup tests also use the `blockWrites` fixture, so nothing is ever created. */
export function uniqueSignup() {
  const id = Date.now();
  return {
    fullName: 'Playwright Probe',
    email: `pw-probe-${id}@example.com`,
    username: `pwprobe${id}`,
    password: 'Abcdef123!',
    differentPassword: 'Different999!',
  };
}
