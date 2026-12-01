```javascript
'use strict'

const _ = require('lodash')
const proxy = require('koa2-nginx')
const Controller = require('egg').Controller

class GrafanaController extends Controller {
  // get settings
  get settings() {
    return _.get(this.ctx, 'app.config.settings.proxy.grafana')
  }

  // login proxy
  async login() {
    const { target, account } = this.settings

    await proxy({
      target,
      changeOrigin: true,
      logLevel: 'error',
      onProxyReq: proxyReq => {
        const oPost = JSON.stringify(account)

        proxyReq.setHeader('Content-Type', 'application/json')
        proxyReq.setHeader('Content-Length', Buffer.byteLength(oPost))
        proxyReq.write(oPost)
      }
    })(this.ctx)
  }

  // normal proxy
  async index() {
    const { target } = this.settings

    await proxy({
      target,
      changeOrigin: true,
      logLevel: 'error',
      onProxyRes(proxyRes) {
        // able to show grafana via iframe
        delete proxyRes.headers['x-frame-options']
      }
    })(this.ctx)
  }
}

module.exports = GrafanaController
```

