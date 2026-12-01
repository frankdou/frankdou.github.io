```nginx
server {
    listen       443 ssl;
    # 域名，支持multiple
    server_name  *.test.com;
    # 刚生成的crt
    ssl_certificate      /Users/aaa/workspace/proxy/_wildcard.test.com+3.pem;
    # 刚生成的key
    ssl_certificate_key  /Users/aaa/workspace/proxy/_wildcard.test.com+3-key.pem;

    location / {
        # 本地服务器地址及端口
        proxy_pass http://localhost:3000;
        # for http
        # proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        # proxy_set_header Host $host;
        # proxy_set_header X-Forward-Proto https;
        # proxy_http_version 1.1;
        # for websocket
        # proxy_set_header Upgrade $http_upgrade;
        # proxy_set_header Connection "upgrade";
    }
}
```

