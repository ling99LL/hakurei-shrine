# 博丽神社 · 幻想乡的一隅

[99889988.xyz](https://99889988.xyz/) 的 Three.js 微缩庭院展示页。转动庭院，走近鸟居、拜殿和社务所，看灵梦在白昼扫地，或等山间入夜后，去廊下看看小酌的伊吹萃香。

| 白昼 | 黄昏 | 夜晚 |
| --- | --- | --- |
| [![白昼](preview-day.png)](preview-day.png) | [![黄昏](preview-dusk.png)](preview-dusk.png) | [![夜晚](preview-night.png)](preview-night.png) |

[查看庭院近景](preview-details.webp) · [查看手机竖屏预览](preview-mobile.png)

## 游览

- 拖动旋转，滚轮缩放，按住右键拖动平移。手机上单指旋转，双指捏合或平移。
- 左下角选择流转、白昼、黄昏或夜晚。流转模式下三分钟一轮，切到后台时暂停。
- 视角栏的左右箭头依次切换庭院全景、鸟居、拜殿、手水舍、樱树、社务所。点击环绕图标可自动旋转，手动操作即停。
- 用右上角的眼睛按钮隐藏界面，轻点画面或按 Esc 恢复。支持全屏的浏览器会显示全屏按钮。
- 按 R 复位视角，H 切换界面，? 打开操作说明。聚焦庭院后可用方向键旋转，Shift 加方向键平移，+ 和 − 缩放。

开启系统“减少动态效果”后，默认停在白昼，静止时按需绘制，可手动开启昼夜流转或环绕。WebGL 不可用时自动显示静态庭院。

## 运行与部署

从仓库根目录启动本地静态服务器。

```powershell
py -m http.server 8642 --bind 127.0.0.1
```

访问 <http://127.0.0.1:8642/>。仓库入口使用 ES 模块，需通过 HTTP 或 HTTPS 访问。部署只需将 `index.html` 和整个 `assets/` 放在同一级目录，保留子目录结构，无需打包或外部 CDN。

| 文件 | 用途 |
| --- | --- |
| `index.html`、`assets/shrine.css` | 页面结构、题字、时段背景和响应式布局 |
| `assets/viewer.js` | 操作栏、快捷键、背景切换和静态预览 |
| `assets/camera.js`、`assets/orbit.js` | 视角参数、平滑切换和交互控制 |
| `assets/scene.js` | 灯光、时间、渲染和 WebGL 恢复 |
| `assets/garden.js` | 组装庭院，控制灯笼、落花和原有角色 |
| `assets/architecture.js` | 瓦面、屋脊、檐下木构、门廊和鸟居 |
| `assets/trees.js` | 樱树、松树和枫树的枝干、树冠和风摆 |
| `assets/landscape.js`、`assets/surfaces.js` | 苔地、花丛、石砌底座和木石纹理 |
| `assets/batch.js` | 合并相容的几何体，保留独立运动的分组 |
| `assets/three-OBJEQaXR.js` | 原有 Three.js 运行库 |
| `assets/reimu/`、`assets/suika/` | 原有角色图集，夜间图集延后加载 |

## 素材与署名

[山景生成说明与字体来源](ARTWORK.md) · [原始在线版本](https://hakurei-shrine.netlify.app/)

东方 Project 及其角色版权归上海爱丽丝幻乐团所有，本项目为同人性质的展示页面。
