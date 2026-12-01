##### 日志路径
```
/usr/local/var/log/nginx
```
##### 通过homebrew启动、关闭等
```
brew services restart nginx
```
##### 隐藏nginx版本号
```
server_tokens off;
```
##### 查看配置文件所在文件夹
```
// 通常为 /opt/homebrew/etc/nginx/nginx.conf
nginx -t
```
##### 静态文件地址
```
/opt/homebrew/Cellar/nginx/版本号/html
```
#### 嵌套的公共路径下部署项目配置
```
location / {
	root html;
	index index.html index.htm;
}
location /subpath {
	alias  dist（或者/opt/homebrew/Cellar/nginx/1.23.3/dist）;
	try_files $uri $uri/ /index.html;
}
```