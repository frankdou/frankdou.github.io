## 1. 通过 UTM 安装 Windows

参考文档：
- [https://docs.getutm.app/guides/windows/](https://docs.getutm.app/guides/windows/)
- [https://xanzhu.com/zh/blog/install-windows-utm-apple-silicon](https://xanzhu.com/zh/blog/install-windows-utm-apple-silicon)
    

直接安装 **Windows 11 x64** 环境（通过 UTM 模拟 x64 架构），避免部分原生依赖包缺少 ARM64 预编译版本的问题。

---

## 2. 安装 Node.js

访问 Node.js 官方下载页面：

[https://nodejs.org/](https://nodejs.org/)


安装完成后验证：

```powershell
node -v
npm -v
```

正常情况下应输出对应版本号。

---

## 3. 常见问题

### 3.1 node -v 正常，但 npm -v 报错

#### 现象

```powershell
node -v
# 正常输出版本号

npm -v
# 报错
```

常见错误：

```powershell
npm.ps1 cannot be loaded because running scripts is disabled on this system
```

#### 原因

Windows PowerShell 默认执行策略（Execution Policy）禁止执行 `.ps1` 脚本，而 npm 在 PowerShell 中通过脚本启动，因此会被拦截。

#### 解决方法

1. 以管理员身份打开 Windows PowerShell
    
2. 执行：
    

```powershell
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
```

3. 输入：
    

```text
Y
```

4. 重新打开终端并验证：
    

```powershell
npm -v
```

---

### 3.2 pnpm install 卡住不动

#### 现象

执行：

```powershell
pnpm install
```

长时间无响应或直接卡死。

#### 原因

pnpm 的核心机制依赖于：

- Hard Link（硬链接）
    
- Symbolic Link（符号链接）
    

而 UTM 的共享目录（WebDAV / VirtFS）属于虚拟文件系统，并不完全支持 Windows 与 macOS 之间的原生链接操作。

当项目位于共享目录时，pnpm 创建链接可能出现：

- 卡死
    
- 安装极慢
    
- 安装失败
    

#### 解决方法

不要直接在 UTM 共享目录中执行 pnpm。

将项目完整复制到 Windows 本地磁盘，例如：

```text
C:\Users\<用户名>\Desktop\project
```

或：

```text
D:\workspace\project
```

然后在本地磁盘中执行：

```powershell
pnpm install
```

通常即可恢复正常速度。

---

### 3.3 pnpm 多平台兼容配置

如果项目需要同时支持：

- macOS（Apple Silicon）
    
- Windows x64
    

可在 `package.json` 中增加：

```json
{
  "pnpm": {
    "supportedArchitectures": {
      "os": [
        "darwin",
        "win32"
      ],
      "cpu": [
        "arm64",
        "x64"
      ]
    }
  }
}
```

#### 作用

允许 pnpm 同时安装：
- macOS ARM64 依赖
- Windows x64 依赖
    

避免不同开发环境之间频繁删除和重新安装依赖。


#### 3.4 存在原生模块依赖，不建议使用pnpm

pnpm 使用**硬链接 + symlink** 的方式管理 `node_modules`，结构和 npm/yarn 不同。
electron-builder 在重新编译原生模块时，有时候**找不到 symlink 指向的真实路径**，会导致编译失败。

```json
{
  "pnpm": {
    "shamefully-hoist": true
  }
}
```

#### 3.5 编译原生模块需要本地 C++ 工具链

- 下载 https://visualstudio.microsoft.com/visual-cpp-build-tools/
- 安装后，继续安装`使用 C++ 的桌面开发 --- Desktop development with C++`
- 最终完成后，通过`npx node-gyp --version`命令，在项目中验证

#### 3.6  局域网访问设置
- UTM左侧列表选中虚拟机，点击右上角的 **编辑(Edit)** 按钮
- 在左侧菜单中选择 **网络” (Network)**
- 将 **网络模式” (Network Mode)** 从默认的“共享网络 (Shared Network)”修改为 **桥接（高级） (Bridged (Advanced))**。
- 将**桥接接口** 改为**wi-fi（en0）**