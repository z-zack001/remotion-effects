# Remotion 动效库

## 03 · 立体金属字与金银条下落

[循环预览与慢放](https://z-zack001.github.io/remotion-effects/#03) · [修改文字、字号和时长](src/metal-bullion/README.md) · [1080p 样片](previews/metal-bullion.mp4) · [可直接改的参数](src/metal-bullion/example.json)

在 Remotion Studio 选择 `MetalBullion`，在 Props 里改 `text`、`fontSize` 和 `seconds`。默认「几百亿」为 28 帧。选择 `MetalBullionAlpha` 可分别导出透明字层、金银条或两层组合。

[![立体金属字与金银条下落](previews/metal-bullion.jpg)](https://z-zack001.github.io/remotion-effects/#03)

## 人物财经片 · 52 个 CZ 动效预设

[播放与改字](https://z-zack001.github.io/remotion-effects/cz.html#CZ15) · [原片时间索引与复用说明](src/cz/README.md) · [1,420 行逐秒分析](src/cz/timeline.csv) · [54 段剪辑表](src/cz/references.csv) · [52 条 1080p 样片](previews/cz/)

按抖音作者 Evelyn 爱武林的 CZ 人物片拆解。支持按编号跳转、逐帧慢放、替换本地素材和保存参数。公开演示用自绘插画与示意数据，原片仅在自己的设备上加载。

[![转盘、三叠报道、年份导航与章节标题](src/cz/cover.jpg)](https://z-zack001.github.io/remotion-effects/cz.html#CZ15)


## 司法的共识 · 52 个可编辑动效

[在线编辑与慢放](https://z-zack001.github.io/remotion-effects/judicial.html) · [使用说明与逐项索引](src/judicial/README.md) · [52 个 MP4](previews/judicial/) · [Remotion 源码](src/judicial/)

在网页中选一段，改字幕，换图片或视频，保存参数。Remotion Studio 中的 Judicial 文件夹可逐个编辑和渲染。示例使用原创矢量人物和虚构文书，横屏 1080p、60 fps、无声。

[![斜图扶正接管全屏](previews/judicial/Judicial-16.jpg)](previews/judicial/Judicial-16.mp4)

## 韩国消费 · 37 个可编辑预设

[预览与下载](https://z-zack001.github.io/remotion-effects/study37.html) · [使用说明和逐项参数](STUDY37.md) · [独立 MP4](previews/study37) · [源码](src/study37)

在 Studio 里打开 Study37 文件夹，可替换文案、图片或视频。样片使用原创演示素材，按原参考片段的时长编排。离线浏览请直接打开 study37.html。

[播放 D01 瞳孔穿越](previews/study37/D01.mp4)


[01 绿色放大花字](https://z-zack001.github.io/remotion-effects/#01)　·　[02 开场英文标题花字](https://z-zack001.github.io/remotion-effects/#02)

## 02 · 开场英文标题花字

![开场英文标题花字](previews/opening-title.gif)

[在线慢放](https://z-zack001.github.io/remotion-effects/#02) · [高清 MP4](previews/opening-title.mp4) · [透明 MOV 下载](https://z-zack001.github.io/remotion-effects/previews/opening-title-alpha.mov) · [标题组件](src/OpeningTitle.jsx) · [矢量字形](src/TitleLetters.jsx)

红色窄体英文从画面下方的固定边界快速升起，减速停稳后保持到切镜。字身下缘渐隐，人物遮住经过的文字。示例为 1920 × 1080、60 fps、2.83 秒的无声片头，使用原创 AI 演唱会静帧和人像遮罩。仅保留参考片中的英文标题段。

### 在剪辑软件里直接使用

下载透明 MOV，放在原视频上方。若要让字从人物背后出现，再在顶层放一份时间对齐、已经抠出人物的原视频。下载版使用 QuickTime Animation 编码，若剪辑软件不支持，可在下方工程中渲染 ProRes 4444。透明版只含标题。

### 在 Remotion 里修改

安装 Node.js 后在仓库目录执行 `npm ci`、`npm start`。选择 `OpeningTitle` 查看演唱会示例，选择 `OpeningTitleAlpha` 编辑透明字层。在 Studio 的 Props 面板里改参数并渲染，或执行以下命令。

```sh
npm run opening
npm run opening-alpha
npm run opening -- --props='{"title":"Midnight Stage","color":"#ffe846","safe":true,"seconds":4}'
```

| 参数 | 用途 |
| --- | --- |
| title、color、tracking | 英文文案、颜色、字距。优先用 8 至 24 个英文字母，A–Z 和 a–z 由矢量路径绘制，部分数字及特殊字符使用系统字体 |
| seconds、delaySeconds、riseSeconds | 合成时长、上移前等待、上移时长，单位为秒。默认等待 0.1 秒，用 0.4 秒升起，剩余时间停住 |
| top、widthRatio、capHeight | 标题顶部、整行宽度、大写字高相对画幅的比例 |
| bottomOpacity、safe | 底部不透明度。默认还原宽幅排版，上平台可开启 safe 内收两侧 |
| background、mask、foreground | 放在 public 下的文件名。换图时同步更换黑白遮罩，白色代表保留人物。无前景时清空 mask。使用视频时将 background 设为底片，将 foreground 设为同步透明视频，例如 ProRes 4444 MOV，清空 mask。遮罩不跟踪运动 |

将 [OpeningTitle.jsx](src/OpeningTitle.jsx) 和 [TitleLetters.jsx](src/TitleLetters.jsx) 一起复制到已有 Remotion 工程，即可不依赖示例图片单独使用字层。将以下组件放在背景和透明人物层之间。

```jsx
import {RisingTitle} from './OpeningTitle';

export const MyTitle = () => (
  <RisingTitle title="Midnight Stage" color="#ff1414" seconds={4}
    top={0.16} widthRatio={0.82} riseSeconds={0.5} safe />
);
```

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
