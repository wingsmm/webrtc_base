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
