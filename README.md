# 天空外卖管理端 - 详细部署指南

## 📋 项目简介

本项目是一个餐饮管理后台系统，基于 **Vue 2 + TypeScript + Element UI** 构建。

**核心功能**：
- 📊 数据看板（工作台、数据统计）
- 🍽️ 菜品管理、套餐管理
- 📦 订单管理
- 👥 员工管理
- 🔐 权限控制

---

## 🛠️ 环境准备（重要！）

### 1. Node.js 版本要求

**推荐版本**：Node.js 16.x - 18.x

⚠️ **重要提示**：
- 最低要求：Node.js 16.x
- 最高支持：Node.js 24.x
- **不支持**：Node.js 25+（已过新）
- **不推荐**：Node.js < 16（可能导致 fibers 编译失败）

#### 查看当前 Node.js 版本
```bash
node -v
```

#### 如果版本不对，请升级或降级 Node.js

**Windows 用户**：
1. 访问 [Node.js 官网](https://nodejs.org/)
2. 下载并安装 **LTS 版本**（推荐 18.x）
3. 安装完成后重启终端

**使用 nvm 管理多个 Node 版本**（推荐）：
```bash
# 安装 nvm-windows
# 下载地址：https://github.com/coreybutler/nvm-windows/releases

# 安装 Node 18
nvm install 18.17.0

# 使用该版本
nvm use 18.17.0

# 查看已安装的版本
nvm list
```

---

### 2. npm 版本检查

```bash
npm -v
```

要求：npm >= 8.x

如果需要升级 npm：
```bash
npm install -g npm@latest
```

---

## 📦 完整安装步骤

### 步骤 1：清理旧的安装（如果是首次安装可跳过）

如果之前安装失败过，先清理：

```bash
# 删除 node_modules 文件夹
rmdir /s /q node_modules

# 删除 package-lock.json
del package-lock.json

# 清理 npm 缓存
npm cache clean --force
```

### 步骤 2：配置 npm 镜像源（加速下载）

```bash
# 使用淘宝镜像（速度快）
npm config set registry https://registry.npmmirror.com

# 验证是否设置成功
npm config get registry
```

### 步骤 3：安装依赖（三种方法）

#### 方法 A：标准安装（推荐首选）

```bash
npm install --legacy-peer-deps
```

**参数说明**：
- `--legacy-peer-deps`：忽略 peer dependency 冲突（这个项目必须使用）

**预计时间**：3-10 分钟（取决于网络速度）

**成功标志**：看到 `added XXXX packages` 提示

---

#### 方法 B：如果方法 A 失败（npm 报错）

```bash
# 先清理缓存
npm cache clean --force

# 再次尝试安装
npm install --legacy-peer-deps --verbose
```

`--verbose` 参数会显示详细日志，方便排查问题。

---

#### 方法 C：如果还是失败（终极方案）

```bash
# 1. 删除 node_modules 和 package-lock.json
rmdir /s /q node_modules
del package-lock.json

# 2. 清理缓存
npm cache clean --force

# 3. 使用强制模式安装
npm install --force
```

⚠️ **注意**：`--force` 可能会安装不兼容的依赖，仅在上述方法都失败时使用。

---

### 步骤 4：验证安装是否成功

```bash
# 查看 node_modules 目录是否存在
dir node_modules

# 查看关键依赖是否安装
npm list vue
npm list element-ui
npm list typescript
```

如果看到版本号，说明安装成功。

---

## 🚀 启动开发环境

### 方法 1：标准启动

```bash
npm run serve
```

**预期输出**：
```
 INFO  App running at:
  - Local:   http://localhost:8888/
  - Network: http://192.168.x.x:8888/

  App ready in 12345ms.
```

### 方法 2：如果端口被占用

错误信息：`Port 8888 is already in use`

**解决方案**：

#### 方案 A：结束占用端口的进程（Windows）

```bash
# 查找占用 8888 端口的进程
netstat -ano | findstr :8888

# 假设找到 PID 为 12345，结束该进程
taskkill /F /PID 12345

# 重新启动
npm run serve
```

#### 方案 B：修改端口号

编辑 `vue.config.js`，找到：
```javascript
devServer: {
  port: 8888,
  // ...
}
```

改为其他端口，比如 8080：
```javascript
devServer: {
  port: 8080,
  // ...
}
```

### 方法 3：手动打开浏览器

如果启动后没有自动打开浏览器，手动访问：
```
http://localhost:8888
```

---

## 🔧 常见问题与解决方案

### ❌ 问题 1：npm install 报 "Exit handler never called"

**原因**：npm 自身的 bug

**解决方案**：
```bash
# 1. 清理缓存
npm cache clean --force

# 2. 删除 .npmrc 文件（如果有）
del .npmrc

# 3. 重新安装
npm install --legacy-peer-deps
```

---

### ❌ 问题 2：fibers 编译失败

错误信息包含 `fibers`、`node-gyp` 等关键词

**解决方案 A**：降低 Node.js 版本到 14.x 或 16.x

```bash
# 使用 nvm 切换到 Node 16
nvm install 16.20.2
nvm use 16.20.2

# 重新安装
npm install --legacy-peer-deps
```

**解决方案 B**：跳过 fibers 安装

```bash
# 设置环境变量
set SASS_BINARY_SITE=https://npm.taobao.org/mirrors/node-sass

# 重新安装
npm install --legacy-peer-deps
```

---

### ❌ 问题 3：ESLint 相关报错

```
Module build failed (from ./node_modules/eslint-loader/index.js):
```

**临时解决方案**（开发期间关闭 ESLint）：

编辑 `vue.config.js`：
```javascript
module.exports = {
  // ... 其他配置
  lintOnSave: false  // 添加这行
}
```

然后重启：
```bash
npm run serve
```

---

### ❌ 问题 4：TypeScript 类型错误太多

```
Found X errors. Watching for file changes.
```

**临时解决方案**：

编辑 `tsconfig.json`：
```json
{
  "compilerOptions": {
    "strict": false,        // 改为 false
    "skipLibCheck": true,   // 确保为 true
    "noImplicitAny": false  // 添加这行
  }
}
```

---

### ❌ 问题 5：热更新太慢

**优化方案**：

在 `vue.config.js` 中添加：
```javascript
module.exports = {
  // ... 其他配置
  configureWebpack: {
    watchOptions: {
      ignored: /node_modules/,
      aggregateTimeout: 300,
      poll: 1000
    }
  }
}
```

---

### ❌ 问题 6：Element UI 样式丢失

**解决方案**：

检查 `src/main.ts` 中的导入顺序：
```typescript
// 正确的顺序
import 'element-ui/lib/theme-chalk/index.css'
import '@/styles/element-variables.scss'
import '@/styles/index.scss'
```

---

### ❌ 问题 7：登录接口请求失败

错误：`Network Error` 或 `404`

**原因**：后端服务未启动或代理配置错误

**解决方案**：

1. 确认后端服务已启动（默认端口 8080）

2. 检查 `.env.development` 配置：
```bash
VUE_APP_URL = 'http://localhost:8080/admin'
```

3. 检查 `vue.config.js` 代理配置：
```javascript
proxy: {
  '/admin': {
    target: process.env.VUE_APP_URL || 'http://localhost:8080',
    changeOrigin: true,
    ws: true
  }
}
```

---

## 📝 开发技巧

### 1. 快速重启项目

```bash
# 停止当前运行的项目（Ctrl + C）

# 清理缓存
npm run clean  # 如果没有这个脚本，手动删除 node_modules

# 重新启动
npm run serve
```

### 2. 查看完整的错误日志

```bash
# 查看详细日志
npm run serve -- --verbose

# 或者查看日志文件
type .logs\*.log
```

### 3. 生产环境测试

```bash
# 本地构建
npm run build

# 预览构建结果
npx serve dist
```

---

## 🎯 快速开始（懒人包）

如果你不想看那么多，直接执行这三步：

```bash
# 1. 配置镜像源
npm config set registry https://registry.npmmirror.com

# 2. 安装依赖（如果失败就多试几次）
npm install --legacy-peer-deps

# 3. 启动项目
npm run serve
```

然后访问 http://localhost:8888

---

## 📞 需要帮助？

如果遇到以上未列出的问题，请提供以下信息：

1. **Node.js 版本**：`node -v`
2. **npm 版本**：`npm -v`
3. **完整错误日志**：复制终端的错误信息
4. **操作系统**：Windows/Mac/Linux

---

## 🎉 成功标志

当看到以下输出时，说明项目启动成功：

```
✅ App running at:
  - Local:   http://localhost:8888/
  
✅ 页面自动打开
  
✅ 可以看到登录界面
```

现在可以开始您的开发工作了！🚀
