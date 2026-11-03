// Express 4 does not catch rejected promises, so wrap every async route.
export const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
