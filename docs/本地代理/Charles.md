##### http

- Proxy ⇒ Proxy settings ⇒ Proxies ⇒ 设置端口号

- 获取ip地址

  ```
  ifconfig en0
  ```

##### https

###### MAC

1. Charles ⇒ Help ⇒ SSL Proxying ⇒ Install Charles Root Certificate
2. Keychain ⇒ 选择Charles根证书 ⇒ 设置为Always Trust
3. Charles ⇒ Proxy ⇒ SSL Proxying Settings ⇒ SSL Proxying ⇒ Enable SSL Proxying（Host: *，Port: *）

###### 安卓

1. wifi ⇒ 配置代理 ⇒ 手动 ⇒ 配置ip
2. 浏览器访问 https://chls.pro/ssl
3. 下载证书
4. 安装（必须选择vpn & app，否则无法解析相关req、res）

###### IOS

1. wifi ⇒ 配置代理 ⇒ 手动 ⇒ 配置ip
2. 浏览器访问https://chls.pro/ssl
3. 下载证书
4. 通用 ⇒ 描述文件 ⇒ 安装证书
5. 通用 ⇒ 关于本机 ⇒ 证书信任设置