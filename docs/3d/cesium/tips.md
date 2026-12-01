###### 基础配置
Cesium存在很多css、图片、json的依赖，需要参考[官方webpack配置](https://cesium.com/learn/cesiumjs-learn/cesiumjs-webpack/)进行相关的配置。
或者使用插件，比如[vite-plugin-cesium](https://github.com/nshen/vite-plugin-cesium)
```js
import { defineConfig } from 'vite';
import cesium from 'vite-plugin-cesium'; // 引入插件
export default defineConfig({
    plugins: [cesium()],
});
```
###### 模型初始化
```js
// id为html元素id
 const viewer = new Cesium.Viewer(id, {
	animation: false,
	// 基础图层
	baseLayerPicker: false,
	// 全屏操作按钮
	fullscreenButton: false,
	// 地理位置检索
	geocoder: false,
	// 主页
	homeButton: false,
	// 选中控件详情
	infoBox: false,
	selectionIndicator: false,
	// 时间线
	timeline: false,
	sceneModePicker: false,
	// 操作指引
	navigationHelpButton: false,
});

// url为模型链接地址
const tileset = viewer.scene.primitives.add(
	new Cesium.Cesium3DTileset({ url }),
);

// promise加载文件
tileset.readyPromise.then((tileset) => {
    // 加载完成视角调整
	viewer.zoomTo(tileset, 
		new Cesium.HeadingPitchRange(
			0.5, 
			-0.2, 
			// 展示缩放比例设置
			tileset.boundingSphere.radius * 2.0
		)
	);
});
```

###### 事件绑定
```js
const { LEFT_CLICK, MOUSE_MOVE } = Cesium.ScreenSpaceEventType

const handler = new Cesium.ScreenSpaceEventHandler(viewer.canvas)

// 左键点击
handler.setInputAction(function (event) {
    var pick = viewer.scene.pick(event.position) //获取的pick对象
    var pickedEntity = Cesium.defined(pick) ? pick.id : undefined //pick.id即为entity
    console.log("选取的模型")
    console.log(pickedEntity)
}, LEFT_CLICK)


// 鼠标滑过
handler.setInputAction(function (movement) {
    var pick = viewer.scene.pick(movement.endPosition) //获取的pick对象
    var pickedEntity = Cesium.defined(pick) ? pick.id : undefined //pick.id即为entity
    console.log("选取的模型")
    console.log(pickedEntity)
}, MOUSE_MOVE)
```

###### 鼠标事件，高亮目标区块
https://sandcastle.cesium.com/?src=3D%2BTiles%2BFeature%2BPicking.html
https://zhuanlan.zhihu.com/p/137912364

###### 批量高亮目标区块
```js
tileset.style = new Cesium.Cesium3DTileStyle({
    color : {
        conditions : [
            ['${id} === 12313213', 'color("purple", 0.5)'],
            ['${Height} >= 50', 'color("red")'],
            ...
	        ["true", "rgba(0,0,0,0)"] // 隐藏其他区块
	        ["true", "rgba(0,0,0,0.1)"] // 其他区块透视效果
        ]
    },
});
```
###### 初始化后获取，cesium瓦片集合
```js
const tiles = []

// 瓦片加载过程中，收集瓦片
tileset.tileLoad.addEventListener((tile) => {
    let tmp = tile.content;

    if(tmp.featuresLength > 0){
        tiles.push(content);
    }
})

// 所有瓦片加载完成
tileset.allTilesLoaded.addEventListener(() => {
    // 通过遍历tiles，获取cesium瓦片集合
});
```

refs:
- https://www.vvpstk.com/public/Cesium/Documentation/index.html
- https://github.com/yafengstark/CesiumBook
