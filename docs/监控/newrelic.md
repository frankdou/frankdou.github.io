https://www.npmjs.com/package/newrelic

配置app_name、license_key

业务逻辑埋点
```js
const newrelic = require('newrelic');

async function handleOrderJob(order) {
  return await newrelic.startBackgroundTransaction('processOrder', 'JobQueue', async () => {
    try {
      // 1. 执行业务逻辑
      await processOrderLogic(order);
		
      // 2. 记录【成功】的自定义事件
      newrelic.recordCustomEvent('OrderTaskResult', {
        status: 'success',
        orderId: order.id,
        amount: order.price,
        source: 'WeChatPay'
      });

    } catch (error) {
      // 3. 记录错误（用于 APM 错误分析）
      newrelic.noticeError(error);

      // 4. 记录【失败】的自定义事件（用于业务报表）
      newrelic.recordCustomEvent('OrderTaskResult', {
        status: 'failed',
        orderId: order.id,
        errorMessage: error.message
      });

      throw error; // 继续抛出，确保事务标记为失败
    }
  });
}
```

程序退出前上报数据
```js
try {
	newrelic.shutdown(
		{ collectPendingData: true, timeout: 3000 },
		(error) => {
			if (error) {
				console.error('New Relic shutdown error:', error);
			} else {
				console.log('New Relic data sent successfully.');
			}
		},
	);
	console.error('Shutdown report success');
} catch (error) {
	console.error('Shutdown report error:', err);
}
```

通过newrelic查询
```sql
SELECT count(*) FROM OrderTaskResult WHERE status = 'failed'
```

本地开发禁用，修改package.json
```json
{
	...
	"dev": "NEW_RELIC_ENABLED=false npm run dev"
	...
}
```