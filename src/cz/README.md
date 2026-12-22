# 人物财经片的 52 个 Remotion 预设

[打开可编辑动效库](https://z-zack001.github.io/remotion-effects/cz.html#CZ15) · [逐秒索引](timeline.csv) · [原片剪辑表](references.csv) · [默认参数](catalog.json) · [52 条独立 MP4](../../previews/cz/)

[![三色扇面、报道堆栈、年份导航和暖光标题](cover.jpg)](https://z-zack001.github.io/remotion-effects/cz.html#CZ15)

参照抖音作者 Evelyn 爱武林的[《CZ赵长鹏：最不可能的币圈之王》](https://www.douyin.com/video/7654786846802611494)整理。原片角标为 Evelyn 趣消费。这里的预设用原创插画、示意文字与虚构数字重建构图和运动。未取得原作者分层文件、精确字体、插件或关键帧曲线。原片、抽帧、旁白和配乐均未随仓库分发。

## 怎样看这条片

1. 开场先看形状。00:01:20 的圆币在不同底图间保持中心位置，随后转成行情图上的亮点。00:05 左右切白纸，斜向刷出肖像。复用时先匹配圆心和运动方向，再安排闪白。
2. 00:47–00:50 的三张报道从下往上叠压。让新卡盖住前卡的图片区，却露出前一条标题。读者可以同时看到三个证据各自强调什么。
3. 01:47 先出现白珠，再长出扇面。01:56 左右蓝区的四个字由散到聚。14:57、15:10、22:00 附近重用同一图形。再次出现时缩短组装过程，直接转到正在讲的那一瓣。
4. 02:31、06:02、07:26、09:07、19:12 观察左侧导航。白三角维持在固定高度，通过上下移动、放大和提亮当前卡片交代进度。右侧资料镜头仍占主体。
5. 07:43 的图先读局部，镜头跟着线条走，最后退到全图。13:38 的四词结构则先走折线，横线画完才出现结论。两个动作都让观众按口播顺序阅读。
6. 17:16 关键词围绕人物移动，前排盖住衣服，后排被头部遮住。若用实拍，先把人物抠出为带透明通道的前景，便于区分遮挡关系。
7. 22:33 横金线在多个实拍镜头上延续。23:07 照片改用发光细线连接。23:19 门缝的光又把同一元素带到片尾。

## 字幕与统计口径

- 1920 × 1080，30 fps，42,572 帧。从 00:00:00 到 23:39:00 每秒取第 30 × 秒数帧，共 1,420 个采样点，末秒仅两帧。时间码均为分、秒、帧，帧号从 0 起算。表中 54 个选段保留了部分前后余量，出点不计入。
- 按画面内容拆成 570 段。逐秒表的主体、动作、画中画、建议沿用所在段的观察。另在每一秒按相邻原帧的缩小画面测量帧差，正文区域避开上下边缘。局部峰值大于 12 且超过七帧中位数的 1.65 倍时记为候选。595 个候选可能含闪光、运镜和画面内运动，也可能漏掉叠化。它们不能直接当成剪辑刀数。
- 本机用 Vision 识别整秒图下部居中的文字框。1,150 个点接近画内白字，120 个点接近黑边嵌字，150 个点未可靠检出。统计的是采样点，同一句可能重复出现。框高约 60 px，常见中心高度约 976 和 1,016 px。OCR 框高不等于字体字号。字幕未识别的秒点仍可看本地原帧。
- 普通字幕多为白色粗黑体右倾、硬黑影、底部单行。重建用苹方或 Noto Sans SC、约 10 度倾斜和 3 × 4 px 投影。CZ01 和 CZ02 默认为横屏留白上移，分别放在 y=852 和 872。对照原版可在 Scene.jsx 调整。段落引文用宋体近似，章名用楷体，英文重音用 Impact 等窄粗体。字体随设备回退。
- 每个预设以一个主要类别归档，跨类别效果见逐秒表的关联编号。重复使用的动作只保留一套可编辑模板。编号按预设分组，原片顺序见时间索引。

## 如何使用

打开仓库根目录的 cz.html，可离线预览。点击预设，修改文字、速度或颜色，保存 JSON。时间栏用秒和帧显示。多项标签按原数量用半角竖线分隔。素材在浏览器本地读取，JSON 仅保存文件名。A 多为人像，B 多为底图，以各卡说明为准。替换前景时优先用透明 PNG，视频应覆盖整个动作。换长标题后检查裁切。

从仓库根目录执行以下命令。下载的参数文件放在仓库根目录，素材原文件放进 public。默认素材为源码内的 SVG，示范中的数值、图形和英文报告都不可作为新闻证据。

```sh
npm ci
npx remotion studio src/cz/entry.jsx
npx remotion render src/cz/entry.jsx CZ15 out/CZ15.mp4 --props=./CZ15.json
npx remotion render src/cz/entry.jsx CZ-Reel out/CZ-Reel.mp4 --video-bitrate=25M --color-space=bt709
```

主工程入口 src/index.jsx 也包含 CZ 文件夹。示例合辑 1920 × 1080、60 fps、11,722 帧、无声。单个预设的 seconds 控制整体运动时间。嵌入其他时间线时，给 CZEffect 传入 catalog.json 中某一项，用 Sequence 控制起点和时长。

```jsx
import {CZEffect} from './src/cz/Presets';
import presets from './src/cz/catalog.json';
import {Sequence, useVideoConfig} from 'remotion';
export function Insert(){
  const {fps}=useVideoConfig();
  const props={...presets.find(x=>x.id==='CZ15'), title:'投入|体验|回报',seconds:6};
  return <Sequence from={Math.round(3*fps)} durationInFrames={Math.round(props.seconds*fps)}>
    <CZEffect {...props}/>
  </Sequence>;
}
```

透明开关移除底色，内置照片、纸张和画面仍有自身颜色。CZ01、CZ02、CZ10、CZ41 和 CZ52 支持单独叠加。将 transparent 设为 true 后用带 Alpha 的 MOV 导出。MP4 不保存透明度。

```sh
npx remotion render src/cz/entry.jsx CZ01 out/CZ01.mov --props=./CZ01.json --codec=prores --prores-profile=4444 --pixel-format=yuva444p10le --image-format=png
```

### 对照原片与更新网页

本地已有对应版本原片时，可把文件放到 public/原片.mp4，并单独执行 `npx remotion studio src/cz/reference.jsx`。CZ-All 连续播放 54 段原速无声选段，另有 52 个单独合成。此入口依赖 30 fps 的相同版本，编号标签和时码可关闭。切勿把原片随代码提交或放入公开静态站点。

若修改预设代码或 catalog.json，请从根目录重建网页包。proof.jsx 是逐项五帧抽查的独立入口。

```sh
npx esbuild src/cz/Gallery.jsx --bundle --minify --legal-comments=inline --outfile=src/cz/gallery.min.js
npx remotion render src/cz/proof.jsx Proof out/cz-check --sequence --image-format=jpeg
```

## 逐项对照

|编号|类别|原片选段（分:秒:帧）|预设名|动作与替换说明|
|---|---|---|---|---|
|[CZ01](https://z-zack001.github.io/remotion-effects/cz.html#CZ01)|字幕|00:10:09–00:12:08<br>23:02:04–23:06:06|斜黑体口播|原片后段的白色粗斜体中心约在高度 90%，下方黑色硬投影。示范上移至安全区。|
|[CZ02](https://z-zack001.github.io/remotion-effects/cz.html#CZ02)|字幕|00:21:00–00:24:15|黑边嵌字|早段字幕借下黑边排一行，文字略探入画面。此版加宽上下遮幅，让字留在安全框。|
|[CZ03](https://z-zack001.github.io/remotion-effects/cz.html#CZ03)|动效|00:00:00–00:01:27|黑白人像与绿码|先见黑白肖像，竖向绿色字符逐列增亮。A 用透明前景可以看见后层。|
|[CZ04](https://z-zack001.github.io/remotion-effects/cz.html#CZ04)|转场|00:01:12–00:03:14|圆心锁定换底|暖光擦过币面，多幅背景在固定圆心后跳换。可用 A 替换中央物件。|
|[CZ05](https://z-zack001.github.io/remotion-effects/cz.html#CZ05)|动效|00:02:25–00:05:05|发光折线追踪|红色圆点沿锯齿底图走，镜头从局部退至全图。标签为示意，不能当行情。|
|[CZ06](https://z-zack001.github.io/remotion-effects/cz.html#CZ06)|转场|00:04:21–00:06:16|纸纹斜刷显影|前几帧留白，斜笔锋横向扫开黑白肖像，末段停住。A 为人物，B 为背景。|
|[CZ07](https://z-zack001.github.io/remotion-effects/cz.html#CZ07)|转场|00:09:26–00:12:06|口播同轴跳近|同一主体短停后景别阶跃收紧，保持眼睛高度，避免全程匀速放大。|
|[CZ08](https://z-zack001.github.io/remotion-effects/cz.html#CZ08)|动效|00:15:13–00:17:25|白片掠过与人物提亮|倾斜白片横扫，合照其余部分变暗。A 用已抠主体，B 换合照，二者定位须一致。|
|[CZ09](https://z-zack001.github.io/remotion-effects/cz.html#CZ09)|画中画|00:46:16–00:50:17|三叠报道与黄划线|后卡露出标题，前一张报道从底部上推，关键词高亮接力。用竖线隔开三条标题。|
|[CZ10](https://z-zack001.github.io/remotion-effects/cz.html#CZ10)|花字|00:52:25–00:55:18|采访英文重音|英文窄体沿受访者下方从左至右分拍出现，底部另留口播字幕。|
|[CZ11](https://z-zack001.github.io/remotion-effects/cz.html#CZ11)|画中画|00:57:28–01:00:13|三列人像墙|三条竖幅铺满，姓名小字落在每列下方。A 和 B 交替，第三列用不同取景。|
|[CZ12](https://z-zack001.github.io/remotion-effects/cz.html#CZ12)|转场|01:11:26–01:15:05|斜照急退扶正|黑白照片先占满屏，再转为黑底白边小图；先退后缓停。|
|[CZ13](https://z-zack001.github.io/remotion-effects/cz.html#CZ13)|画中画|01:19:19–01:22:17|纸面双窗|白底上两根黑白竖条异向显影，中间留纸缝，第二条稍迟。|
|[CZ14](https://z-zack001.github.io/remotion-effects/cz.html#CZ14)|转场|01:39:10–01:46:25|纸牌翻面推近|牌从景深外入场，过侧面时换正面，倾斜放大遮挡底片。|
|[CZ15](https://z-zack001.github.io/remotion-effects/cz.html#CZ15)|动效|01:46:11–02:04:00|三色发光转盘|白珠先落位，金红蓝扇区依次拼合，第三组字符收拢后整盘旋转。三项用竖线分隔。|
|[CZ16](https://z-zack001.github.io/remotion-effects/cz.html#CZ16)|画中画|02:09:16–02:22:16|旧照接力后拉|相片从画外缩回，上一张变浅，留在纸面当下一张的背景。|
|[CZ17](https://z-zack001.github.io/remotion-effects/cz.html#CZ17)|花字|02:21:15–02:30:26|暖光双语章名|橙色漏光退去，左侧两行金色书法字和窄英文、右侧黑白人物露出。|
|[CZ18](https://z-zack001.github.io/remotion-effects/cz.html#CZ18)|画中画|02:29:27–02:35:02|左侧影像目录|左侧小图纵移，当前项放大，白色小三角固定，右侧保持大画面。|
|[CZ19](https://z-zack001.github.io/remotion-effects/cz.html#CZ19)|转场|03:53:08–03:56:11|漏光进旧相纸|白光从左下扫过，强光处把黑边旧影切换为孤立的黑白相纸。|
|[CZ20](https://z-zack001.github.io/remotion-effects/cz.html#CZ20)|画中画|04:09:01–04:14:13|照片圈注与旁批|左侧相纸轻斜，红色细框先圈定上缘，右侧说明依次显示。|
|[CZ21](https://z-zack001.github.io/remotion-effects/cz.html#CZ21)|花字|04:26:13–04:30:20|地名沿线追加|背景换景，屏幕中部地名逐项追加，短横线延伸。可改作流程图。|
|[CZ22](https://z-zack001.github.io/remotion-effects/cz.html#CZ22)|花字|04:39:07–04:42:07|黑场宋体短句|全黑停顿，中心白色宋体字距由宽收紧，短句微微发光。|
|[CZ23](https://z-zack001.github.io/remotion-effects/cz.html#CZ23)|画中画|05:12:09–05:15:13|双相片摆入|两张白边竖照自两侧旋转归位，落点一高一低。|
|[CZ24](https://z-zack001.github.io/remotion-effects/cz.html#CZ24)|花字|05:20:05–05:26:12|黑白肖像引语|人像固定在右，左侧宋体分三拍排出，最后落小号署名。|
|[CZ25](https://z-zack001.github.io/remotion-effects/cz.html#CZ25)|动效|07:58:27–08:04:15|从个人到团队|07:59:05 至 08:04:07，人物向上让位，三条线连出单人，单人再换为小组。A 放透明半身像，标题以 &#124; 分隔三次职务。节点按顺序换形。|
|[CZ26](https://z-zack001.github.io/remotion-effects/cz.html#CZ26)|花字|08:21:29–08:30:28|双束光里的身份|08:22:07 至 08:30:20，先黑白像，再亮白色和浅黄光束，末段才出现左右两组黑字。A 换透明人物，标题与补充文字分别写两种身份。|
|[CZ27](https://z-zack001.github.io/remotion-effects/cz.html#CZ27)|动效|11:19:27–11:25:04|透视表格逐列红框|11:20:05 至 11:24:26，先看整张热力表，再从左往右逐列描红。标题拆为三列，补充文字拆为行名。深浅仅演示排版，正式使用请在组件中替换矩阵。|
|[CZ28](https://z-zack001.github.io/remotion-effects/cz.html#CZ28)|画中画|11:24:18–11:28:14|实拍羽化与逐条宋体|11:24:26 至 11:28:06，金条实拍靠右，左侧黑色羽化下依次亮起三句。B 换实拍，标题以 &#124; 分栏，最多四行。|
|[CZ29](https://z-zack001.github.io/remotion-effects/cz.html#CZ29)|转场|12:15:29–12:19:10|斜书封与双语题签|12:16:07 至 12:19:02，书封从大角度斜置逐渐回正，中心双语字保持水平。B 换封面，标题写英文，补充文字写中文。|
|[CZ30](https://z-zack001.github.io/remotion-effects/cz.html#CZ30)|花字|12:39:16–12:42:15|原声双侧阶梯词|12:39:24 至 12:42:07，三段英文在左侧错落出现，右侧新词亮起时旧字降灰。A 放访谈人物，标题用 &#124; 分左侧三段，补充文字分右侧两段。|
|[CZ31](https://z-zack001.github.io/remotion-effects/cz.html#CZ31)|画中画|12:43:22–12:46:22|档案片同源模糊补边|12:44:00 至 12:46:14，窄幅活动资料居中，左右是同一镜头的放大模糊层，右下另加小字注记。B 放原视频，标题填资料说明。|
|[CZ32](https://z-zack001.github.io/remotion-effects/cz.html#CZ32)|动效|13:20:04–13:25:17|光线揭像与金额滚动|13:20:12 至 13:25:09，人物从横线后升起，字标从人物背后向右滑出，金额从零滚到目标值。A 用透明半身像，标题写机构，补充文字填数字。|
|[CZ33](https://z-zack001.github.io/remotion-effects/cz.html#CZ33)|动效|13:37:02–13:44:04|四点折线与结论|13:37:10 至 13:43:26，人物在右，左边四个关键词按折线次序出现。横线与总结大字最后入场。A 放人物，补充文字用 &#124; 分成四词。|
|[CZ34](https://z-zack001.github.io/remotion-effects/cz.html#CZ34)|画中画|14:01:21–14:08:25|折返式地点路径|14:01:29 至 14:08:17，地名先向右、再向下折回左端，约 14:04:26 实拍换景时路线不动。B 放实拍，补充文字以 &#124; 拆成七个地点或步骤。|
|[CZ35](https://z-zack001.github.io/remotion-effects/cz.html#CZ35)|动效|14:22:19–14:26:18|三项连成发光三角|14:22:27 至 14:26:10，左侧两个词条补齐第三角，连线发亮，右侧画面变换。B 放背景，标题以 &#124; 分隔上、左下、右下节点。|
|[CZ36](https://z-zack001.github.io/remotion-effects/cz.html#CZ36)|动效|15:42:29–15:46:13|榜单单行反白|15:43:07 至 15:46:05，约 15:44:25 全表压暗，第一行留下白色窗口并被推近。标题替换主行，补充文字填对照行。演示表格中的数值为虚构。|
|[CZ37](https://z-zack001.github.io/remotion-effects/cz.html#CZ37)|花字|17:15:09–17:21:22|五词绕人像|原片的五组词沿椭圆轮换，靠下的词放大并盖住上衣，背面的词被头部挡住。A 换成透明人物，标题用竖线分出五组。|
|[CZ38](https://z-zack001.github.io/remotion-effects/cz.html#CZ38)|动效|18:32:21–18:37:21|横干垂下四支线|蓝色网络上先出现白色横线，四个类别从左到右交替落在两排。标题用竖线分成四项，B 可换为深色环境。|
|[CZ39](https://z-zack001.github.io/remotion-effects/cz.html#CZ39)|画中画|19:11:07–19:16:02<br>20:45:15–20:50:02|年份图卡换挡|左侧时间轴压暗上下缩略图，白三角指向较大的当前年份。20:46 再次出现时切换年份。示范将两次动作合并，标题和小字分别用竖线分三组，A 人像、B 实景。|
|[CZ40](https://z-zack001.github.io/remotion-effects/cz.html#CZ40)|动效|19:15:16–19:25:07|英文页标黄圈词|原片把黑底英文页面推近，先逐行标黄，再用红圈点出词组。示范用原创说明文，正文以竖线分三行，每行斜线前为圈词。|
|[CZ41](https://z-zack001.github.io/remotion-effects/cz.html#CZ41)|字幕|20:58:21–21:08:21|采访错位分词|受访者右方的粗窄英文分词出现，上中下三行错开，末词补全。中文底字幕单独控制。标题用竖线分词，A 换受访者。|
|[CZ42](https://z-zack001.github.io/remotion-effects/cz.html#CZ42)|转场|22:32:00–22:54:24|金线贯穿与拐点|先见黑底金线，22:36 起横线贯穿多段实拍，22:48 回黑底后出现上扬拐点。示范压缩间隔，替换 A、B 即可衔接两段画面。|
|[CZ43](https://z-zack001.github.io/remotion-effects/cz.html#CZ43)|画中画|23:06:01–23:12:05|黑白照片串联|八张黑白照片由斜向扶正，白线沿照片顺序逐段点亮。示范用 A、B 的多组裁切，连线在卡片下方，适合串联回忆片段。|
|[CZ44](https://z-zack001.github.io/remotion-effects/cz.html#CZ44)|转场|23:17:27–23:23:21|蓝光门缝|原片先亮门下沿，再缓慢开门，让蓝光沿地面向外扩散。用门框、门扇和斜向光束分层重建，主色控制冷暖。|
|[CZ45](https://z-zack001.github.io/remotion-effects/cz.html#CZ45)|花字|23:30:02–23:39:02|橘光片尾署名|暗景人物上有橘蓝色漏光，英文双行署名从小到大，光斑收拢后整体淡黑。标题填署名，补充文字填短说明，A 放人物，B 放背景。|
|[CZ46](https://z-zack001.github.io/remotion-effects/cz.html#CZ46)|花字|05:32:03–05:39:04|星尘双词|中心人物不移动，左右对照词依次发亮，蓝色光尘仅作底层衬托。|
|[CZ47](https://z-zack001.github.io/remotion-effects/cz.html#CZ47)|动效|06:47:10–06:51:26|代码底三段问句|灰色代码纹上三层折线节点依次下行，镜头从近处退开露出逻辑链。|
|[CZ48](https://z-zack001.github.io/remotion-effects/cz.html#CZ48)|动效|07:42:00–07:56:22|循线穿行再看全图|黑底长线引导视线依次经过四个局部节点，再退出至蓝绿底全图，紫色虚线标方向。|
|[CZ49](https://z-zack001.github.io/remotion-effects/cz.html#CZ49)|转场|03:09:05–03:11:01|径向掠影|档案画面在切点附近向消失点聚拢，切换时叠多层缩放拖影。|
|[CZ50](https://z-zack001.github.io/remotion-effects/cz.html#CZ50)|转场|05:06:04–05:08:11|列车横擦|实拍列车横掠形成条状拖影。预设抽象成带暖光的速度擦除，峰值换底。|
|[CZ51](https://z-zack001.github.io/remotion-effects/cz.html#CZ51)|画中画|18:58:26–19:05:17|双片对照与细分隔|左右两个独立素材以窄白线分隔，右侧加短注解，说明与主体同时可见。|
|[CZ52](https://z-zack001.github.io/remotion-effects/cz.html#CZ52)|转场|02:20:26–02:26:01|橘色胶片烧边|强暖色边光先起后落，黑底微粒与亮边形成短暂曝光。可打开透明层做纯转场。|
