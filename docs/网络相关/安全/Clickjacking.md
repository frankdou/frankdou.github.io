点击劫持（ClickJacking）是一种视觉上的欺骗手段，攻击者通过使用一个透明的iframe，覆盖在一个网页上，然后诱使用户在该页面上进行操作，通过调整iframe页面的位置，可以使得伪造的页面恰好和iframe里受害页面里一些功能重合（按钮），以达到窃取用户信息或者劫持用户操作的目的

##### 防护策略

- X-Frame-Options
  - DENY
    - 不允许通过 iframe 的方式展示
  - SAMEORIGIN
    - 可以在相同域名下通过 iframe 的方式展示
  - ALLOW-FROM
    - 可以在指定来源的 iframe中展示
- 使用iframe的sandbox属性，判断当前页面是否被其他页面嵌套
  - https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/iframe#attr-sandbox