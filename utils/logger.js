/**
 * Custom Logger Utility
 * Provides structured logging for test debugging and reporting.
 * Uses Winston to log messages to both the console and a log file.
 */

const winston = require('winston');

const logger = winston.createLogger({

    level: 'info',

    format: winston.format.combine(
        winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        winston.format.printf(({ timestamp, level, message }) => {
            return `[${timestamp}] [${level.toUpperCase()}] ${message}`;
        })
    ),

    transports: [
        // logs to the console
        new winston.transports.Console(),

        // logs to a file for reporting
        new winston.transports.File({ filename: 'logs/test.log' })
    ]

});

/**
 * Logs a test step
 * @param {string} message - The step description
 */
logger.step = (message) => logger.info(`[STEP] ${message}`);

module.exports = logger;