##### API接口

选择request

##### 参数匹配规则

- 全匹配

- url

- 全路径


##### 数据生成

数据模板

##### Mock模板

```json
{
  "data": {
    "code": 0,
    "data": {
      "id|1-10000": 1,
      "name|30-100": "",
      "items|1-20": [
        {
          "pic": "@image(800x800)",
          "images|1-20": [
            "@image(800x800)"
          ]
        }
      ],
    },
    "requestId": "adfc3201-b157-458a-bd49-3935d11ea515"
  },
  "statusCode": "200",
  "header": ""
}

```



ref: http://mockjs.com/examples.html

