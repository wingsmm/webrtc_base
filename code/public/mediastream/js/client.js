'use strict'

// 通过选择器获取页面元素 
var audioSource = document.querySelector('select#audioSource');
var audioOutput = document.querySelector('select#audioOutput');
var videoSource = document.querySelector('select#videoSource');

//filter
var filtersSelect = document.querySelector('select#filter');

//picture
var snapshot = document.querySelector('button#snapshot');               // 截图按钮
var picture = document.querySelector('canvas#picture');                 // 用于显示截图的canvas元素
picture.width = 640;
picture.height = 480;

var videoplay = document.querySelector('video#player');                 // 用于播放视频流的video元素
//var audioplay = document.querySelector('audio#audioplayer');          // 用于播放音频流的audio元素

//div
var divConstraints = document.querySelector('div#constraints');         // 用于显示视频约束的div元素 

//record
var recvideo = document.querySelector('video#recplayer');               // 用于播放录制视频的video元素  
var btnRecord = document.querySelector('button#record');                // 录制按钮 
var btnPlay = document.querySelector('button#recplay');                 // 播放录制视频按钮 
var btnDownload = document.querySelector('button#download');            // 下载录制视频按钮 

var buffer;                                                             // 用于存储录制视频数据的数组
var mediaRecorder;                                                      // MediaRecorder对象，用于录制视频  

// 获取设备列表后的回调函数  
function gotDevices(deviceInfos) {

    deviceInfos.forEach(function (deviceinfo) {

        var option = document.createElement('option');
        option.text = deviceinfo.label;
        option.value = deviceinfo.deviceId;

        if (deviceinfo.kind === 'audioinput') {
            audioSource.appendChild(option);
        } else if (deviceinfo.kind === 'audiooutput') {
            audioOutput.appendChild(option);
        } else if (deviceinfo.kind === 'videoinput') {
            videoSource.appendChild(option);
        }
    })
}
// 获取媒体流后的回调函数 
function gotMediaStream(stream) {

    var videoTrack = stream.getVideoTracks()[0];
    var videoConstraints = videoTrack.getSettings();

    divConstraints.textContent = JSON.stringify(videoConstraints, null, 2);

    window.stream = stream;
    videoplay.srcObject = stream;

    //audioplay.srcObject = stream;
    return navigator.mediaDevices.enumerateDevices();
}
// 错误处理函数  
function handleError(err) {
    console.log('getUserMedia error:', err);
}

// 启动媒体流获取的函数
function start() {
    // 检查浏览器是否支持getUserMedia API，并获取媒体流
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {

        console.log('getUserMedia is not supported!');
        return;

    } else {

        var deviceId = videoSource.value;
        var constraints = {
            video: {
                width: 640,
                height: 480,
                frameRate: 15,
                facingMode: 'enviroment',
                deviceId: deviceId ? { exact: deviceId } : undefined
            },
            audio: false
        }

        navigator.mediaDevices.getUserMedia(constraints)
            .then(gotMediaStream)
            .then(gotDevices)
            .catch(handleError);
    }
}
// 页面加载完成后立即启动媒体流获取
start();
// 当视频源选择框的值改变时，重新启动媒体流获取
videoSource.onchange = start;

// 当滤镜选择框的值改变时，更新video元素的类名以应用滤镜效果  
filtersSelect.onchange = function () {
    videoplay.className = filtersSelect.value;
}
// 当点击截图按钮时，将当前视频帧绘制到canvas元素上 
snapshot.onclick = function () {
    picture.className = filtersSelect.value;
    picture.getContext('2d').drawImage(videoplay, 0, 0, picture.width, picture.height);
}
// 当有录制数据可用时的回调函数 
function handleDataAvailable(e) {
    // 将录制数据存储到buffer数组中
    if (e && e.data && e.data.size > 0) {
        buffer.push(e.data);
    }
}
// 启动录制的函数
function startRecord() {

    buffer = [];

    var options = {
        mimeType: 'video/webm;codecs=vp8'
    }

    if (!MediaRecorder.isTypeSupported(options.mimeType)) {
        console.error(`${options.mimeType} is not supported!`);
        return;
    }

    try {
        mediaRecorder = new MediaRecorder(window.stream, options);
    } catch (e) {
        console.error('Failed to create MediaRecorder:', e);
        return;
    }

    mediaRecorder.ondataavailable = handleDataAvailable;
    mediaRecorder.start(10);

}
// 停止录制的函数 
function stopRecord() {
    mediaRecorder.stop();
}
// 当点击录制按钮时，切换录制状态
btnRecord.onclick = () => {

    if (btnRecord.textContent === 'Start Record') {
        startRecord();
        btnRecord.textContent = 'Stop Record';
        btnPlay.disabled = true;
        btnDownload.disabled = true;
    } else {

        stopRecord();
        btnRecord.textContent = 'Start Record';
        btnPlay.disabled = false;
        btnDownload.disabled = false;

    }
}
// 当点击播放录制视频按钮时，播放录制的视频
btnPlay.onclick = () => {
    var blob = new Blob(buffer, { type: 'video/webm' });
    recvideo.src = window.URL.createObjectURL(blob);
    recvideo.srcObject = null;
    recvideo.controls = true;
    recvideo.play();
}
// 当点击下载录制视频按钮时，下载录制的视频
btnDownload.onclick = () => {
    var blob = new Blob(buffer, { type: 'video/webm' });
    var url = window.URL.createObjectURL(blob);
    var a = document.createElement('a');

    a.href = url;
    a.style.display = 'none';
    a.download = 'aaa.webm';
    a.click();
}


//socket.io
var btnConnect = document.querySelector('button#connect');
var btnLeave = document.querySelector('button#leave');
var inputRoom = document.querySelector('input#room');

 
var socket;                                                             // 声明socket变量，用于后续与服务器建立连接 
var room;                                                               // 声明room变量，用于存储用户输入的房间名  


// 定义连接服务器函数 
function connectServer() {
    // 使用socket.io的io.connect()方法建立与服务器的连接，并将连接对象赋值给socket变量
    socket = io.connect();

    // 连接建立后，启用离开按钮，禁用连接按钮，防止重复连接
    btnLeave.disabled = false;
    btnConnect.disabled = true;

    // 监听'joined'事件，当有用户加入房间时触发，打印加入信息到控制台
    socket.on('joined', function (room, id) {
        console.log('The User(' + id + ') have joined into ' + room);
    });
    // 监听'leaved'事件，当有用户离开房间时触发，打印离开信息到控制台  
    socket.on('leaved', function (room, id) {
        console.log('The User(' + id + ') have leaved from ' + room);
    });

    // 从输入框获取房间名，如果房间名不为空，则向服务器发送'join'事件，请求加入房间
    room = inputRoom.value;
    if (room !== '') {
        socket.emit('join', room);
    }

}

// 为连接按钮绑定点击事件处理函数，点击时调用connectServer函数，尝试连接服务器  
btnConnect.onclick = () => {
    connectServer();
}
// 为离开按钮绑定点击事件处理函数，点击时如果已输入房间名，则向服务器发送'leave'事件，请求离开房间，并断开连接  
btnLeave.onclick = () => {
    if (room !== '') {
        socket.emit('leave', room);
        btnLeave.disabled = true;
        btnConnect.disabled = false;
        socket.disconnect();
    }
}