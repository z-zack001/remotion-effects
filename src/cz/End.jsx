import React from 'react';

const abs = { position: 'absolute' };
const full = { ...abs, inset: 0, width: '100%', height: '100%', overflow: 'hidden' };
const serif = '"Songti SC","Noto Serif SC",serif';
const clamp = (x) => Math.max(0, Math.min(1, x));
const ramp = (p, a, b) => clamp((p - a) / (b - a));
const ease = (t) => t * t * (3 - 2 * t);
const slide = (p, a, b) => ease(ramp(p, a, b));
const noise = (n) => (((Math.sin(721.48 * n + 2.37) * 25403.01) % 1) + 1) % 1;
const radians = Math.PI * 2;
const layer = (x, y) => ({
  ...abs,
  left: x,
  top: y,
  transform: 'translate(-50%,-50%)',
  whiteSpace: 'nowrap',
});
const fit = (s, w, h) =>
  Math.min(
    h,
    w /
      Math.max(
        1,
        Array.from(s).reduce((a, v) => a + (v.charCodeAt(0) > 255 ? 1.08 : 0.68), 0),
      ),
  );

function Dust({ p, color = '#fff', amount = 100 }) {
  return (
    <svg style={full} viewBox="0 0 1920 1080">
      {Array.from({ length: amount }, (_, i) => (
        <circle
          key={i}
          cx={1920 * noise(i)}
          cy={((1120 * noise(i + 631) + 1120 - p * (16 + noise(i + 43) * 61)) % 1120) - 20}
          r={noise(i + 159) * 2.2 + 0.3}
          fill={color}
          opacity={0.26 + 0.2 * Math.sin(9 * p + i * 45)}
        />
      ))}
    </svg>
  );
}

function Orbit({ p, Media, accent, title }) {
  const words = title.split('|').slice(0, 5);
  return (
    <>
      <div
        style={{
          ...full,
          background: 'radial-gradient(ellipse 790px 525px at 50% 43%, ' + accent + '66,transparent)',
        }}
      />
      <Dust p={p} />
      <svg style={full} viewBox="0 0 1920 1080">
        <g
          stroke={accent}
          strokeWidth="107"
          fill="none"
          opacity=".35"
          transform="translate(960 444) rotate(45)"
        >
          <rect x="-245" y="-245" width="490" height="490" />
          <path d="M-156 431h586v-586M156 -431h-586v586" />
        </g>
        <ellipse cx="960" cy="493" rx="480" ry="310" stroke="#fff8" fill="none" strokeWidth="2" />
      </svg>
      <Media slot="A" style={{ zIndex: 1 }} />
      {words.map((word, i) => {
        const a = 1.42 + (i * radians) / words.length + p * radians;
        const depth = Math.sin(a);
        return (
          <div
            key={i}
            style={{
              ...layer(960 + 480 * Math.cos(a), 493 + 310 * depth),
              zIndex: depth > 0 ? 2 : 0,
              color: 'white',
              letterSpacing: 4,
              fontFamily: serif,
              fontSize: fit(word, 489, 82) * (0.91 + 0.13 * depth),
              fontWeight: 700,
              textShadow: '0 2px 10px #0009',
            }}
          >
            {word}
          </div>
        );
      })}
    </>
  );
}

function Branches({ p, title, accent, Media }) {
  const coords = Array.from({ length: 34 }, (_, i) => [noise(i + 10) * 1920, noise(i + 72) * 1080]);
  return (
    <>
      <Media slot="B" style={{ opacity: 0.19 }} />
      <div style={{ ...full, background: 'linear-gradient(15deg,#621b4455,#07183984 37%,#071839a0)' }} />
      <svg
        style={{
          ...full,
          transform: 'scale(' + (1 + p * 0.14) + ')',
          filter: 'drop-shadow(0 0 8px ' + accent + ')',
        }}
        viewBox="0 0 1920 1080"
      >
        {coords.map(([x, y], i) => (
          <g key={i} stroke={accent} fill="none" opacity={0.39 + Math.sin(i + 8 * p) * 0.18}>
            {coords
              .slice(i + 1)
              .map(([u, v], j) =>
                Math.hypot(u - x, v - y) < 385 ? <line key={j} x1={x} x2={u} y1={y} y2={v} /> : null,
              )}
            <rect x={x - 14} y={y - 14} width="28" height="28" rx="4" strokeWidth="2" />
            <circle cx={x} cy={y} fill={accent} r="5" />
          </g>
        ))}
      </svg>
      <div
        style={{
          ...abs,
          left: 0,
          top: 339,
          height: 3,
          width: 1920 * slide(p, 0, 0.17),
          background: 'white',
        }}
      />
      {title
        .split('|')
        .slice(0, 4)
        .map((word, i) => {
          const t = 0.12 + 0.174 * i,
            h = 172 + (i % 2) * 178,
            x = 375 + i * 390;
          return (
            <React.Fragment key={i}>
              <div
                style={{
                  ...abs,
                  top: 340,
                  left: x,
                  width: 3,
                  height: h * slide(p, t, t + 0.13),
                  background: 'white',
                }}
              />
              <div
                style={{
                  ...layer(x, 340 + h + 48),
                  font: '600 ' + fit(word, 355, 65) + 'px ' + serif,
                  color: '#fff',
                  opacity: slide(p, t + 0.095, t + 0.18),
                  textShadow: '0 0 15px #000',
                }}
              >
                {word}
              </div>
            </React.Fragment>
          );
        })}
    </>
  );
}

function Timeline({ p, Media, title, detail, accent }) {
  const labels = detail.split('|'),
    pos = 1 - slide(p, 0.33, 0.68);
  return (
    <>
      <Media slot="B" style={{ transform: 'scale(' + (1 + p * 0.1) + ')' }} />
      <Media slot="A" style={{ transform: 'translateX(255px)' }} />
      <div
        style={{ ...full, background: 'linear-gradient(90deg,#030408 6%,#040408ef 21%,transparent 56%)' }}
      />
      <div
        style={{
          ...abs,
          left: 161,
          top: 459,
          width: 49,
          height: 37,
          background: accent,
          clipPath: 'polygon(0 0,100% 50%,0 100%)',
        }}
      />
      {title
        .split('|')
        .slice(0, 3)
        .map((year, i) => {
          const delta = i - pos,
            k = 1 - clamp(Math.abs(delta)),
            w = 238 + k * 170,
            h = w * 0.56;
          const y = 477 + delta * (286 - 72 * Math.max(0, Math.abs(delta) - 1)) - h / 2;
          return (
            <div
              key={i}
              style={{
                ...abs,
                top: y,
                left: 232,
                width: w,
                opacity: (0.31 + 0.69 * k) * clamp(2 - Math.abs(delta)),
              }}
            >
              <div
                style={{
                  position: 'relative',
                  height: h,
                  overflow: 'hidden',
                  filter: i === 1 ? 'grayscale(1)' : 'none',
                }}
              >
                <Media
                  slot="B"
                  style={{
                    transform: 'scale(' + (1.2 + 0.33 * i) + ')',
                    transformOrigin: i === 0 ? 'left' : 'right',
                  }}
                />
                {i < 2 ? (
                  <Media
                    slot="A"
                    style={{ transform: i === 0 ? 'scale(1.4) translateY(12%)' : 'scaleX(-1)' }}
                  />
                ) : null}
              </div>
              <div
                style={{
                  font: 'bold ' + fit(year, w, 36 + 9 * k) + 'px ' + serif,
                  color: k > 0.65 ? '#fff' : '#ddd',
                }}
              >
                {year}
              </div>
              <div style={{ fontSize: fit(labels[i] || '', w, 26), color: '#ede6dd' }}>{labels[i]}</div>
            </div>
          );
        })}
    </>
  );
}

function Report({ p, title, detail, accent }) {
  const zoom = 0.72 + 0.28 * slide(p, 0, 0.41);
  return (
    <div
      style={{
        ...abs,
        left: 216,
        top: 140,
        width: 1488,
        color: '#e0e9ff',
        transform: 'scale(' + zoom + ')',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <div style={{ font: 'bold ' + fit(title, 1480, 63) + 'px Georgia,serif' }}>{title}</div>
      <div
        style={{
          margin: '32px 0 48px',
          width: 118,
          height: 9,
          borderTop: '3px solid ' + accent,
          borderBottom: '3px solid ' + accent,
        }}
      />
      <span
        style={{
          display: 'inline-block',
          fontSize: 25,
          padding: '12px 24px',
          background: '#9ad0fe',
          color: '#111',
        }}
      >
        CASE NOTES　›
      </span>
      <div style={{ fontWeight: 700, fontSize: 37, marginTop: 49, marginBottom: 16 }}>Overview</div>
      <div style={{ fontSize: 35, marginBottom: 19, color: '#ced5e0' }}>
        The review covers three aspects of the experiment.
      </div>
      {detail
        .split('|')
        .slice(0, 3)
        .map((row, i) => {
          const [key, ...rest] = row.split('/');
          const a = slide(p, 0.12 + i * 0.094, 0.24 + i * 0.094),
            b = slide(p, 0.446 + i * 0.136, 0.59 + i * 0.136);
          return (
            <div key={i} style={{ lineHeight: '68px', height: 68 }}>
              <span
                style={{
                  position: 'relative',
                  display: 'inline-block',
                  whiteSpace: 'nowrap',
                  fontSize: fit(row, 1466, 37),
                  color: '#fff',
                }}
              >
                <span
                  style={{
                    ...abs,
                    left: 0,
                    top: 15,
                    height: 41,
                    width: a * 100 + '%',
                    background: accent,
                    zIndex: -1,
                    opacity: 0.59,
                  }}
                />
                <span style={{ position: 'relative' }}>
                  {key.trim()}
                  <svg
                    style={{
                      ...abs,
                      left: '-7%',
                      top: '-25%',
                      width: '114%',
                      height: '160%',
                      overflow: 'visible',
                    }}
                    viewBox="0 0 210 62"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M172 8C125 0 3 6 4 31S88 62 162 55S210 1 143 5"
                      stroke="#ff392e"
                      strokeWidth="6"
                      fill="none"
                      pathLength="1"
                      strokeDasharray="1"
                      strokeDashoffset={1 - b}
                    />
                  </svg>
                </span>
                {' ' + rest.join(' ').trim()}
              </span>
            </div>
          );
        })}
      <div style={{ marginTop: 30, fontWeight: 'bold', fontSize: 30, color: '#a6c9ea' }}>
        Research notes　 /　 Illustrative example
      </div>
    </div>
  );
}

function Interview({ p, title, accent, Media, transparent }) {
  return (
    <>
      {!transparent && (
        <Media slot="B" style={{ filter: 'blur(11px) brightness(.65)', transform: 'scale(1.05)' }} />
      )}
      {!transparent && <Media slot="A" style={{ transform: 'translateX(-290px)' }} />}
      {title
        .split('|')
        .slice(0, 3)
        .map((word, i) => {
          const t = 0.06 + i * 0.21,
            shown = slide(p, t, t + 0.115);
          return (
            <div
              key={i}
              style={{
                ...layer([1252, 1452, 1330][i], 345 + i * 138 + (1 - shown) * 34),
                fontFamily: 'Impact,Arial Black,PingFang SC,sans-serif',
                fontSize: fit(word, 606, 125),
                color: accent,
                opacity: shown * (1 - slide(p, 0.88, 0.99)),
                textShadow: '0 3px 15px #0006',
                fontWeight: 900,
                clipPath: 'inset(0 ' + 100 * (1 - slide(p, t, t + (i === 2 ? 0.22 : 0.11))) + '% 0 0)',
              }}
            >
              {word}
            </div>
          );
        })}
    </>
  );
}

function GoldLine({ p, Media, accent }) {
  const show = slide(p, 0.12, 0.21) * (1 - slide(p, 0.62, 0.721)),
    start = slide(p, 0, 0.19),
    k = slide(p, 0.74, 1);
  const d = 'M-30 540L1110 540 Q1430 540 1530 257T1680 -100';
  return (
    <>
      <div style={{ ...full, opacity: show }}>
        <Media
          slot="B"
          style={{ filter: 'brightness(.8)', transform: 'scale(' + (1.3 - 0.3 * slide(p, 0.4, 0.8)) + ')' }}
        />
        <div
          style={{
            ...full,
            opacity: 1 - slide(p, 0.41, 0.45),
            background: '#10161e',
            clipPath: 'inset(0 13%)',
          }}
        >
          <Media slot="B" style={{ filter: 'brightness(.45)', transform: 'scaleX(-1)' }} />
          <Media slot="A" style={{ transform: 'translateY(-122px)' }} />
        </div>
      </div>
      <Dust p={p} amount={230} />
      <svg style={full} viewBox="0 0 1920 1080">
        <g style={{ filter: 'drop-shadow(0 0 11px ' + accent + ') drop-shadow(0 0 35px ' + accent + ')' }}>
          <path
            d="M0 540H1920"
            stroke={accent}
            strokeWidth={3 + 11 * show}
            opacity={start * (1 - slide(p, 0.715, 0.782))}
          />
          <path
            d={d}
            stroke={accent}
            fill="none"
            strokeWidth="6"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - slide(p, 0.69, 0.86)}
          />
          <circle
            cx={1110 + 640 * k - 220 * k * k}
            cy={540 - 283 * k * k}
            r={43 * slide(p, 0.723, 0.82)}
            fill={accent}
          />
        </g>
      </svg>
    </>
  );
}

const cards = [
  [317, 237],
  [489, 650],
  [707, 403],
  [1030, 213],
  [949, 793],
  [1217, 547],
  [1572, 707],
  [1581, 323],
];
function Wall({ p, Media, accent }) {
  return (
    <div style={{ ...full, transform: 'scale(' + (0.91 + 0.09 * slide(p, 0.02, 0.96)) + ')' }}>
      <Dust p={p} />
      <svg style={full} viewBox="0 0 1920 1080">
        <polyline
          points={cards.map((c) => c.join(',')).join(' ')}
          stroke={accent}
          strokeWidth="3"
          fill="none"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={1 - slide(p, 0.24, 0.89)}
          style={{ filter: 'drop-shadow(0 0 7px white) drop-shadow(0 0 23px white)' }}
        />
      </svg>
      {cards.map(([x, y], i) => {
        const open = slide(p, i * 0.012, 0.22 + i * 0.012),
          tilt = (1 - open) * (i % 2 === 0 ? -1 : 1);
        return (
          <div
            key={i}
            style={{
              ...layer(x, y),
              width: i % 3 === 0 ? 284 : 248,
              height: 164,
              overflow: 'hidden',
              transform:
                'translate(-50%,-50%) perspective(680px) rotateY(' +
                tilt * 38 +
                'deg) rotateX(' +
                tilt * 19 +
                'deg) rotateZ(' +
                tilt * 10 +
                'deg)',
              opacity: open,
              filter: 'grayscale(1) contrast(1.09) brightness(1.32)',
              background: '#999',
              boxShadow: '0 8px 24px #0007',
            }}
          >
            <Media
              slot="B"
              style={{
                transform: 'scale(' + (1.23 + i * 0.18) + ')',
                transformOrigin: noise(i + 75) * 100 + '% ' + noise(i + 2) * 100 + '%',
                opacity: 0.36 + noise(i + 4) * 0.6,
              }}
            />
            {i % 3 !== 1 && (
              <Media
                slot="A"
                style={{
                  transform:
                    'translateX(' +
                    Math.round(noise(i + 19) * 28 - 14) +
                    '%) scale(' +
                    (1 + i * 0.16) +
                    ')',
                  transformOrigin: '50% 38%',
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function Door({ p, accent }) {
  const k = slide(p, 0.07, 0.98),
    x = 877 + 222 * k,
    y = 762 + 65 * k;
  return (
    <div style={{ ...full, background: '#020813', opacity: slide(p, 0, 0.06) }}>
      <svg style={full} viewBox="0 0 1920 1080">
        <defs>
          <linearGradient id="czFloor" x1="0" x2=".23" y1="0" y2="1">
            <stop stopColor={accent} stopOpacity=".26" />
            <stop offset=".94" stopColor="#020716" stopOpacity=".53" />
          </linearGradient>
          <radialGradient id="czLight" cx="100%" cy="59%" r="91%">
            <stop stopColor={accent} stopOpacity={0.22 + 0.6 * k} />
            <stop offset=".94" stopColor="#030d1d" />
          </radialGradient>
          <linearGradient id="czDoor">
            <stop stopColor={accent} stopOpacity=".34" />
            <stop offset=".09" stopColor="#17304d" />
            <stop offset="1" stopColor="#020711" />
          </linearGradient>
        </defs>
        <rect width="1920" height="1080" fill="url(#czFloor)" />
        <g stroke="#01070f" opacity=".58" strokeWidth="3">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <path key={i} d={'M' + (i * 300 - 120) + ' 750L' + (i * 481 - 870) + ' 1080'} />
          ))}
          <path d="M0 914H1920" />
        </g>
        <rect width="877" height="762" fill="url(#czLight)" />
        <path d="M0 522H807V0M842 0V750H0" fill="none" stroke="#04172a" opacity=".6" strokeWidth="12" />
        <path d="M0 523H807V0M842 0V750H0" fill="none" stroke={accent} opacity=".32" strokeWidth="3" />
        <g style={{ filter: 'drop-shadow(0 0 25px ' + accent + ') drop-shadow(0 0 80px ' + accent + ')' }}>
          <rect x="877" y="0" width={x - 876} height="766" fill="#f8fcff" opacity={k} />
          <path
            d={'M877 758L' + x + ' ' + y + 'L770 1110H' + (510 - k * 630) + 'Z'}
            fill={accent}
            opacity={0.68 * k}
            style={{ filter: 'blur(19px)' }}
          />
          <path d={'M' + x + ' ' + y + 'L1940 750'} stroke="#e5f8ff" strokeWidth={6 + 3 * k} />
        </g>
        <path d={'M' + x + ' 0V' + (y - 4) + 'L1940 743V0Z'} fill="url(#czDoor)" />
        <path
          d={'M' + (x + 75) + ' 0V' + (y - 151) + 'L1940 602'}
          stroke="#050b18"
          strokeWidth="23"
          fill="none"
        />
        <path
          d={'M' + (x + 87) + ' 0V' + (y - 165) + 'L1940 587'}
          stroke={accent}
          opacity=".29"
          strokeWidth="3"
          fill="none"
        />
        <path d={'M' + x + ' 0V' + (y - 5)} stroke={accent} opacity=".72" strokeWidth="5" />
        {Array.from({ length: 65 }, (_, i) => (
          <circle
            key={i}
            cx={893 - 410 * noise(i) * k}
            cy={(noise(i + 64) * 800 - p * 223 + 800) % 800}
            r={noise(i + 127) * 4 + 0.9}
            fill="#e5faff"
            opacity={k * noise(i + 4)}
          />
        ))}
      </svg>
      <div
        style={{
          ...full,
          opacity: k,
          background: 'radial-gradient(ellipse 600px 890px at 48% 51%, ' + accent + '75, transparent 90%)',
        }}
      />
    </div>
  );
}

function SignOff({ title, detail, accent, p, Media }) {
  const q = slide(p, 0.04, 0.65);
  return (
    <div style={{ ...full, opacity: slide(p, 0, 0.15) * (1 - slide(p, 0.87, 1)) }}>
      <Media slot="B" style={{ opacity: 0.35, filter: 'grayscale(.68)' }} />
      <Media slot="A" style={{ opacity: 0.48, filter: 'brightness(.66)' }} />
      <div
        style={{
          ...full,
          background: 'radial-gradient(ellipse 1000px 590px at 50% 47%, transparent, rgba(0,0,0,.78))',
        }}
      />
      <div
        style={{
          ...layer(240 + 660 * q, 760 - 140 * q),
          height: 1050,
          width: 1050,
          transform: 'translate(-50%,-50%) scale(' + (1.73 - q) + ')',
          background: 'radial-gradient(closest-side, #ffa542bf, ' + accent + 'b5 31%, transparent 85%)',
        }}
      />
      <div
        style={{
          ...layer(320 - 610 * q, 888),
          width: 1200,
          height: 920,
          background: 'radial-gradient(closest-side, #4375ae88,transparent)',
        }}
      />
      <div
        style={{
          ...layer(960, 520),
          transform: 'translate(-50%,-50%) scale(' + (0.5 + q * 0.5) + ')',
          textAlign: 'center',
          fontFamily: 'Arial, PingFang SC, sans-serif',
          fontWeight: 700,
          color: '#fff',
          opacity: slide(p, 0.11, 0.48),
          textShadow: '0 2px 6px #4b15063d',
        }}
      >
        <div style={{ letterSpacing: '.118em', fontSize: fit(title, 1240, 83) }}>{title}</div>
        <div style={{ letterSpacing: '.115em', fontSize: fit(detail, 1040, 30), marginTop: 24 }}>
          {detail}
        </div>
      </div>
    </div>
  );
}

const scenes = {
  CZ37: Orbit,
  CZ38: Branches,
  CZ39: Timeline,
  CZ40: Report,
  CZ41: Interview,
  CZ42: GoldLine,
  CZ43: Wall,
  CZ44: Door,
  CZ45: SignOff,
};
export function End({ id, p, accent, title = '', detail = '', Media, transparent }) {
  const Scene = scenes[id];
  return Scene ? (
    <Scene
      transparent={transparent}
      p={clamp(p)}
      accent={accent}
      title={title}
      detail={detail}
      Media={Media}
    />
  ) : null;
}
