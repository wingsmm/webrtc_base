'use strict'

var http = require('http');
var https = require('https');
var fs = require('fs');

var express = require('express');
var serveIndex = require('serve-index');

//socket.io
var socketIo = require('socket.io');

//
var log4js = require('log4js');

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

var logger = log4js.getLogger();

var app = express();
app.use(serveIndex('./public'));
app.use(express.static('./public'));

//http server
var http_server = http.createServer(app);
http_server.listen(8080, '0.0.0.0', () => {
	console.log('HTTP server is running on port 8080');
});

var options;
try {
	options = {
		key: fs.readFileSync('./cert/server.key'), // 读取私钥文件  
		cert: fs.readFileSync('./cert/server.crt') // 读取证书文件  
	};
} catch (err) {
	logger.error('Error reading SSL certificates:', err);
	process.exit(1); // Or handle the error appropriately  
}

//https server
var https_server = https.createServer(options, app);

//bind socket.io with https_server
// 设置Socket.IO  
var io = socketIo(https_server);
io.on('error', function (error) {
	logger.error('Socket.IO error:', error);
});

var sockio = socketIo(http_server);
sockio.on('error', function (error) {
	logger.error('Socket.IO (HTTP) error:', error);
});

// 封装公共的 Socket.IO 连接处理逻辑  
function setupSocketIo(io) {

	io.on('connection', function (socket) {

		// 添加客户端连接成功的打印信息  
		logger.info('Client connected:', socket.id);

		// 添加异常处理  
		socket.on('error', function (error) {
			logger.error('Socket error:', error);
		});

		socket.on('disconnect', function () {
			logger.info('Client disconnected:', socket.id);
		});

		socket.on('message', function (data) { // 修改为单个参数data，它应该是一个对象  
			if (data && data.room) {
				socket.to(data.room).emit('message', data.room, socket.id, data.content);
			}
		});

		socket.on('message', (room, data) => {
			socket.to(room).emit('message', room, socket.id, data)//房间内所有人,除自己外
		});

		//该函数应该加锁
		socket.on('join', (room) => {

			socket.join(room);

			var myRoom = io.sockets.adapter.rooms[room];
			var users = Object.keys(myRoom.sockets).length;

			logger.log('the number of user in room is: ' + users);

			//在这里可以控制进入房间的人数,现在一个房间最多 2个人
			//为了便于客户端控制，如果是多人的话，应该将目前房间里
			//人的个数当做数据下发下去。
			if (users < 3) {
				socket.emit('joined', room, socket.id);
				if (users > 1) {
					socket.to(room).emit('otherjoin', room);//除自己之外
				}
			} else {
				socket.leave(room);
				socket.emit('full', room, socket.id);
			}
			//socket.to(room).emit('joined', room, socket.id);//除自己之外
			//io.in(room).emit('joined', room, socket.id)//房间内所有人
			//socket.broadcast.emit('joined', room, socket.id);//除自己，全部站点	
		});

		socket.on('leave', (room) => {
			var myRoom = io.sockets.adapter.rooms[room];
			var users = Object.keys(myRoom.sockets).length;
			//users - 1;

			logger.log('the number of user in room is: ' + (users - 1));

			socket.leave(room);
			socket.to(room).emit('bye', room, socket.id)//房间内所有人,除自己外
			socket.emit('leaved', room, socket.id);
			//socket.to(room).emit('joined', room, socket.id);//除自己之外
			//io.in(room).emit('joined', room, socket.id)//房间内所有人
			//socket.broadcast.emit('joined', room, socket.id);//除自己，全部站点	
		});
	});
}

// 应用封装函数来减少重复代码  
setupSocketIo(io);
setupSocketIo(sockio);

https_server.listen(8081, '0.0.0.0', () => {
	console.log('HTTPS server is running on port 8081');
}); 