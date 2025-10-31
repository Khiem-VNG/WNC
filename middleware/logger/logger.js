const {createLogger, format, transports} = require('winston');
require('winston-daily-rotate-file');
const { ElasticsearchTransport } = require('winston-elasticsearch');

// File transport for local logging
const fileTransport = new transports.DailyRotateFile({
    dirname: 'logs',
    filename: 'application-%DATE%.log',
    datePattern: 'YYYY-MM-DD',
    zippedArchive: true,
    maxSize: '20m',
    maxFiles: '14d'
});

// Elasticsearch transport
const esTransport = new ElasticsearchTransport({
    level: 'info',
    clientOpts: {
        node: 'http://localhost:9200',
    },
    index: 'application-logs',
    indexTemplate: {
        name: 'application-logs-template',
        pattern: 'application-logs-*',
        settings: {
            number_of_shards: 1,
            number_of_replicas: 0
        },
        mappings: {
            properties: {
                '@timestamp': { type: 'date' },
                level: { type: 'keyword' },
                message: { type: 'text' },
                meta: { type: 'object' }
            }
        }
    },
    bufferLimit: 1000,
    flushInterval: 2000,
});

const logger = createLogger({
    level: 'info',
    format: format.combine(
        format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        format.errors({ stack: true }),
        format.json()
    ),
    transports: [
        fileTransport,
        esTransport,
    ],
    // Handle exceptions and rejections
    exceptionHandlers: [
        fileTransport,
        esTransport
    ],
    rejectionHandlers: [
        fileTransport,
        esTransport
    ]
});

module.exports = logger;