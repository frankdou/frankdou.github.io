```javascript
import Vue from 'vue';
import * as Sentry from '@sentry/browser';
import * as Integrations from '@sentry/integrations';

const isEnabled = window.ENV && window.ENV === 'production';

// 生产、灰度环境才会开启
if (isEnabled) {
    // 因代码一致，故通过protocal来判断环境确认
    const envName =
        window.location.protocol === 'https:' ? 'production' : 'staging';

    Sentry.init({
        dsn: 'xxxxxx,
        // 确保配置里的release和webpack里的sentry的release保持一致
        environment: envName,
        release: window.VERSION,
        integrations: [
            new Integrations.Vue({ Vue, attachProps: true }),
            new Sentry.Integrations.GlobalHandlers({
                onunhandledrejection: false,
            }),
        ],
        beforeSend(event, hint) {
            const exception = hint.originalException;
            if (exception.stack) {
              // 自定义处理
            }
            return event;
        },
    });
}
```

