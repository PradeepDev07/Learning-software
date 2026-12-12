// TODO: centralise known application errors and unexpected errors.
// Do not expose stack traces or SQL details in production responses.
module.exports = function errorHandler(err, req, res, next) {
  console.error(err);
  res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Something went wrong' } });
};
