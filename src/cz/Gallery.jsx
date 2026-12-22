import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Scene } from './Scene';
import catalog from './catalog.json';

const fps = 60;
const specs = [1920, 1080];
const groups = [...new Set(catalog.map((x) => x.group))];
const defaultId = () =>
  catalog.find((x) => x.id === location.hash.slice(1).toUpperCase())?.id ?? catalog[0].id;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const source = 'https://www.douyin.com/video/7654786846802611494';
const slug = (item) =>
  [item.id, item.name, item.group, item.at, item.title, item.subtitle, item.detail, item.description]
    .join(' ')
    .toLowerCase();
const pad = (n) => String(n).padStart(2, '0');
const clock = (frame) => pad(Math.floor(frame / fps)) + ':' + pad(frame % fps);
const clamp = (x, max) => Math.min(max, Math.max(0, x));
const icons = {
  brand: 'M3 3h18v18H3z M3 8h18M9 3 6 8M15 3l-3 5M21 3l-3 5M10 12l5 2.5-5 2.5z',
  external: 'M6 18 18 6M6 6h12v12',
  left: 'M15 18l-6-6 6-6',
  right: 'M9 6l6 6-6 6',
  play: 'M7 4.5 19 12 7 19.5z',
  pause: 'M7 5h3v14H7zM14 5h3v14h-3z',
  prev: 'M5 5v14M19 5 9 12l10 7z',
  next: 'M19 5v14M5 5l10 7-10 7z',
  cycle: 'M3 11V8a2 2 0 0 1 2-2h15m-3-3 3 3-3 3M21 13v3a2 2 0 0 1-2 2H4m3 3-3-3 3-3',
  reset: 'M3 4v6h6M3 10a9 9 0 1 1 2 8',
  close: 'M5 5l14 14M19 5 5 19',
  add: 'M12 5v14M5 12h14',
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  copy: 'M9 9h11v12H9zM15 6V3H4v12h2',
  search: 'M10 3a7 7 0 1 0 0 14 7 7 0 1 0 0-14zm5 12 6 6',
};
const Icon = ({ name, size = 16 }) => (
  <svg
    aria-hidden="true"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    fill={['play', 'pause'].includes(name) ? 'currentColor' : 'none'}
  >
    <path d={icons[name]} />
  </svg>
);
function IconButton({ title, icon, ...rest }) {
  return (
    <button type="button" aria-label={title} title={title} {...rest}>
      <Icon name={icon} size={17} />
    </button>
  );
}

class PreviewBoundary extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <div className="cz-failure">无法预览，请重置预设或更换素材。</div>
    ) : (
      this.props.children
    );
  }
}

// Keep Scene in composition pixels and scale the outer viewport only.
function Viewport({ item, t, thumb = false, running = false, speed = 1, onClick }) {
  const box = useRef(null),
    child = useRef(null);
  const [visible, setVisible] = useState(!thumb);
  useLayoutEffect(() => {
    const target = box.current;
    const size = () => {
      child.current.style.transform = 'scale(' + target.getBoundingClientRect().width / specs[0] + ')';
    };
    const resize = new ResizeObserver(size);
    size();
    resize.observe(target);
    const view = thumb
      ? new IntersectionObserver(([d]) => setVisible(d.isIntersecting), { rootMargin: '240px' })
      : null;
    view?.observe(target);
    return () => {
      resize.disconnect();
      view?.disconnect();
    };
  }, [thumb]);
  useEffect(() => {
    if (thumb || !visible || !(item.isVideoA || item.isVideoB)) return;
    const videos = child.current.querySelectorAll('video');
    for (const video of videos) {
      video.muted = true;
      if (!Number.isFinite(video.duration) || !video.duration) continue;
      const to = t % video.duration;
      video.playbackRate = speed;
      if (Math.abs(video.currentTime - to) > (running ? 0.1 : 0.009)) video.currentTime = to;
      if (!running && !video.paused) video.pause();
      if (running && video.paused) video.play().catch(() => {});
    }
  }, [visible, t, running, speed, thumb, item.mediaA, item.mediaB]);
  return (
    <div
      ref={box}
      onClick={onClick}
      className={'cz-size' + (item.transparent ? ' cz-alpha' : '') + (thumb ? '' : ' cz-mainstage')}
    >
      <div className="cz-fixed" ref={child}>
        {visible && (
          <PreviewBoundary key={[item.id, item.mediaA, item.mediaB].join('|')}>
            <Scene {...item} t={t} />
          </PreviewBoundary>
        )}
      </div>
    </div>
  );
}

function Player({ item, speed, setSpeed, loop, setLoop }) {
  const total = Math.max(1, Math.round(item.seconds * fps));
  const [playing, play] = useState(() => !reduced());
  const [frame, setFrame] = useState(() => (reduced() ? Math.floor(total * 0.55) : 0));
  const pos = useRef(frame);
  function goto(f) {
    pos.current = clamp(Math.round(f), total - 1);
    setFrame(pos.current);
  }
  function move(f) {
    play(false);
    goto(f);
  }
  function toggle() {
    if (!playing && pos.current === total - 1) goto(0);
    play(!playing);
  }
  useEffect(() => {
    goto(clamp(pos.current, total - 1));
  }, [total]);
  useEffect(() => {
    if (!playing) return;
    let id = 0,
      last = performance.now(),
      time = pos.current;
    const update = (now) => {
      time += (Math.max(0, Math.min(180, now - last)) * fps * speed) / 1000;
      last = now;
      if (time >= total) {
        if (!loop) {
          goto(total - 1);
          play(false);
          return;
        }
        time %= total;
      }
      goto(Math.floor(time));
      id = requestAnimationFrame(update);
    };
    id = requestAnimationFrame(update);
    return () => cancelAnimationFrame(id);
  }, [total, playing, speed, loop]);
  useEffect(() => {
    const handle = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest('button,a,textarea,select,input,summary'))
        return;
      if (e.code === 'Space') {
        e.preventDefault();
        toggle();
      }
      if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') {
        e.preventDefault();
        move(pos.current + (e.code === 'ArrowLeft' ? -1 : 1));
      }
    };
    document.addEventListener('keydown', handle);
    return () => document.removeEventListener('keydown', handle);
  }, [playing, total]);
  const f = clamp(frame, total - 1);
  return (
    <div className="cz-theater">
      <Viewport item={item} t={f / fps} running={playing} speed={speed} onClick={toggle} />
      <div className="cz-track">
        <input
          type="range"
          className="cz-slider"
          min={0}
          max={total - 1}
          step={1}
          value={f}
          aria-label="预览帧"
          aria-valuetext={'第 ' + (f + 1) + ' 帧，共 ' + total + ' 帧'}
          style={{ '--pos': (100 * f) / Math.max(1, total - 1) + '%' }}
          onPointerDown={() => play(false)}
          onChange={(e) => move(Number(e.currentTarget.value))}
        />
        <div className="cz-row cz-controls">
          <div className="cz-row cz-frames">
            <IconButton icon="prev" title="上一帧" disabled={!f} onClick={() => move(f - 1)} />
            <IconButton
              icon={playing ? 'pause' : 'play'}
              title={playing ? '暂停' : '播放'}
              className="cz-primary cz-play"
              onClick={toggle}
            />
            <IconButton icon="next" title="下一帧" disabled={f >= total - 1} onClick={() => move(f + 1)} />
          </div>
          <span className="cz-mono cz-elapsed" title="秒与帧数">
            {clock(f)} <span className="cz-dim">/ {clock(total)}</span>
          </span>
          <button className="cz-repeat" aria-pressed={loop} onClick={() => setLoop(!loop)}>
            <Icon name="cycle" />
            循环
          </button>
          <div className="cz-row cz-speed" aria-label="预览倍速">
            {[0.25, 0.5, 1, 1.5].map((x) => (
              <button key={x} aria-pressed={speed === x} onClick={() => setSpeed(x)}>
                {x}×
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function LocalFile({ slot, file, onFile }) {
  const [error, setError] = useState('');
  const pick = (e) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    const movie = f.type.startsWith('video/') || /\.(mp4|m4v|webm|mov)$/i.test(f.name);
    if (!movie && !f.type.startsWith('image/')) {
      setError('请选择图片或视频');
      return;
    }
    setError('');
    onFile({ url: URL.createObjectURL(f), name: f.name, video: movie });
  };
  return (
    <div>
      <div className="cz-upload">
        <label className="cz-media" title={file?.name || '选择本地素材'}>
          <span className="cz-slot">{slot}</span>
          <span>{file?.name || '选择图片或视频'}</span>
          <Icon name="add" />
          <input
            aria-label={'素材 ' + slot}
            type="file"
            accept="image/*,video/mp4,video/webm,video/quicktime"
            onChange={pick}
          />
        </label>
        {file && (
          <IconButton
            title={'移除素材 ' + slot}
            className="cz-plain"
            icon="close"
            onClick={() => onFile(null)}
          />
        )}
      </div>
      {error && <p className="cz-gold">{error}</p>}
    </div>
  );
}

function saveProps(obj) {
  const a = document.createElement('a');
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(obj, null, 2) + '\n'], { type: 'application/json' }),
  );
  a.href = url;
  a.download = obj.id + '.json';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
async function copyText(cmd) {
  try {
    await navigator.clipboard.writeText(cmd);
    return true;
  } catch {}
  const field = document.createElement('textarea');
  field.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
  document.body.append(field);
  field.value = cmd;
  field.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
  }
}
function Seconds({ value, onChange }) {
  const [draft, setDraft] = useState(String(value));
  return (
    <label className="cz-field">
      时长（秒）
      <input
        type="number"
        min=".1"
        max="120"
        step="any"
        value={draft}
        onChange={(e) => {
          setDraft(e.target.value);
          const s = e.target.valueAsNumber;
          if (s >= 0.1 && s <= 120) onChange(s);
        }}
        onBlur={() => setDraft(String(value))}
      />
    </label>
  );
}
function Inspector({ p, files, update, attach, reset }) {
  const pattern = catalog.find((x) => x.id === p.id);
  const number = Number(p.id.slice(2));
  const hiddenTitle = [3, 6, 7, 8, 12, 13, 16, 19, 42, 43, 44, 49, 50, 52].includes(number);
  const showDetail = [3, 9, 14, 17, 20, 24, 26, 27, 29, 30, 32, 33, 34, 36, 39, 40, 45, 51].includes(
    number,
  );
  const slots = [5, 15, 22, 27, 36, 40, 44, 47, 48].includes(number)
    ? []
    : [3, 17, 24, 25, 26, 32, 33, 37, 46].includes(number)
      ? ['A']
      : [28, 29, 31, 34, 35, 38].includes(number)
        ? ['B']
        : ['A', 'B'];
  const [notice, say] = useState('');
  const [seed, restart] = useState(0);
  const help = useRef(null);
  const command =
    'npx remotion render src/index.jsx ' +
    p.id +
    ' out/' +
    p.id +
    (p.transparent
      ? '.mov --codec=prores --prores-profile=4444 --pixel-format=yuva444p10le --image-format=png'
      : '.mp4') +
    ' --props=./' +
    p.id +
    '.json';
  function download() {
    const obj = { ...p };
    for (const k of ['A', 'B']) if (files[k]) obj['media' + k] = files[k].name;
    saveProps(obj);
    say('已生成 ' + p.id + '.json，请放在工程根目录。');
    help.current.open = true;
  }
  return (
    <aside className="cz-editor">
      <div className="cz-row cz-between">
        <h2>编辑预设</h2>
        <button
          className="cz-plain"
          onClick={() => {
            reset();
            restart((x) => x + 1);
            say('已恢复此预设的默认参数。');
          }}
        >
          <Icon name="reset" size={14} />
          重置
        </button>
      </div>
      <div className="cz-fields" key={seed}>
        {[
          ['title', '主标题'],
          ['subtitle', '副标题 / 字幕'],
          ['detail', '补充文字'],
        ]
          .filter(([key]) =>
            key === 'title' ? !hiddenTitle : key === 'detail' ? showDetail : ![1, 2].includes(number),
          )
          .map(([k, name]) => (
            <label className="cz-field" key={k}>
              <span>
                {name}
                {pattern[k]?.includes('|') && (
                  <span className="cz-gold">　用 | 分隔 {pattern[k].split('|').length} 项</span>
                )}
              </span>
              <textarea
                rows={k === 'subtitle' || pattern[k]?.length > 16 ? 2 : 1}
                placeholder="留空"
                value={p[k] ?? ''}
                onChange={(e) => {
                  update({ [k]: e.target.value });
                  say('');
                }}
              />
            </label>
          ))}
        <div className="cz-two">
          <Seconds
            value={p.seconds}
            onChange={(seconds) => {
              update({ seconds });
              say('');
            }}
          />
          <label className="cz-field">
            强调色
            <div className="cz-color">
              <input
                aria-label="强调色"
                type="color"
                value={p.accent}
                onChange={(e) => {
                  update({ accent: e.target.value });
                  say('');
                }}
              />
              <span className="cz-mono">{p.accent?.toUpperCase()}</span>
            </div>
          </label>
        </div>
        <label className="cz-switch">
          移除底色（照片会保留）
          <input
            type="checkbox"
            role="switch"
            checked={!!p.transparent}
            onChange={(e) => {
              update({ transparent: e.target.checked });
              say('');
            }}
          />
        </label>
      </div>
      <div className="cz-import">
        {slots.map((k) => (
          <LocalFile
            slot={k}
            key={k + seed}
            file={files[k]}
            onFile={(file) => {
              attach(k, file);
              say('');
            }}
          />
        ))}
      </div>
      <div className="cz-export">
        <button className="cz-primary" onClick={download}>
          <Icon name="download" />
          保存参数
        </button>
        <button
          onClick={async () => {
            const ok = await copyText(command);
            say(ok ? '已复制渲染命令。' : '请手动复制下方命令。');
            help.current.open = true;
          }}
        >
          <Icon name="copy" />
          复制命令
        </button>
      </div>
      <p className="cz-hint">
        素材仅在本机预览。JSON 只保存文件名，请把原文件放入工程的 <code>public/</code> 目录。
      </p>
      {files.A && files.A.name === files.B?.name && (
        <p className="cz-gold">两份素材同名，请重命名后重新选择。</p>
      )}
      <p className="cz-gold" role="status">
        {notice}
      </p>
      <details ref={help}>
        <summary>在 Remotion 渲染 {p.transparent ? '透明 MOV' : 'MP4'}</summary>
        <p className="cz-hint">
          将下载的 <code>{p.id}.json</code> 放在仓库根目录，首次使用先执行 <code>npm ci</code>
          。从同一目录运行下方命令。
        </p>
        <pre>{command}</pre>
      </details>
    </aside>
  );
}

function App() {
  const [id, choose] = useState(defaultId);
  const [edits, save] = useState({});
  const [speed, setSpeed] = useState(1),
    [loop, setLoop] = useState(true);
  const [group, setGroup] = useState('全部'),
    [query, search] = useState('');
  const stage = useRef(null);
  const ix = catalog.findIndex((x) => x.id === id),
    item = catalog[ix];
  const { fields = {}, files = {} } = edits[id] || {};
  const p = { ...item, ...fields };
  for (const k of ['A', 'B'])
    if (files[k]) {
      p['media' + k] = files[k].url;
      p['isVideo' + k] = files[k].video;
    }
  const words = query.trim().toLowerCase().split(/\s+/);
  const list = catalog.filter(
    (x) => (group === '全部' || group === x.group) && words.every((word) => slug(x).includes(word)),
  );
  function update(patch) {
    save((state) => ({ ...state, [id]: { fields: { ...fields, ...patch }, files } }));
  }
  function attach(k, file) {
    if (files[k]) URL.revokeObjectURL(files[k].url);
    save((state) => ({ ...state, [id]: { fields, files: { ...files, [k]: file } } }));
  }
  function reset() {
    for (const file of Object.values(files)) if (file) URL.revokeObjectURL(file.url);
    save((state) => ({ ...state, [id]: undefined }));
  }
  function open(value) {
    choose(value);
    location.hash = value;
    stage.current.scrollIntoView({ block: 'start', behavior: reduced() ? 'instant' : 'smooth' });
  }
  useEffect(() => {
    const updateHash = () => choose(defaultId());
    window.addEventListener('hashchange', updateHash);
    return () => window.removeEventListener('hashchange', updateHash);
  }, []);
  useEffect(() => {
    document.title = id + ' ' + item.name + ' · CZ 动效库';
  }, [id]);
  return (
    <div className="cz-shell">
      <header className="cz-row cz-top">
        <div className="cz-row">
          <a className="cz-brand" href="./index.html">
            <Icon name="brand" size={24} />
            Remotion 动效库
          </a>
          <span className="cz-crumb">CZ 赵长鹏</span>
        </div>
        <nav className="cz-row">
          <a
            className="cz-mobile"
            href="#catalog"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('catalog').scrollIntoView();
            }}
          >
            选预设
          </a>
          <a className="cz-csv" href="./src/cz/timeline.csv" download>
            逐秒分析 <Icon name="download" size={14} />
          </a>
          <a href={source} target="_blank" rel="noreferrer">
            抖音原片 <Icon name="external" size={14} />
          </a>
        </nav>
      </header>
      <main className="cz-main" ref={stage}>
        <section className="cz-preview">
          <div className="cz-row cz-heading">
            <span className="cz-badge">{id}</span>
            <h1 className="cz-title">{item.name}</h1>
            <div className="cz-row cz-skip">
              <span className="cz-meta cz-mono">1080p · {fps} fps　</span>
              <IconButton
                title="上一个预设"
                icon="left"
                disabled={!ix}
                onClick={() => open(catalog[ix - 1].id)}
              />
              <IconButton
                title="下一个预设"
                icon="right"
                disabled={ix === catalog.length - 1}
                onClick={() => open(catalog[ix + 1].id)}
              />
            </div>
          </div>
          <Player key={id} item={p} speed={speed} setSpeed={setSpeed} loop={loop} setLoop={setLoop} />
          <div className="cz-note">
            <div className="cz-source">
              <span className="cz-hint">原片时间</span>
              <span className="cz-mono cz-gold">{item.at}</span>
              <a
                className="cz-gold"
                style={{ fontSize: 13 }}
                href={'./previews/cz/' + id + '.mp4'}
                download={id + '.mp4'}
              >
                样片 MP4 ↓
              </a>
            </div>
            <p>{item.description.replaceAll('副文', '补充文字')}</p>
          </div>
        </section>
        <Inspector key={id} p={p} files={files} update={update} attach={attach} reset={reset} />
      </main>
      <section className="cz-catalog" id="catalog">
        <div className="cz-row cz-cataloghead">
          <h2>预设目录</h2>
          <span className="cz-count">
            {list.length}
            {list.length !== catalog.length && ' / ' + catalog.length}
          </span>
          <label className="cz-search">
            <Icon name="search" />
            <input
              type="search"
              aria-label="搜索预设"
              placeholder="名称、编号或时间"
              value={query}
              onChange={(e) => search(e.currentTarget.value)}
            />
          </label>
        </div>
        <div className="cz-groups">
          {['全部', ...groups].map((g) => (
            <button key={g} aria-pressed={group === g} onClick={() => setGroup(g)}>
              {g}
              <small>{g === '全部' ? catalog.length : catalog.filter((r) => r.group === g).length}</small>
            </button>
          ))}
        </div>
        <div className="cz-cards">
          {list.map((r) => (
            <button key={r.id} className="cz-tile" aria-current={id === r.id} onClick={() => open(r.id)}>
              <Viewport item={r} t={r.seconds * 0.53} thumb />
              <span className="cz-tilebody">
                <span className="cz-row cz-dim">
                  <span className="cz-gold">{r.id}</span>
                  <span>{r.at}</span>
                  <span className="cz-grow" />
                  <span>{Number(r.seconds.toFixed(2))}s</span>
                </span>
                <strong>{r.name}</strong>
              </span>
            </button>
          ))}
        </div>
        {!list.length && (
          <div className="cz-empty">
            没有匹配的预设。
            <button
              onClick={() => {
                setGroup('全部');
                search('');
              }}
            >
              清除筛选
            </button>
          </div>
        )}
      </section>
      <footer>
        <span>空格播放，左右键逐帧。样片为默认版本，改字后保存 JSON 再渲染。</span>
        <a href="./src/cz/references.csv" download>
          原片剪辑表 ↓
        </a>
        <a href="./src/cz/timeline.csv" download>
          下载逐秒分析 CSV ↓
        </a>
      </footer>
    </div>
  );
}
createRoot(document.getElementById('root')).render(<App />);
