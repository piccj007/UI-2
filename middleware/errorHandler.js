// Global error handler with formatted responses

const errorHandler = (err, req, res, next) => {
  console.error(`${new Date().toISOString()} ${req.method} ${req.path} - Error: ${err.message}`);
  if (process.env.NODE_ENV === 'production') {
    res.status(500).send('Something went wrong. Please try again.');
  } else {
    res.status(500).json({ error: err.message, stack: err.stack });
  }
};

module.exports = errorHandler;