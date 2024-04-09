'use strict'  // 启用严格模式，使得JavaScript在更严格的条件下运行，防止一些常见的错误 


function startHttpServer() {
  var http = require('http');

  var app = http.createServer(function (req, res) {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello World\n');
  }).listen(8080, '0.0.0.0');

  console.log('Server running on http://0.0.0.0:8080/');
}

function startHttpsServer() {
  var https = require('https');
  var fs = require('fs');

  var options = {
    key: fs.readFileSync('./cert/server.key'), // 读取私钥文件  
    cert: fs.readFileSync('./cert/server.crt')  // 读取证书文件  
  }

  var app = https.createServer(options, function (req, res) {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('HTTPS:Hello World!\n');


  }).listen(443, '0.0.0.0');
}

function startWebserver() {
  const http = require('http');    
  const https = require('https');    
  const fs = require('fs');    
  const serveIndex = require('serve-index');    
  const express = require('express');    
  const app = express();    
    
  app.use(serveIndex('./public'));   
  app.use(express.static('./public'));   
    
  const KEY_PATH = './cert/server.key';    
  const CERT_PATH = './cert/server.crt';    
    
  let options;    
  try {    
    options = {    
      key: fs.readFileSync(KEY_PATH),    
      cert: fs.readFileSync(CERT_PATH)    
    };    
  } catch (err) {    
    console.error('Error reading SSL certificates:', err);    
    process.exit(1);   
  }    
    
  const https_server = https.createServer(options, app);    
  https_server.listen(8081, '0.0.0.0', () => {    
    console.log('HTTPS server is running on port 8081');    
  }); 

  // 监听HTTPS服务器错误  
  https_server.on('error', (err) => {  
    if (err.code === 'EADDRINUSE') {  
      console.error(`HTTPS port ${HTTPS_PORT} is currently in use`);  
    } else {  
      throw err;  
    }  
  });  
    
  const http_server = http.createServer(app);    
  http_server.listen(8080, '0.0.0.0', () => {    
    console.log('HTTP server is running on port 8080');    
  });

  // 监听HTTP服务器错误  
  http_server.on('error', (err) => {  
    if (err.code === 'EADDRINUSE') {  
      console.error(`HTTP port ${HTTP_PORT} is currently in use`);  
    } else {  
      throw err;  
    }  
  });
}

startWebserver();
