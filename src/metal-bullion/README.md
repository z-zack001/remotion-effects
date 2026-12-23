# 03 · 立体金属字与金银条下落

[循环播放与慢放](https://z-zack001.github.io/remotion-effects/#03) · [1080p 无声样片](../../previews/metal-bullion.mp4) · [参数示例](example.json) · [Remotion 组件](index.jsx)

[![几百亿，香槟金拉丝字面和分层下落的金银条](../../previews/metal-bullion.jpg)](https://z-zack001.github.io/remotion-effects/#03)

## 快速换字

在工程根目录首次执行 `npm ci`，再运行 `npm start`。进入 Remotion Studio，选 **MetalBullion**，在 **Props** 里修改下列三个值。改好后直接在 Studio 中渲染，或者把参数保存到 JSON 文件供命令行使用。

| 参数 | 默认值 | 修改效果 |
| --- | --- | --- |
| `text` | 几百亿 | 单行 1 至 24 个字符。支持常用简体中文、英文、数字和标点。以 2 至 6 个字最清晰 |
| `fontSize` | 292 | 1920 像素宽画面上的目标字面高度，范围 20 至 720。斜切边缘和立体侧面等比例变化，超宽时整行自动缩小 |
| `seconds` | 28 / 30 | 0.1 至 60 秒。片长按秒数乘帧率四舍五入。下落、转动、扫光、推近和字距同步调整 |

默认 1920 × 1080、30 fps，28 帧约 0.93 秒。下例将片头改成 2.4 秒，共 72 帧。

```json
{
  "text": "AI 3.5万亿",
  "fontSize": 230,
  "seconds": 2.4
}
```

## 画面和透明通道

| 合成 | `layer` | 画面 |
| --- | --- | --- |
| `MetalBullion` | `full` | 深色背景、反光曲线、金银条和金属字 |
| `MetalBullionAlpha` | `overlay` | 透明背景，金银条和金属字 |
| `MetalBullionAlpha` | `title` | 只有透明金属字和扫光 |
| `MetalBullionAlpha` | `bars` | 只有透明金银条 |

用 `centerY` 设置标题中心相对画面高度的位置。默认约 0.4065，设为 0.5 可垂直居中。标题在整个运动范围内保留安全边距。字数较多时，若放大字号不再生效，缩短文案即可留出空间。

## 命令行导出

在工程根目录选一条命令执行。MP4 输出到 `out/metal-bullion.mp4`，透明 ProRes 4444 输出到 `out/metal-bullion-alpha.mov`。再次运行同一命令会更新对应的输出文件。

```sh
npm run metal
npm run metal -- --props=src/metal-bullion/example.json
npm run metal:alpha
npm run metal:alpha -- --props='{"text":"千亿市值","fontSize":216,"seconds":1.6,"layer":"title"}'
npm run metal:alpha -- --props='{"layer":"bars","seconds":2}'
```

MP4 样片可直接观看。需要叠加在其他素材上时，选择透明合成并导出带 Alpha 通道的 MOV。所有合成都没有配音、音乐、口播字幕和原片说明。

## 在另一个 Remotion 项目中使用

将整个 `src/metal-bullion` 目录复制到新项目的 `src` 下。需要 React、Remotion 4、Zod 4 和 `@fontsource/noto-sans-sc`。若要在新项目的 Studio 中显示两个合成，在已注册的根组件中加入 `<MetalComposition />`。也可在时间轴中直接使用下面的组件。

```jsx
import React from 'react';
import {Sequence, useVideoConfig} from 'remotion';
import {MetalBullion, metalFrames} from './metal-bullion';

export function FinanceOpening() {
  const {fps} = useVideoConfig();
  const props = {text: '千亿市值', fontSize: 248, seconds: 1.8};
  return (
    <Sequence from={Math.round(2 * fps)} durationInFrames={metalFrames(props.seconds, fps)}>
      <MetalBullion {...props} />
    </Sequence>
  );
}
```

上例从父合成第 2 秒开始。父合成须容纳整个片段。若要把标题叠加在实拍上，在 `props` 中添加 `layer: 'title'`。

## 实现与运行环境

[金属字面](relief.js) 用本地 Fontsource 的 Noto Sans SC 900 字形计算边缘距离、倒角、拉丝高光和侧面。[金银条](bullion.js) 使用 WebGL 2 绘制 22 根具有独立深度和角速度的金银条。动作根据当前帧和总帧数计算，支持跳帧预览，无需原片、图片序列或外部建模程序。

包含金银条的合成需要 WebGL 2。导出脚本已配置 `--gl=swangle`。如 Studio 无法创建 WebGL 上下文，在支持 WebGL 2 的浏览器里打开预览，或使用上面的导出命令。软件渲染较慢时，可以在 Studio 中降低预览分辨率。只渲染 `title` 时不需要 WebGL。
