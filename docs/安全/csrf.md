跨站请求伪造（Cross-site request forgery），利用用户已经登录的身份，在未经授权的情况下执行某些预定的操作

**XSS**利用的是用户对网站的信任，**CSRF**利用的是网站对用户访问环境的信任

##### 防护策略

- 对Cookie设置SameSite属性
	- 跨域请求Cookie不随着发送
- Origin Header、Referer Header
	- 同源检测，确保请求来自预期的来源
- CSRF Token
	- 服务器发送Token至浏览器（通过cookie或接口）
	- 每次发起请求获取该Token，放置到query、body或者header中发送给服务端
	- 服务器验证Token是否有效
	- 更新token
- 校验码


refs:
- https://www.eggjs.org/zh-CN/core/security#%E5%AE%89%E5%85%A8%E5%A8%81%E8%83%81-csrf-%E7%9A%84%E9%98%B2%E8%8C%83
- https://tech.meituan.com/2018/10/11/fe-security-csrf.html
- https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html#synchronizer-token-pattern