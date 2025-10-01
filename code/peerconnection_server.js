'use strict';  
  
const log4js = require('log4js');  
const http = require('http');  
const https = require('https');  
const fs = require('fs');  
const socketIo = require('socket.io');  
const express = require('express');  
const serveIndex = require('serve-index');  
  
const USER_COUNT = 3;  
const HTTP_PORT = 8080;  
const HTTPS_PORT = 8081;  
  
// 日志配置  
log4js.configure({
	appenders: {
		file: {
			type: 'file',
			filename: 'app.log',
			layout: {
				type: 'pattern',
				pattern: '%r %p - %m',
			}
		}
	},
	categories: {
		default: {
			appenders: ['file'],
			level: 'debug'
		}
	}
});
  
const logger = log4js.getLogger();  
  
// Express配置  
const app = express();  
app.use(serveIndex('./public'));  
app.use(express.static('./public'));  
  
// 初始化WebSocket和HTTP/HTTPS服务器  
function initWebSocket(server) {  
    const io = socketIo.listen(server);  
  
    io.on('connection', (socket) => {  
        socket.on('message', (room, data) => {  
            if (io.sockets.adapter.rooms[room]) {  
                socket.to(room).emit('message', room, data);  
            } else {  
                logger.warn(`Room ${room} does not exist.`);  
            }  
        });  
  
        socket.on('join', (room) => {  
            socket.join(room);  
            const clientsInRoom = io.sockets.adapter.rooms[room] ? io.sockets.adapter.rooms[room].length : 0;  
            logger.debug(`The user number of room ${room} is: ${clientsInRoom}`);  
  
            if (clientsInRoom < USER_COUNT) {  
                socket.emit('joined', room, socket.id); // 发给除自己之外的房间内的所有人  
                if (clientsInRoom > 1) {  
                    socket.to(room).emit('otherjoin', room, socket.id);  
                }  
            } else {  
                socket.leave(room);  
                socket.emit('full', room, socket.id);  
            }  
        });  
  
        socket.on('leave', (room) => {  
            const clientsInRoom = io.sockets.adapter.rooms[room] ? io.sockets.adapter.rooms[room].length - 1 : 0;  
            logger.debug(`The user number of room ${room} after leave is: ${clientsInRoom}`);  
            socket.to(room).emit('bye', room, socket.id);  
            socket.emit('leaved', room, socket.id);  
            socket.leave(room);  
        });  
    });  
}  
  
function initHttpServer() {  
    const httpServer = http.createServer(app);  
    httpServer.on('error', (err) => {  
        if (err.code === 'EADDRINUSE') {  
            logger.error(`HTTP port ${HTTP_PORT} is already in use.`);  
        } else {  
            throw err;  
        }  
    });  
    httpServer.listen(HTTP_PORT, '0.0.0.0', () => {  
        console.log(`HTTP server is running on port ${HTTP_PORT}`);  
    });  
    return httpServer;  
}  
  
function initHttpsServer() {  
    let options;  
    try {  
        options = {  
            key: fs.readFileSync('./cert/server.key'),  
            cert: fs.readFileSync('./cert/server.crt')  
        };  
    } catch (err) {  
        logger.error('Error reading SSL certificates:', err);  
        process.exit(1);  
    }  
  
    const httpsServer = https.createServer(options, app);  
    httpsServer.on('error', (err) => {  
        if (err.code === 'EADDRINUSE') {  
            logger.error(`HTTPS port ${HTTPS_PORT} is already in use.`);  
        } else {  
            throw err;  
        }  
    });  
    httpsServer.listen(HTTPS_PORT, '0.0.0.0', () => {  
        console.log(`HTTPS server is running on port ${HTTPS_PORT}`);  
    });  
    initWebSocket(httpsServer); // 初始化WebSocket连接  
    return httpsServer;  
}  
  
// 启动服务器  
initHttpServer(); // 启动HTTP服务器（可选，根据需求决定是否启用）  
initHttpsServer(); // 启动HTTPS和WebSocket服务器