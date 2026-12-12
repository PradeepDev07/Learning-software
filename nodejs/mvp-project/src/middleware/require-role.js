// TODO: create a middleware factory: requireRole('admin').
// Return 403 when the authenticated user lacks the required role.
module.exports = function requireRole(role) {
  return function roleGuard(req, res, next) {
    return res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Implement role authorization' } });
  };
};
