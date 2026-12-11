// AbortSignal.timeout is missing in Safari < 16; without it the fetch simply has no timeout.
export function timeoutSignal(ms) {
  return typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function'
    ? AbortSignal.timeout(ms)
    : undefined;
}
