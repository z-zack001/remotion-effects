# Remotion 动效库

## 01 · 绿色放大花字

![绿色放大花字预览](previews/green-quote.gif)

[MP4 预览](previews/green-quote.mp4) · [花字组件](src/GreenQuote.jsx) · [合成与参数面板](src/index.jsx)

镜头从一行印刷文字缓慢拉远。约 0.53 秒时两条黑底从左向右扫开，绿色宋体关键词错时浮现，约 3.97 秒处切到 1.63 倍近景。默认时长 5.07 秒，60 fps。画面由代码绘制，无需原视频、口播或本机字体。预览为压缩版。

### 换成自己的文案

安装 Node.js 后，在仓库目录运行以下命令。首次渲染可能需要联网下载浏览器。

```sh
npm ci
npm start
```

在 Remotion Studio 中选择一个合成，打开 Props 面板。把 `keyword` 改为需要强调的短句，同时修改前后文与译文。确认画面后从 Studio 渲染。命令行脚本使用源码默认值，也可传 JSON 文件覆盖。

| 合成 | 用途 | 导出命令 |
| --- | --- | --- |
| GreenQuote | 横屏全屏，结尾特写允许前后文出画 | `npm run render` |
| GreenQuoteOverlay | 透明双条，叠在现有视频上，前约半秒为透明等待 | `npm run overlay` |
| GreenQuoteVertical | 竖屏全屏，给右侧互动栏和底部文案留白 | `npm run vertical` |

文件写入 `out/`。透明版使用 ProRes 4444 MOV，需在支持 Alpha 的剪辑软件中叠放在主轨上方。三版均为无声动效。

| 参数 | 说明 |
| --- | --- |
| keyword、prefix、suffix | 强调词和两侧文字，建议关键词 4 至 10 字 |
| translation | 第二条文字，留空则隐藏整条 |
| above、below | 背景上下文，建议替换成对应主题的完整句子 |
| accent、strip | 强调色和底条颜色 |
| seconds、punch | 总时长（秒）和结尾放大倍数，关键帧按时长等比例调整 |
| safe | 开启后让整行落在安全框中。竖屏始终启用 |
| overlay、texture | 透明背景和镜头质感开关 |

### 在其他项目中调用

复制 `src/GreenQuote.jsx`，安装依赖 `@fontsource/noto-serif-sc`、`@fontsource/noto-sans-sc` 和与项目匹配的 Remotion。以下示例让组件在父合成第 2 秒出现并持续 4 秒。

```jsx
import React from 'react';
import {Sequence, useVideoConfig} from 'remotion';
import {GreenQuote} from './GreenQuote';

export const QuoteExample = () => {
  const {fps} = useVideoConfig();
  return (
    <Sequence from={Math.round(2 * fps)} durationInFrames={Math.round(4 * fps)}>
      <GreenQuote keyword="只剩最后七天" prefix="距离截止" suffix="了"
        translation="Only seven days left" seconds={4} safe overlay accent="#56ef24" />
    </Sequence>
  );
};
```

中文字体由 Fontsource 的 Noto Serif SC 和 Noto Sans SC 包提供。若修改默认文案，检查长句在扫入和切近景后的可读性。
