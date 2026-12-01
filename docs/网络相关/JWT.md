##### Json Web Token

由三部分组成，这些部分由`.`分隔

###### Header

Header会被Base64Url编码为JWT的第一部分

```
签名算法、令牌类型
{
    "alg": "HS256",
    "typ": "JWT"
}
```

###### Payload

- Payload是有关实体（通常是用户）和其他数据的声明，会被Base64Url编码为JWT的第二部分
- 因为base64是对称解密的，归类为明文信息，不建议存放敏感信息

```
 iss（JWT的签发者）
 exp（expires,到期时间）
 sub（主题）
 aud（JWT接收者）
 iat(issued at，签发时间)
 scopes（权限）
 ...
```

###### Signature

Signature部分的生成需要base64编码之后的Header，base64编码之后的Payload，密钥（secret）

```shell
HMACSHA256(
  base64UrlEncode(header) + "." +
  base64UrlEncode(payload),
  secret
)
```

##### 过程

- 用户登录
  - JWT生成token和refresh_token，返回客户端（refresh_token的过期时间长于token的过期时间）
    - 客户端保存token和refresh_token，并携带token，请求服务端资源
      - token校验
        - token解析，获取相关信息
        - 对header、payload使用秘钥签名，对比是否一致，从而判断token有效性
          - 没有过期
            - 将请求资源返回给客户端
          - 已过期，返回token过期提示
            - 客户端尝试用refresh_token请求新的token、refresh_token

##### 优点

- 不会自动被带至请求头，需要手动获取发送
- 不依赖 Cookie，可跨端跨程序应用
- 易于扩展
- 服务器保持了无状态特性，不需要将用户信息存在服务器或Session中
- 对于单点登录需要不停的向 SSO站点发送验证请求的模式节省了大量请求

##### 缺点

- 假的登录失效，假如用之前的token只要没过期仍然能够登陆成功
- 安全性依赖密钥，一旦密钥暴露风险较大
- 加密生成的数据比较长，相对来说占用了更大的流量



ref: https://www.ruanyifeng.com/blog/2018/07/json_web_token-tutorial.html