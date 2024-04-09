#!/bin/bash  
  
# 检查并安装 npm 包  
check_and_install_npm_package() {  
    local package=$1  
    npm list $package >/dev/null 2>&1  
    if [ $? -ne 0 ]; then  
        echo "Installing $package..."  
        npm install $package  
        if [ $? -ne 0 ]; then  
            echo "Failed to install $package"  
            exit 1  
        fi  
    else  
        echo "$package is already installed"  
    fi  
}  
  
# 定义一个函数来检查并杀死监听特定端口的进程  
kill_processes_on_port() {  
    local port=$1  
    lsof -i :$port &> /dev/null  
    if [ $? -eq 0 ]; then  
        for pid in $(lsof -t -i :$port); do  
            echo "Killing process on port $port with PID $pid..."  
            kill $pid  
            # 可以增加错误检查以确保进程已被杀死  
        done  
        # 等待一段时间确保进程已经关闭  
        sleep 1  
    else  
        echo "No process running on port $port"  
    fi  
}  
  
# 检查并安装所需的 npm 包  
check_and_install_npm_package express  
check_and_install_npm_package serve-index  
  
# 检查并杀死监听8080和8081端口的进程  
kill_processes_on_port 8080  
kill_processes_on_port 8081  
  
# 在后台运行src目录下的server.js，并获取其进程ID  
node server.js &  
server_pid=$!  
echo "Server started with PID $server_pid"  
  
# 注意：这里没有检查 server.js 是否成功启动。  
# 可以通过其他机制（如检查日志文件或服务器响应）来实现。