// TODO: read Bearer token, verify JWT, attach a minimal user identity to req.user.
// Return 401 for missing/invalid/expired tokens. Never trust client-supplied user IDs.
module.exports = function authenticate(req, res, next) {
  return res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Implement authentication middleware' } });
};
