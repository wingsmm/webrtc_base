'use strict'  // 启用严格模式，使得JavaScript在更严格的条件下运行，防止一些常见的错误 



/*  
---- MARK: HTTP Server ----  
*/  

/*
var http = require('http');

var app = http.createServer(function(req, res){
	res.writeHead(200, {'Content-Type':'text/plain'});
	res.end('Hello World\n');
}).listen(8080, '0.0.0.0');

*/


/*  
---- MARK: HTTPS Server ----  
*/  

/*

var https = require('https');
var fs = require('fs');

var options = {
  key  : fs.readFileSync('./cert/1557605_www.learningrtc.cn.key'),
  cert : fs.readFileSync('./cert/1557605_www.learningrtc.cn.pem')
}

var app = https.createServer(options, function(req, res){
	res.writeHead(200, {'Content-Type': 'text/plain'});
	res.end('HTTPS:Hello World!\n');


}).listen(443, '0.0.0.0');

*/


/*  
---- MARK: Web Server ----  
*/  


//这段代码的主要功能是创建一个同时支持http和https的web服务器，服务器的静态文件和目录列表都由'./public'目录提供。其中https服务使用了自定义的SSL/TLS证书。


// 引入http模块，用于创建http服务器  
var http = require('http');  
// 引入https模块，用于创建https服务器  
var https = require('https');  
// 引入fs模块，用于文件操作，如读取证书文件  
var fs = require('fs');  
  
// 引入serve-index模块，这是一个中间件，用于提供目录列表  
var serveIndex = require('serve-index');  
  
// 引入express模块，这是一个基于Node.js的web应用框架  
var express = require('express');  
// 创建一个express应用实例  
var app = express();  
  
// 使用serve-index中间件，为'/'路径（即根路径）提供目录列表服务，目录为'./public'  
// 注意：这个中间件应该在express.static之前使用，以保证当请求目录时返回目录列表，而不是404错误  
// 所以这里的顺序不能换  
app.use(serveIndex('./public'));  
// 使用express.static中间件，为'/'路径（即根路径）提供静态文件服务，文件目录为'./public'  
app.use(express.static('./public'));  
  
// 创建一个对象，包含https服务器的key和cert，这两个文件通常是通过SSL/TLS证书颁发机构获取的  
var options = {  
    key  : fs.readFileSync('./cert/server.key'), // 读取私钥文件  
    cert : fs.readFileSync('./cert/server.crt')  // 读取证书文件  
}  
  
// 创建一个https服务器，使用上面定义的options作为配置，app作为请求处理函数  
var https_server = https.createServer(options, app);  
// 让https服务器在8081端口上监听所有的网络接口（'0.0.0.0'表示所有接口）  
https_server.listen(8081, '0.0.0.0');  
  
// 创建一个http服务器，使用app作为请求处理函数，这个服务器不提供加密服务  
var http_server = http.createServer(app);  
// 让http服务器在8080端口上监听所有的网络接口（'0.0.0.0'表示所有接口）  
http_server.listen(8080, '0.0.0.0');
