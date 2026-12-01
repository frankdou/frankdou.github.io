##### Cookie

- 客户端保存用户信息的一种机制，用来记录用户的一些信息
- 可能被复制、篡改，相对不安全
- 会随着http交互传接，影响性能，所以Cookie可存储的数据不能过大，最大为4kb
- 一般情况下存储的是纯文本，对象需要序列化之后才可以存储，解析需要反序列化
- 二级域名之间的 Cookie 共享
  - 将domain（域）设置成**共同的顶级域名**

##### Session

- 用户访问特定页面或资源
	- 服务器检查请求是否包含Session ID
		- 如果没有Session ID，服务器将创建一个新的Session ID，并向客户端发送一个名为"Set-Cookie"的HTTP响应头，其中包含Session ID值
		- 如果客户端禁止使用Cookie，可以通过url（sid=xxx）的方式使用
- 服务端Session ID
	- 使用redis、memcached进行缓存，似的多服务器可验证
	- 数据相对更安全
	- 可以使用来跟踪每个客户的购物车和订单等


ref: 
https://zhuanlan.zhihu.com/p/158186278
