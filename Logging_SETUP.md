*CREATE LOGGER*
# Step 1 #
Install libaries
-> npm install winston winston-daily-rotate-file winston-elasticsearch

# Step 2 #
 Config the transport info in logger.js
    dirname: 'logs', // directory where logs will be saved
    filename: 'application-%DATE%.log',
    datePattern: 'YYYY-MM-DD',
    zippedArchive: true,
    maxSize: '20m', // Max file size
    maxFiles: '14d' // Max storing time

# Step 3 #
 Config level 
 - const esTransport = new ElasticsearchTransport({
     level: 'info',

# Step 4 #
 Create a requestLogger function to log the request
 const requestLogger = (req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;

# Step 5 #
 Hide sensitive data
 const redactSensitiveData = (data) => {
  const sensitive = ['password', 'token', 'creditCard', 'ssn'];
  const redacted = { ...data };
  for (const key of sensitive) if (redacted[key]) redacted[key] = '***REDACTED***';
  return redacted;
};

# Step 6 #
 Use requestLogger in server
 app.use(requestLogger);

----------------------------------

# Monitoring #
Use elastic search

- Open docker
- In the folder terminal,run
    docker-compose -d

