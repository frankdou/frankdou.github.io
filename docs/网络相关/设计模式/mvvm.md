MVVM（Model–View–ViewModel）是一种前端架构模式。在`MVVM`框架下视图和模型是不能直接通信的，只能通过`ViewModel`进行交互，它能够监听到数据的变化，然后通知视图进行自动更新。而当用户操作视图时，`ViewModel`也能监听到视图的变化，然后通知数据做相应改动，这实际上就实现了数据的双向绑定

##### Model（模型）
数据模型，即应用程序中用于保存数据的对象

##### View（视图）
用户界面，即呈现给用户的界面元素

##### ViewModel（视图模型）
视图模型，它是View和Model之间的中间层。
ViewModel将Model中的数据（loading状态、提示文字、etc）同步到View中，并且负责处理View中的用户的行为逻辑（事件、操作），并将其转换为Model操作


ref：
- https://www.jianshu.com/p/a898ef83f38c
- https://juejin.cn/post/6870870526341054478