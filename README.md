# webrtc_base

#### 介绍
 
[5G时代必备音视频WebRTC实时互动直播技术入门与实战](https://coding.imooc.com/class/chapter/329.html)

## 第1章 学习指南 [PDF](./pdf/第1章%20学习指南.pdf) 

- 1-1 【学前必看】课程导学
- 1-2 【快来认识我】WebRTC介绍

## 第2章 WebRTC原理与架构 [PDF](./pdf/第2章%20WebRTC原理与架构.pdf)

- 2-1 【必备原理】webrtc架构
- 2-2 【功能概要】WebRTC目录结构
- 2-3 【必备原理】WebRTC运行机制

## 第3章 Web服务器原理与Node.js搭建 [PDF](./pdf/第3章%20Web服务器原理与Nodejs搭建.pdf)


- 3-1 【基础铺垫，学前有概念】Web服务器工作原理
- 3-2 【来点实战】Node.js环境搭建
- 3-3 【来点实战】最简单的http服务
- 3-4 【来点实战】创建https服务
- 3-5 【来点实战】实现一个真正的 Web服务器

```js

    'use strict'

    var http = require('http');
    var https = require('https');
    var fs = require('fs');

    var serveIndex = require('serve-index');

    var express = require('express');
    var app = express();

    //顺序不能换
    app.use(serveIndex('./public'));
    app.use(express.static('./public'));

    var options = {
        key  : fs.readFileSync('./cert/1557605_www.learningrtc.cn.key'),
        cert : fs.readFileSync('./cert/1557605_www.learningrtc.cn.pem') 
    }

    var https_server = https.createServer(options, app);
    https_server.listen(443, '0.0.0.0');

    var http_server = http.createServer(app);
    http_server.listen(80, '0.0.0.0');
```

## 第4章 JavaScript必备知识回顾  [PDF](./pdf/第4章%20JavaScript必备知识回顾.pdf)

- 4-1 【JS调试工具使用】JavaScript调试
- 4-2 【怕你不熟JS，补充一下】变量与基本运算
- 4-3 【怕你不熟JS，补充一下】判断循环与函数

## 第5章 WebRTC设备管理  [PDF](./pdf/第5章%20WebRTC设备管理.pdf)

- 5-1 【基础铺垫，学前有概念】WebRTC获取音视频设备
- 5-2 【来点实战】在页面中显示获取到的设备

```js
'use strict' 

// 使用querySelector方法从文档中获取指定的<select>元素  
var audioSource = document.querySelector("select#audioSource"); // 音频输入设备选择框  
var audioOutput = document.querySelector("select#audioOutput"); // 音频输出设备选择框  
var videoSource = document.querySelector("select#videoSource"); // 视频输入设备选择框  

// 检查浏览器是否支持navigator.mediaDevices和navigator.mediaDevices.enumerateDevices方法  
if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) {
    console.log('enumerateDevices方法不被支持!'); // 如果不支持，则在控制台打印错误信息  
} else {
    // 如果支持，则调用enumerateDevices方法获取设备列表  
    navigator.mediaDevices.enumerateDevices()
        .then(gotDevices) // 获取设备列表成功后，调用gotDevices函数处理设备信息  
        .catch(handleError); // 如果出现错误，调用handleError函数处理错误  
}

// 定义gotDevices函数，用于处理获取到的设备信息  
function gotDevices(deviceInfos) {
    deviceInfos.forEach(function (deviceInfo) {
        // 在控制台打印设备信息  
        console.log(deviceInfo.kind + ": label = " + deviceInfo.label + ": id = " + deviceInfo.deviceId + ": groupId = " + deviceInfo.groupId);
        // 创建一个<option>元素，并设置其文本和值为设备的标签和ID  
        var option = document.createElement('option');
        option.text = deviceInfo.label;
        option.value = deviceInfo.deviceId;
        // 根据设备的类型将其添加到对应的<select>元素中  
        if (deviceInfo.kind === 'audioinput') {
            audioSource.appendChild(option);
        } else if (deviceInfo.kind === 'audiooutput') {
            audioOutput.appendChild(option);
        } else if (deviceInfo.kind === 'videoinput') {
            videoSource.appendChild(option);
        }
    });
}

// 定义handleError函数，用于处理获取设备列表时出现的错误  
function handleError(err) {
    console.log(err.name + " : " + err.message); // 在控制台打印错误信息  
}

```

## 第6章 WebRTC音视频数据采集 [PDF](./pdf/第6章%20WebRTC音视频数据采集.pdf)

- 6-1 【基础铺垫，学前有概念】WebRTC音视频数据采集
- 6-2 【浏览器适配方法】WebRTC_API_适配
- 6-3 【安全管理】获取音视频设备的访问权限
- 6-4 【视频参数调整】视频约束
- 6-5 【音频参数调整】音频约束
- 6-6 【来点实战】视频特效
- 6-7 【来点实战】从视频中获取图片
- 6-8 【来点实战】WebRTC只采集音频数据
- 6-9 【来点实战】MediaStreamAPI及获取视频约束

## 第7章 WebRTC音视频录制实战   [PDF](./pdf/第7章%20WebRTC音视频录制实战.pdf)

- 7-1 【基础铺垫，学前有概念】WebRTC录制基本知识
- 7-2 【来点实战】录制音视频实战-1
- 7-3 【来点实战】录制音视频实战-2
- 7-4 【来点实战】WebRTC采集屏面数据

## 第8章 WebRTC信令服务器实现   [PDF](./pdf/第8章%20WebRTC信令服务器实现.pdf) 

- 8-1 【基础铺垫，学前有概念】如何使用socket.io发送消息
- 8-2 【基础铺垫，学前有概念】WebRTC信令服务器原理
- 8-3 【来点实战】WebRTC信令服务器的实现
- 8-4 【来点实战】利用socket.io实现简单聊天室-1
- 8-5 【来点实战】利用socket.io实现简单聊天室-2

    - 服务端与客户端的socket.io版本

    ```json
    {
        "dependencies": {
            "express": "^4.19.2",
            "log4js": "^6.9.1",
            "serve-index": "^1.9.1",
            "socket.io": "^2.0.3"
        }
    }
    ```

    ```html
    <script src="https://cdnjs.cloudflare.com/ajax/libs/socket.io/2.0.3/socket.io.js"></script>
    ```


## 第9章 WebRTC网络基础补充：P2P/STUN/TURN/ICE知识  [PDF](./pdf/第9章%20WebRTC网络基础补充：P2PSTUNTURNICE知识.pdf)

- 9-1 【基础铺垫，学前有概念】WebRTC网络传输基本知识
- 9-2 【基础铺垫，学前有概念】NAT打洞原理
- 9-3 【基础铺垫，学前有概念】NAT类型检测
- 9-4 【协议规范】STUN协议一
- 9-5 【协议规范】STUN协议二
- 9-6 【协议规范】TURN协议
- 9-7 【协议规范】ICE框架
- 9-8 【基础铺垫，学前有概念】网络分析方法 tcpdump 与 wireshark讲解
- 9-9 【来点实战-抓包工具使用】网络分析方法 tcpdump 与 wireshark实战-1
- 9-10 【来点实战-抓包工具使用】网络分析方法 tcpdump 与 wireshark实战-2
- 9-11 搭建TURN服务

## 第10章 端对端1V1传输基本流程 [PDF](./pdf/第10章%20端对端1V1传输基本流程.pdf)

- 10-1 【必备原理】媒体能力协商过程一
- 10-2 【必备原理】媒体能力协商过程二
- 10-3 【必备原理】1:1连接的基本流程
- 10-4 【来点实战】本机内的1:1音视频互通-1
- 10-5 【来点实战】本机内的1:1音视频互通-2
- 10-6 【来点实战】获取 offer/answer 创建的 SDP
- 10-7 WebRTC媒体协商的过程是怎样的？

## 第11章 WebRTC核心之SDP详解   [PDF](./pdf/第11章%20WebRTC核心之SDP详解.pdf)

- 11-1 【协议规范】SDP规范
- 11-2 【协议规范】WebRTC中的SDP
- 11-3 【详解】WebRTC中Offer_AnswerSDP
- 11-4 对于SDP协议是做什么用的？

## 第12章 实现1V1音视频实时互动直播系统 [PDF](./pdf/第12章%20实现1V1音视频实时互动直播系统.pdf)

- 12-1 【来点实战】STUN_TURN服务器搭建
- 12-2 【参数介绍】再论RTCPeerConnection
- 12-3 【必备原理】直播系统中的信令及其逻辑关系
- 12-4 【来点实战】实现1:1音视频实时互动信令服务器
- 12-5 【参数介绍】再论CreateOffer
- 12-6 【必备原理】WebRTC客户端状态机及处理逻辑
- 12-7 【来点实战-基本结构】-WebRTC客户端的实现
- 12-8 【来点实战-增加PeerConnecton逻辑】WebRTC客户端的实现-1
- 12-9 【来点实战-增加PeerConnecton逻辑】WebRTC客户端的实现-2
- 12-10 【来点实战-增加媒体协商的逻辑】WebRTC客户端的实现-3
- 12-11 【作业】实现共享远程桌面

## 第13章 WebRTC核心之RTP 媒体控制与数据统计    [PDF](./pdf/第13章%20WebRTC核心之RTP%20媒体控制与数据统计.pdf)

- 13-1 【基础铺垫，学前有概念】RTPRReceiver发送器
- 13-2 【基础铺垫，学前有概念】RTPSender发送器
- 13-3 【来点实战】传输速率的控制-1
- 13-4 【来点实战】传输速率的控制-2
- 13-5 【来点实战】WebRTC统计信息-1
- 13-6 【来点实战】WebRTC统计信息-2

## 第14章 WebRTC非音视频数据传输    [PDF](./pdf/第14章%20WebRTC非音视频数据传输.pdf)

- 14-1 【基础铺垫，学前有概念】传输非音视频数据基础知识
- 14-2 【来点实战】端到端文本聊天
- 14-3 【练手的机会来了】文件实时传输

## 第15章 WebRTC实时数据传输网络协议详解    [PDF](./pdf/第15章%20WebRTC实时数据传输网络协议详解.pdf)

- 15-1 【协议规范】RTP-SRTP协议头讲解
- 15-2 【协议规范】RTCP中的SR与RR报文
- 15-3 【协议规范】DTSL
- 15-4 【来点实战】wireshark分析rtp-rtcp包
- 15-5 DTLS与SRTP 的关系是什么？

## 第16章 Android端与浏览器互通 [PDF](./pdf/第16章%20Android端与浏览器互通.pdf)

- 16-1 Android与浏览器互通基本知识
- 16-2 WebRTCNative开发逻辑
- 16-3 实战-权限申请-库的引入与界面
- 16-4 实战-通过socket.io实现信令收发
- 16-5 实战-Andorid与浏览器互通

## 第17章 iOS端与浏览器互通 [PDF](./pdf/第17章%20iOS端与浏览器互通.pdf)

- 17-1 iOS权限获取
- 17-2 iOS引入WebRTC库
- 17-3 iOS端SocketIO的使用
- 17-4 iOS界面布局
- 17-5 iOS本地视频采集与展示
- 17-6 iOS端RTCPeerConnection
- 17-7 iOS媒体协商
- 17-8 iOS远端视频渲染
- 17-9 HTTPS 服务

## 第18章 课程总结  [PDF](./pdf/第18章%20课程总结.pdf)

- 18-1 课程总结