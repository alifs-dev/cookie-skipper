// Polyfill: makes `browser` available in Chrome (which uses `chrome`)
// In Firefox, `browser` already exists natively.
if (typeof browser === 'undefined') {
    var browser = chrome;
}
