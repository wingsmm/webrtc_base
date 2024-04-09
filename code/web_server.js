'use strict';  // 启用严格模式，使得JavaScript在更严格的条件下运行，防止一些常见的错误 

const http = require('http');
const https = require('https');
const fs = require('fs');
const serveIndex = require('serve-index');
const express = require('express');

function startHttpServer() {
  const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello World\n');
  }).listen(8080, '0.0.0.0');

  console.log('HTTP服务器运行在 http://0.0.0.0:8080/');
}

function startHttpsServer() {
  const options = {
    key: fs.readFileSync('./cert/server.key'), // 读取私钥文件  
    cert: fs.readFileSync('./cert/server.crt')  // 读取证书文件  
  }

  const server = https.createServer(options, (req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('HTTPS: Hello World!\n');
  }).listen(443, '0.0.0.0');

  console.log('HTTPS服务器运行在 https://0.0.0.0:443/');
}

function startWebserver() {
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
    console.error('读取SSL证书时出错:', err);
    process.exit(1);
  }

  const httpsServer = https.createServer(options, app);
  const httpServer = http.createServer(app);

  const HTTP_PORT = 8080;
  const HTTPS_PORT = 8081;

  httpsServer.listen(HTTPS_PORT, '0.0.0.0', () => {
    console.log(`HTTPS服务器运行在端口 ${HTTPS_PORT}`);
  });

  httpsServer.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`HTTPS端口 ${HTTPS_PORT} 已被占用`);
    } else {
      throw err;
    }
  });

  httpServer.listen(HTTP_PORT, '0.0.0.0', () => {
    console.log(`HTTP服务器运行在端口 ${HTTP_PORT}`);
  });

  httpServer.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`HTTP端口 ${HTTP_PORT} 已被占用`);
    } else {
      throw err;
    }
  });
}

startWebserver();
