# 使用OpenSSL的genrsa命令生成一个2048位的RSA私钥，并将其输出到名为ca.key的文件中。  
# 这个私钥将用作证书颁发机构（CA）的私钥。  
openssl genrsa -out ca.key 2048   
  
# 使用OpenSSL的req命令创建一个新的X.509证书请求，并用之前生成的ca.key私钥自签名它，  
# 生成一个自签名的根证书（同时也是一个CA证书），并将其输出到名为ca.crt的文件中。  
# 这个证书将用作我们自己的证书颁发机构的根证书。  
openssl req -x509 -new -key ca.key -out ca.crt   
  
# 再次使用OpenSSL的genrsa命令生成另一个2048位的RSA私钥，这次是为了服务器，  
# 并将它输出到名为server.key的文件中。  
openssl genrsa -out server.key 2048   
  
# 使用OpenSSL的req命令创建一个新的证书请求（CSR, Certificate Signing Request），  
# 这个请求将使用服务器的私钥（server.key）进行签名，并将请求输出到名为server.csr的文件中。  
openssl req -new -key server.key -out server.csr   
  
# 使用OpenSSL的x509命令将之前生成的服务器证书请求（server.csr）转换为一个X.509证书。  
# 这个证书将由我们之前创建的CA证书（ca.crt）和CA私钥（ca.key）签名。  
# -sha256指定使用SHA-256哈希算法对证书进行签名。  
# -CAcreateserial表示如果序列号文件不存在，则创建一个。  
# -days 3650设置证书的有效期为3650天（约10年）。  
# 最后，将生成的服务器证书输出到名为server.crt的文件中。  
openssl x509 -req -sha256 -in server.csr -CA ca.crt -CAkey ca.key -CAcreateserial -days 3650 -out server.crt