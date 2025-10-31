const logger = require('./logger');

const redactSensitiveData = (data) => {
  const sensitive = ['password', 'token', 'creditCard', 'ssn'];
  const redacted = { ...data };
  for (const key of sensitive) if (redacted[key]) redacted[key] = '***REDACTED***';
  return redacted;
};

const requestLogger = (req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;

    // Lấy dữ liệu quan trọng từ request
    const logData = {
      method: req.method,
      url: req.originalUrl,
      status: res.statusCode,
      duration: `${duration}ms`,
      params: redactSensitiveData(req.params || {}),
      query: redactSensitiveData(req.query || {}),
      body: redactSensitiveData(req.body || {}),
    };

    const level = res.statusCode >= 500 ? 'error' : res.statusCode >= 400 ? 'warn' : 'info';

    logger.log(level, 'Request handled', logData);
  });

  next();
};

module.exports = requestLogger;