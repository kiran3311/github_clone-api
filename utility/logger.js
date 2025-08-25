const { createLogger, format, transports } = require('winston');
const path = require('path');
const os = require('os');



function getSystemIP() {
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        for (const net of interfaces[name]) {
            if (net.family === 'IPv4' && !net.internal) {
                return net.address;
            }
        }
    }
    return 'Unknown IP';
}



const logFormat = format.combine(
    format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    format.printf(({ timestamp, level, message }) => {
        return `[${timestamp}] [${getSystemIP()}] ${level.toUpperCase()}: ${message}`;
    })
);

const userLogger = createLogger({
    level: 'info',
    format: logFormat,
    transports: [
        new transports.File({ filename: path.join(__dirname, '../logs/user.log') })
    ]
});


const activityLogger = createLogger({
    level: "info",
    format: logFormat,
    transports: [
        new transports.File({ filename: path.join(__dirname, '../logs/activity.log') })
    ]
})



const errorLogger = createLogger({
    level: "error",
    format: logFormat,
    transports: [
        new transports.File({ filename: path.join(__dirname, '../logs/error.log') })
    ]
})



module.exports = { activityLogger, userLogger, errorLogger };