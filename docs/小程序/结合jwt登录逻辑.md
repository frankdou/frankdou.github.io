storage获取token数据

- 有
  - 使用已有token，刷新token
    - 成功
      - 首页
      - 如果有returnUrl，使用returnUrl重定向
    - 失败
      - 根据api状态码
        - 跳转登录页、etc
  
- 无
  - 获取token
    
    - wx.login获取code 
      - 定时器，每5min刷新code
        - https://developers.weixin.qq.com/miniprogram/dev/api/open-api/login/wx.login.html
    
    - 用户点击登录button
      - 调用wx.getUserProfile获取用户基本信息
        - 成功
          - 展示手机授权button，引导授权手机号
            - 成功
              - 提交基本信息至后端
                - 刷新token，保存至storage
                - 使用该token，进行后续api的交互
            - 失败
              - 提示失败，etc
        - 失败
          - 提示失败，etc