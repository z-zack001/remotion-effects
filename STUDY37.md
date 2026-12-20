# 韩国消费 · 37 个可编辑动效

[预览库](https://z-zack001.github.io/remotion-effects/study37.html) · [37 个 MP4](previews/study37) · [默认参数](src/study37/presets.json) · [组件入口](src/study37/index.jsx)

编号 D01 至 D37 对应《从消费看韩国 · 生存游戏》拉片笔记中的 37 个特写。按每段原时长重建动画，使用独立生成的照片、自绘图形和可替换图层。示意照片和徽章不作为史料或真实校徽使用。原片视频、署名、水印、配乐与旁白没有打包进预设。示例文案和百分比仅用于演示。

## 从一个样片开始

1. 在工程根目录执行 `npm ci`，再执行 `npm start`。若只需要这套动效，可执行 `npx remotion studio src/study37/entry.jsx`。
2. 在 Studio 的 Study37 文件夹中选择编号，打开 Props 面板。先改 title，再把自己的图片、视频放在 public/my-media 下。文件路径填写 `my-media/scene.mp4`，不写本机绝对路径。也可使用可直接访问的 HTTPS 媒体链接。
3. seconds 控制时长，strength 控制幅度，safe 仅在预览中显示横屏安全框。开关不会被渲染。修改媒体后请检查焦点、字幕范围和人物遮挡。D06 的前半句会按设计超出画面，末尾短词才是重点。
4. 打开 study37.html 可离线播放、慢放、下载单条 MP4 或编辑并保存 JSON。网页播放的是固定样片。下载的 JSON 放在仓库根目录后，运行网页中对应的渲染命令。需要实时看修改时请使用 Studio。

以 D01 为例，把下载的 D01.json 中 mediaA、mediaB 改成两段自己的素材，focusX、focusY 分别设为瞳孔中心在画面宽高中的比例。渲染单条可使用以下命令。

```sh
npx remotion render src/study37/entry.jsx D01 out/D01.mp4 --props=./D01.json
```

仅改部分参数时，未填写的顶层参数继承默认值。数组按原有项数填写。

```sh
npx remotion render src/study37/entry.jsx D20 out/我的白签.mp4 --props='{"subtitle":"决策偏差","title":"熟悉感如何改变选择","mediaA":"my-media/street.mp4","seconds":3}'
```

## 媒体与时间

- mediaA 到 mediaD、foreground、icons 可使用 JPG、PNG、WebP 等图像或 MP4、MOV、WebM 等视频。人物遮字优先使用透明 PNG、带透明通道的 WebM 或 ProRes 4444 MOV。普通不透明视频会挡住下一层，预设不自动抠像。
- 视频时间从当前合成起点计时，所有槽位同步。即使 B 到后半段才出现，也会从当前时刻取帧。请先准备长度覆盖合成的素材。默认静音，方便接入自己的音轨。
- 没有原生文字的镜头转场保留空 title 字段，可改成一行底字幕。D14 默认的“人”字有两段手写路径，换其他字后使用通用斜向揭示。D28 的徽章与 D16、D34 的中心符号均可用自备图像替换。D09、D26、D33 的塔楼为矢量场景，几何结构可在 figures.jsx 中编辑。
- 画布是 1920 × 1080，默认 60 fps。默认时长覆盖原片对应的整个动作，包括切换前后停留。D07、D11、D17、D18、D22、D33 等含快速闪光，请按需降低强度或暂停逐帧查看。

## 加入现有时间线

复制 src/study37、public/study37 目录并使用本仓库 package.json 声明的依赖。将动效放在与目标时长一致的 Sequence 中，进度会自动跟随实际帧数。

```jsx
import React from 'react';
import {Sequence, useVideoConfig} from 'remotion';
import {StudyEffect} from './study37';

export const Intro = () => {
  const {fps} = useVideoConfig();
  return (
    <Sequence from={Math.round(fps)} durationInFrames={Math.round(2.5 * fps)}>
      <StudyEffect id="D25" title="看见未来"
        mediaA="my-media/night.jpg" mediaB="" foreground="my-media/person.png" />
    </Sequence>
  );
};
```

## 批量重建和验证

```sh
node scripts/render-study37.cjs D01 D20
node scripts/render-study37.cjs
node scripts/check-study37.cjs
node scripts/study37-data.cjs
```

第一行只渲染指定编号。第二行会重新生成所有 MP4 和封面并覆盖对应文件。第三行使用系统 ffmpeg 生成测试视频，逐项对照替换后的画面。最后一行按 presets.json 和 guide.json 刷新离线展示数据。批量渲染和检查使用 @remotion/cli 随附的 renderer 和 bundler 依赖。

## 分项速查

时间码为参考片的分、秒、帧，原始时间基准为 30 fps，出点不含该帧。A、B、C、D 分别对应 mediaA、mediaB、mediaC、mediaD。

| 编号与视频 | 时间码 | 源码 | 替换方法 |
| --- | --- | --- | --- |
| [D01 瞳孔穿越](previews/study37/D01.mp4) | 00:03:12–00:05:20 | [cuts](src/study37/cuts.jsx) | A 放眼睛特写，B 放下一镜。将 focusX、focusY 对准瞳孔中心，羽化开口会围绕它扩张。 |
| [D02 暗化分色](previews/study37/D02.mp4) | 00:07:10–00:08:24 | [cuts](src/study37/cuts.jsx) | A 为人群，B 为主讲。先压暗和分离红青通道，再切入清晰画面。强度控制分色距离。 |
| [D03 竖片三联屏](previews/study37/D03.mp4) | 00:13:28–00:15:19 | [cuts](src/study37/cuts.jsx) | foreground 是开场，A、B、C 从左到右排成三列，D 是全幅收尾。三列适合竖视频。 |
| [D04 旗面显字](previews/study37/D04.mp4) | 00:21:20–00:23:26 | [titles](src/study37/titles.jsx) | A 为开场，B 留空显示内置图案，也可放自选图像。主词适合一到三个字。 |
| [D05 反色数字条](previews/study37/D05.mp4) | 01:00:03–01:03:09 | [titles](src/study37/titles.jsx) | C 为可选开场，A、B 为同一主题的远近景。副文先出，主文随黑色底板扫入。 |
| [D06 百分比合焦](previews/study37/D06.mp4) | 01:07:17–01:09:23 | [titles](src/study37/titles.jsx) | A 为切前画面，B 为切后画面。保留末尾的数值做近景，前缀刻意越过左边缘。完整显示建议只填三字以内。 |
| [D07 暖光闪白](previews/study37/D07.mp4) | 01:29:25–01:31:08 | [cuts](src/study37/cuts.jsx) | A 与 B 分别放入两个环境，交界处叠加暖白光。强度控制眩光。 |
| [D08 胶片漏光与色边](previews/study37/D08.mp4) | 01:47:18–01:49:07 | [cuts](src/study37/cuts.jsx) | A、B、C 三张资料画面依次切换，中段褪色并扫入漏光，两端保留通道偏移。 |
| [D09 高塔切单字](previews/study37/D09.mp4) | 01:52:01–01:53:29 | [figures](src/study37/figures.jsx) | A 为底纹，B 为单字后的底片。labels 控制竖列，副文写塔名，主文写最后一个字。 |
| [D10 环绕主标题](previews/study37/D10.mp4) | 01:57:22–02:00:06 | [titles](src/study37/titles.jsx) | A 转入 B，B 的主体请居中。标题自动拆成左右两组，副标题置顶，C 可改叠加图形。 |
| [D11 借灯光回切](previews/study37/D11.mp4) | 02:02:20–02:04:15 | [titles](src/study37/titles.jsx) | A 保留标题主视觉，B 接入实景。亮斑位于左侧，适合台灯或窗光。C 可改叠加图形。 |
| [D12 倒影字溶入](previews/study37/D12.mp4) | 02:20:26–02:22:09 | [titles](src/study37/titles.jsx) | 主文字和垂直反射先保持，再渐隐到 A。短词更适合倒影。 |
| [D13 黑白切彩色](previews/study37/D13.mp4) | 03:07:15–03:09:16 | [cuts](src/study37/cuts.jsx) | A 以灰度呈现，B、C 恢复彩色。用相同主体或相似视角连接两个时期。 |
| [D14 单字起笔](previews/study37/D14.mp4) | 04:23:24–04:25:21 | [titles](src/study37/titles.jsx) | A 切到 B，默认“人”分两笔写出。替换其他文案时用斜向笔锋揭示。 |
| [D15 画像切黑白双栏](previews/study37/D15.mp4) | 05:05:25–05:07:19 | [figures](src/study37/figures.jsx) | A 为环境，B 为左侧透明人像，foreground 为居中人物。主副文分别在右、左两列。建议两边各四字。 |
| [D16 四角文字旋转](previews/study37/D16.mp4) | 05:27:12–05:29:02 | [graphics](src/study37/graphics.jsx) | A 作为压暗的动态底片。主词和三项 labels 由四角旋转收拢，icons 第一项可更换中心符号。 |
| [D17 亮带扫入窄画幅](previews/study37/D17.mp4) | 05:29:28–05:31:23 | [cuts](src/study37/cuts.jsx) | A 上扫过竖亮带，B 进入 4:3 内窗，内窗保留模拟扫描线。 |
| [D18 右侧漏光回切](previews/study37/D18.mp4) | 05:39:10–05:40:25 | [cuts](src/study37/cuts.jsx) | A 在 4:3 内窗中播放，图表线覆盖在窄画幅里，右侧漏光散去后回到全幅 B。 |
| [D19 主讲跳近](previews/study37/D19.mp4) | 05:45:12–05:46:20 | [cuts](src/study37/cuts.jsx) | 只要 A 一路视频。焦点对准眼睛，先跳近再缓推。strength 调整推进幅度。 |
| [D20 白条扩成白纸](previews/study37/D20.mp4) | 06:06:18–06:08:08 | [titles](src/study37/titles.jsx) | A 为实拍背景，白签内放副文，白面盖满后显示主文和引导虚线。 |
| [D21 搜索框打字](previews/study37/D21.mp4) | 06:43:27–06:46:14 | [graphics](src/study37/graphics.jsx) | 从灰度 A 硬切到搜索框，主文按三段节奏输入，光标自动跟随。 |
| [D22 竖线闪过标题](previews/study37/D22.mp4) | 07:07:22–07:09:03 | [titles](src/study37/titles.jsx) | A 换成仰拍建筑或其他深色画面，竖亮线掠过后留下发光标题。 |
| [D23 单条变双条](previews/study37/D23.mp4) | 07:30:13–07:32:24 | [graphics](src/study37/graphics.jsx) | A 是底纹。主副文指下、上指标，labels 前两项为分组名，后四项填写上条和下条的比例，从小到大排列。 |
| [D24 标题中浮现人像](previews/study37/D24.mp4) | 07:48:04–07:50:02 | [figures](src/study37/figures.jsx) | 标题退暗，foreground 中的人像浮现，再换到 B。两张透明人像用同一身高比例。 |
| [D25 人物遮住后层字](previews/study37/D25.mp4) | 07:51:10–07:53:08 | [figures](src/study37/figures.jsx) | B 为可选前一人物，foreground 为最终透明人物。主标题放在人物背后，建议四字。A 控制底纹。 |
| [D26 推进塔楼入口](previews/study37/D26.mp4) | 08:09:12–08:11:20 | [figures](src/study37/figures.jsx) | 标题改塔楼名称。底层 A 建议使用低对比纹理，strength 控制视点靠近入口的幅度。 |
| [D27 毛笔交叉划除](previews/study37/D27.mp4) | 08:22:11–08:24:20 | [figures](src/study37/figures.jsx) | foreground 用透明正面人像。副文位于顶部，四个 labels 为左右成对概念，主词最后被墨迹打叉。 |
| [D28 三枚徽章依次升起](previews/study37/D28.mp4) | 08:37:01–08:39:18 | [graphics](src/study37/graphics.jsx) | A、B 是前后场景，icons 从左到右可放三幅透明徽章，空值使用原创示意徽章。主文与 labels 依次命名。 |
| [D29 报道分行高亮](previews/study37/D29.mp4) | 09:13:12–09:16:27 | [graphics](src/study37/graphics.jsx) | A 是文章下方插图。主文为标题，副文为署名，七行 labels 中的第二、三行依次着色。 |
| [D30 旧街切高层](previews/study37/D30.mp4) | 11:22:11–11:24:14 | [cuts](src/study37/cuts.jsx) | A 是旧街景，B、C、D 依次放现代楼群，最后回到 B。尽量交替近景和远景。 |
| [D31 实拍转关系图](previews/study37/D31.mp4) | 13:08:08–13:10:05 | [graphics](src/study37/graphics.jsx) | A 逐渐退暗，左侧两条 labels 分别连向右侧主文，白底依次从左向右铺开。 |
| [D32 沿虚线移动镜头](previews/study37/D32.mp4) | 13:15:10–13:18:06 | [graphics](src/study37/graphics.jsx) | 副文沿弧形路径逐字出现。labels 依次为左端两项、中间节点、下方说明和中文术语，主文为目的节点。 |
| [D33 穿过门洞见人像](previews/study37/D33.mp4) | 14:09:24–14:11:21 | [figures](src/study37/figures.jsx) | 副文显示在塔身，前景透明人像在穿门后出现。主文与四项 labels 组成下一场黑白对照。 |
| [D34 竖列汇成横题](previews/study37/D34.mp4) | 14:29:02–14:31:29 | [graphics](src/study37/graphics.jsx) | 五条 labels 以竖排出现，两侧文字收回后横向主标题跨过中缝自动反色。icons 可更换中心图案。 |
| [D35 城市年代倒回](previews/study37/D35.mp4) | 15:28:13–15:30:24 | [cuts](src/study37/cuts.jsx) | 从 foreground 开始，A、B、C、D 逐步回到更早年代，D 自动转为灰度。 |
| [D36 切黑发光字](previews/study37/D36.mp4) | 16:37:19–16:39:12 | [titles](src/study37/titles.jsx) | A 为主讲视频，标题用一个简短判断。切黑后一行字渐亮并收住。 |
| [D37 署名逐字出现](previews/study37/D37.mp4) | 16:56:11–16:58:11 | [titles](src/study37/titles.jsx) | A 淡出后，主文逐字打出，横线从两侧生长。副文建议用短英文。 |
