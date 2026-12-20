# 司法的共识 · 52 个 Remotion 动效预设

[打开编辑页](../../judicial.html)　·　[MP4 与封面](../../previews/judicial/)　·　[文件参数](../../previews/judicial/parameters.csv)

整套预设按拉片顺序编号。可以从 **16 斜图扶正**、**29 聊天气泡**、**30 收腰闪扩**、**39 竖卡让位** 和 **50 停顿打字** 开始。每段用独立图层绘制，包含可替换的视觉素材、底部对白和参数。人物、示例文书、网页与场景均为重新绘制的演示内容。示例文案只展示排版，不对应真实案卷，不能用作案件事实或法律依据。

## 直接换素材

1. 在浏览器打开项目根目录的 `judicial.html`。网页使用 Remotion Player 实时重放预设，可在下方按字幕、缩放、分屏、转场筛选，或输入两位编号。点选预设后使用右侧编辑区。
2. 修改文字，展开“图中文字与注记”依次替换节点或正文。字幕用半角竖线 `|` 分成多句，按时长平均切换。人物建议用透明 PNG 或透明 WebM，书房适合横屏，手机适合竖屏。普通场景默认裁切铺满，独立人物等比完整显示。选取的文件在当前页面中预览，不上传。请使用浏览器支持的格式，建议选 H.264 MP4，片长至少等于合成时长。
3. “下载原版 MP4”获取示例成片。“保存当前参数 JSON”保存自己的修改。网页刷新后编辑内容会重置，保存的 JSON 只记录文件名，不含图片或视频本体。保留文件名并把所选素材放进项目的 `public/` 目录。
4. 在项目根目录用下列命令渲染修改版。首次解压或从 GitHub 克隆后先运行 `npm ci`。本机现有动效库已有依赖时可跳过。命令行中可以直接拖入 JSON 的绝对路径。

```sh
node src/judicial/custom.cjs Judicial-16.json
```

结果保存在 `out/custom/`，文件名带时间戳。JSON 改过名字时在命令末尾加原预设编号，例如 `node src/judicial/custom.cjs 我的版本.json 16`。需要把视频原声作为对白时，请在剪辑软件中另铺原声。组件里的视频默认静音。

## Studio 与源码

- 在根目录执行 `npm start`，打开 Judicial 文件夹，在 Props 面板编辑。也可以只加载本组，执行 `npx remotion studio src/judicial/entry.jsx`。
- `title` 为主文案、署名或卡片标题。`subtitle` 为对白。`labels` 按数组下标提供弧字、分栏标题、英文副题与文书内容，原顺序应保留。部分标题或图层只在转场前后短暂出现。替换文书整图时，正文由新图提供，动画标注仍按模板轨道运行，需按新字行检查位置。
- `media`、`media2` 使用下表中的槽位。路径相对 `public/`，例如 `talk.mp4` 或 `people/a.png`。空路径会回到演示插画。`background` 为最底层，部分场景在前景铺满时会遮住它。19–21 号的背景放在撕纸内部。
- `ink` 控制字幕与部分标题，`accent` 控制强调色，建议采用六位 HEX。`seconds` 控制总时长，关键帧按比例调整。更换长文案、异形素材后请在定格和移动过程中复查可读性。
- [Presets.jsx](Presets.jsx) 定义时间线、参数面板和安全区字幕。[shared.jsx](shared.jsx) 提供图片、视频、人物及画布组件。[Illustrations.jsx](Illustrations.jsx) 绘制人物与书房。动效见 [Stage.jsx](Stage.jsx)、[Logic.jsx](Logic.jsx)、[Talk.jsx](Talk.jsx)。对应的 `*-data.js` 存放默认文字和时长。
- 单独重渲示例用 `node src/judicial/render.cjs 16 29 50`，不写编号将覆盖整组示例视频。编辑源文件后可执行 `node src/judicial/build-gallery.cjs` 重建网页播放器。Remotion、Player 与 CLI 使用 4.0.550，依赖版本由根目录锁文件记录。
- 本组参考原片构图和动作次序，手动重建动画与时间曲线。独立演示根据阅读需要调整为 2–4 秒，并为字幕、人物和信息图预留横屏安全边距。示例不含原片截图、真人口播或原声。导出为 1920×1080、60 fps、H.264 High、BT.709、yuv420p，52 段合计 9534 帧、158.9 秒。静音预览没有音轨。已完成本地解码和画面抽检。

## 编号、预览与替换位置

| 编号与 MP4 | 效果 | 秒 | 主素材 | 辅助素材 | 分镜 |
|---|---|---:|---|---|---|
| [Judicial-01](../../previews/judicial/Judicial-01.mp4) | 纸团展开成银幕 | 2.2 | 西装人物 | 持证人物 | [Stage](Stage.jsx) |
| [Judicial-02](../../previews/judicial/Judicial-02.mp4) | 虚线串起三段关系 | 3.2 | 左侧人物 | 右侧人物 | [Stage](Stage.jsx) |
| [Judicial-03](../../previews/judicial/Judicial-03.mp4) | 舞台换景与黄圆移焦 | 2.8 | 左侧人物 | 右侧人物 | [Stage](Stage.jsx) |
| [Judicial-04](../../previews/judicial/Judicial-04.mp4) | 大厅下撤与法庭拼装 | 2.3 | 左侧人物 | 右侧人物 | [Stage](Stage.jsx) |
| [Judicial-05](../../previews/judicial/Judicial-05.mp4) | 两张索赔卡错拍展开 | 3.0 | 左侧人物 | 右侧人物 | [Stage](Stage.jsx) |
| [Judicial-06](../../previews/judicial/Judicial-06.mp4) | 法庭隐去与文书进场 | 2.6 | 左侧文书 | — | [Stage](Stage.jsx) |
| [Judicial-07](../../previews/judicial/Judicial-07.mp4) | 左文右图同步标注 | 3.8 | 左侧文书 | 右栏人物 | [Stage](Stage.jsx) |
| [Judicial-08](../../previews/judicial/Judicial-08.mp4) | 只换左页保留右栏 | 2.6 | 左侧文书 | 右栏人物 | [Stage](Stage.jsx) |
| [Judicial-09](../../previews/judicial/Judicial-09.mp4) | 比例字幕与钱堆落点 | 2.8 | 左侧文书 | 右栏人物 | [Stage](Stage.jsx) |
| [Judicial-10](../../previews/judicial/Judicial-10.mp4) | 侧栏退出再换标题 | 2.8 | 左侧文书 | 右栏人物 | [Stage](Stage.jsx) |
| [Judicial-11](../../previews/judicial/Judicial-11.mp4) | 跨行高亮与弧线接力 | 3.5 | 左侧文书 | 右栏人物 | [Stage](Stage.jsx) |
| [Judicial-12](../../previews/judicial/Judicial-12.mp4) | 文书滚至判项与图标补全 | 3.4 | 左侧文书 | 右栏人物 | [Stage](Stage.jsx) |
| [Judicial-13](../../previews/judicial/Judicial-13.mp4) | 人像与斜页对向入场 | 2.6 | 讲述窗 | 文书底图 | [Logic](Logic.jsx) |
| [Judicial-14](../../previews/judicial/Judicial-14.mp4) | 五张逻辑卡折返排布 | 4.0 | 讲述窗 | 文书底图 | [Logic](Logic.jsx) |
| [Judicial-15](../../previews/judicial/Judicial-15.mp4) | 红叉和问号依次改写 | 3.0 | 讲述窗 | 文书底图 | [Logic](Logic.jsx) |
| [Judicial-16](../../previews/judicial/Judicial-16.mp4) | 斜图扶正接管全屏 | 2.5 | 讲述窗 | 文书底图 | [Logic](Logic.jsx) |
| [Judicial-17](../../previews/judicial/Judicial-17.mp4) | 白页自底升起再淡出 | 2.8 | 文书页面 | 印章或标志 | [Stage](Stage.jsx) |
| [Judicial-18](../../previews/judicial/Judicial-18.mp4) | 人物配对与弧形日期 | 3.2 | 左侧人物 | 右侧人物 | [Stage](Stage.jsx) |
| [Judicial-19](../../previews/judicial/Judicial-19.mp4) | 撕纸开洞切入卧室 | 2.4 | 左侧人物 | 右侧人物 | [Stage](Stage.jsx) |
| [Judicial-20](../../previews/judicial/Judicial-20.mp4) | 人物拉开与手写纸条 | 3.4 | 左侧人物 | 右侧人物 | [Stage](Stage.jsx) |
| [Judicial-21](../../previews/judicial/Judicial-21.mp4) | 手写笔记分行涂黄 | 3.4 | 左侧人物 | 右侧人物 | [Stage](Stage.jsx) |
| [Judicial-22](../../previews/judicial/Judicial-22.mp4) | 撤空一拍再升入正文 | 2.7 | 文书页面 | 印章或标志 | [Stage](Stage.jsx) |
| [Judicial-23](../../previews/judicial/Judicial-23.mp4) | 判决原文逐行扫亮 | 3.8 | 文书页面 | 印章或标志 | [Stage](Stage.jsx) |
| [Judicial-24](../../previews/judicial/Judicial-24.mp4) | 斜排文书阵列逐张点亮 | 3.8 | 右侧案例 | 左侧案例 | [Logic](Logic.jsx) |
| [Judicial-25](../../previews/judicial/Judicial-25.mp4) | 共识图覆盖斜排底图 | 2.2 | 斜排案例 | 逻辑卡底图 | [Logic](Logic.jsx) |
| [Judicial-26](../../previews/judicial/Judicial-26.mp4) | 问号淡出与绿勾弹入 | 2.4 | 斜排案例 | 逻辑卡底图 | [Logic](Logic.jsx) |
| [Judicial-27](../../previews/judicial/Judicial-27.mp4) | 竖屏手机与山景视差 | 2.9 | 手机画面 | 山景前层 | [Talk](Talk.jsx) |
| [Judicial-28](../../previews/judicial/Judicial-28.mp4) | 撕边换向与双人滑入 | 2.6 | 右侧讲述人 | 左侧人物 | [Talk](Talk.jsx) |
| [Judicial-29](../../previews/judicial/Judicial-29.mp4) | 白绿聊天气泡逐条上移 | 3.9 | 右侧讲述人 | 左侧人物 | [Talk](Talk.jsx) |
| [Judicial-30](../../previews/judicial/Judicial-30.mp4) | 检索页收腰闪扩 | 2.0 | 检索页面 | — | [Talk](Talk.jsx) |
| [Judicial-31](../../previews/judicial/Judicial-31.mp4) | 窗内滚动与底图叠化 | 2.9 | 检索页面 | — | [Talk](Talk.jsx) |
| [Judicial-32](../../previews/judicial/Judicial-32.mp4) | 沿弧补字再落勾 | 3.3 | 斜排案例 | 逻辑卡底图 | [Logic](Logic.jsx) |
| [Judicial-33](../../previews/judicial/Judicial-33.mp4) | 白字逐显与红条托底 | 3.7 | 斜排案例 | 逻辑卡底图 | [Logic](Logic.jsx) |
| [Judicial-34](../../previews/judicial/Judicial-34.mp4) | 巨型问号与两段推近 | 2.5 | 斜排案例 | 逻辑卡底图 | [Logic](Logic.jsx) |
| [Judicial-35](../../previews/judicial/Judicial-35.mp4) | 书房小窗上浮淡入 | 2.4 | 讲述窗 | — | [Talk](Talk.jsx) |
| [Judicial-36](../../previews/judicial/Judicial-36.mp4) | 六宫格逐格翻入 | 3.6 | 退场讲述窗 | 格子底图 | [Logic](Logic.jsx) |
| [Judicial-37](../../previews/judicial/Judicial-37.mp4) | 左侧权利表与右侧人物链 | 4.0 | 中间人物 | 西装人物 | [Logic](Logic.jsx) |
| [Judicial-38](../../previews/judicial/Judicial-38.mp4) | 抽出人物单独成卡 | 2.6 | 人物竖卡 | 卡片底图 | [Logic](Logic.jsx) |
| [Judicial-39](../../previews/judicial/Judicial-39.mp4) | 竖卡缩向左下让出右栏 | 3.6 | 人物竖卡 | 卡片底图 | [Logic](Logic.jsx) |
| [Judicial-40](../../previews/judicial/Judicial-40.mp4) | 遮暗其余节点轮流点亮 | 3.8 | 人物竖卡 | 卡片底图 | [Logic](Logic.jsx) |
| [Judicial-41](../../previews/judicial/Judicial-41.mp4) | 两格换成长条再打问号 | 3.4 | 人物竖卡 | 卡片底图 | [Logic](Logic.jsx) |
| [Judicial-42](../../previews/judicial/Judicial-42.mp4) | 图表居中与问号放大 | 3.5 | 人物竖卡 | 卡片底图 | [Logic](Logic.jsx) |
| [Judicial-43](../../previews/judicial/Judicial-43.mp4) | 问题上退与人像上浮 | 2.4 | 讲述窗 | — | [Talk](Talk.jsx) |
| [Judicial-44](../../previews/judicial/Judicial-44.mp4) | 固定讲述窗与署名渐变 | 3.8 | 讲述窗 | — | [Talk](Talk.jsx) |
| [Judicial-45](../../previews/judicial/Judicial-45.mp4) | 横窗硬切回竖屏直播 | 2.7 | 横向讲述窗 | 手机画面 | [Talk](Talk.jsx) |
| [Judicial-46](../../previews/judicial/Judicial-46.mp4) | 横向擦入胶片金句 | 2.9 | 手机画面 | 字卡纹理 | [Talk](Talk.jsx) |
| [Judicial-47](../../previews/judicial/Judicial-47.mp4) | 判决书斜入旋正接正文 | 3.3 | 文书封面 | 文书正文 | [Talk](Talk.jsx) |
| [Judicial-48](../../previews/judicial/Judicial-48.mp4) | 白纸上的跨行荧光笔 | 3.8 | 文书页面 | — | [Talk](Talk.jsx) |
| [Judicial-49](../../previews/judicial/Judicial-49.mp4) | 快速翻页与两处定位 | 3.5 | 文书页面 | 上一页 | [Talk](Talk.jsx) |
| [Judicial-50](../../previews/judicial/Judicial-50.mp4) | 虚焦判决与停顿打字 | 2.2 | 文书页面 | — | [Talk](Talk.jsx) |
| [Judicial-51](../../previews/judicial/Judicial-51.mp4) | 大字切回圆角讲述窗 | 2.4 | 讲述窗 | 退场文书 | [Talk](Talk.jsx) |
| [Judicial-52](../../previews/judicial/Judicial-52.mp4) | 落版前逐句收束 | 4.0 | 讲述窗 | — | [Talk](Talk.jsx) |
