在一些场景下，需要将nodejs打包为单个可执行程序，方便简单快速部署。

electron-builder
```json
package.json
{
	...
	"main": "src/electron.js",
	"scripts": {
		"start": "electron .",
		"build": "electron-builder",
		"build:win": "electron-builder --win --x64",
	},
	"build": {
		// 默认为true。Atom Shell Archive是一种存档格式，用于是否将public的源码，打包成一个单独的大文件
		"asar": true,
        "appId": "com.electron.demo",
        // 应用名
        "productName": "ElectronApp",
        // 应用文件名
        "artifactName": "${productName}-${version}.${ext}",
        // 应用图标
        "icon": "./build/icon.png",
        "files": [
            "src/**/*",
            ...
        ],
        // 拷贝的文件
        // 通过path.join(process.resourcesPath, ".env")读取该文件
        // mac系统process.resourcesPath路径为
		// /Applications/xxxx.app/Contents/Resources
        "extraResources": [
            {
                "from": ".env",
                "to": ".env"
            }
        ],
        "directories": {
            "output": "dist"
        },
        // 只打包所需的语言包，减少打包体积
        "electronLanguages": [
            "en",
            "zh-CN"
        ],
        "mac": {
            "target": "dmg"
        },
        "win": {
            "target": "nsis"
        }
    },
	...
}
```

pkg
```json
package.json
{
    ...
    "bin": "src/index.js",
    "scripts": {
		...
        "build": "rm -f *.exe && pkg ."
        ...
    },
    "pkg": {
        "targets": [
            "node18-win-x64"
        ],
        "assets": [
            "public/**/*",
            ".env"
        ]
    },
    ...
}
```

mac文件写入地址，通常为`/Library/Application Support/${appName}`

refs
- https://github.com/vercel/pkg
- https://github.com/nexe/nexe
- https://github.com/electron-userland/electron-builder
- https://nodejs.org/api/single-executable-applications.html
- https://github.com/ThinkInAIXYZ/deepchat/blob/dev/electron-builder.yml
