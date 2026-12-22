import React from 'react';
import { Art, fill, list, rand } from './Art';
import { Middle } from './Middle';
import { End } from './End';
const abs = { position: 'absolute' },
  song = '"Songti SC","STSong","Noto Serif SC",serif',
  glow = '0 0 15px #fff9,0 0 45px #fff5';
const clamp = (x) => Math.min(1, Math.max(0, x)),
  ease = (x) => 1 - (1 - clamp(x)) ** 3;
const tile = (x, y, w, h, style = {}) => ({
  ...abs,
  left: x,
  top: y,
  width: w,
  height: h,
  overflow: 'hidden',
  ...style,
});
const text = (x, y, size, style = {}) => ({
  ...abs,
  left: x,
  top: y,
  transform: 'translate(-50%,-50%)',
  whiteSpace: 'nowrap',
  fontSize: size,
  fontFamily: song,
  fontWeight: 700,
  lineHeight: 1.15,
  textShadow: glow,
  ...style,
});
const grains = {
  ...fill,
  pointerEvents: 'none',
  opacity: 0.2,
  background:
    'repeating-linear-gradient(65deg,#3333 0 1px,transparent 1px 4px),repeating-linear-gradient(8deg,#aaa4 0 1px,transparent 1px 3px)',
};
const BlackWhite = 'grayscale(1) contrast(1.16)';
function Plate({ p, Media, n }) {
  return (
    <div style={{ ...fill, filter: BlackWhite, background: '#26303a' }}>
      <Media slot="B" style={{ opacity: 0.36, transform: 'scale(' + (1.05 + p * 0.16) + ')' }} />
      <Media
        slot="A"
        style={{ transform: 'scale(' + (1 + n * 0.12) + ')', transformOrigin: 'center 35%' }}
      />
    </div>
  );
}
function Wheel({ p, title }) {
  const words = title.split('|'),
    r = 379;
  const spin = 120 * ease((p - 0.28) * 5) + 120 * ease((p - 0.48) * 5) + 360 * clamp((p - 0.79) * 5);
  return (
    <div
      style={{
        ...fill,
        transform:
          'translateY(-22px) scale(' + (1 - 0.23 * ease((p - 0.8) * 6)) + ') rotate(' + spin + 'deg)',
      }}
    >
      {['#ffbf62', '#ff6e76', '#4799ff']
        .map((color, i) => {
          let v = ease((p - 0.06 - 0.2 * i) * 5),
            ang = v * 119.2,
            a = ((90 - ang / 2) * Math.PI) / 180,
            x = r * Math.cos(a),
            y = r * Math.sin(a);
          return (
            <div key={i} style={{ ...fill, opacity: v, transform: 'rotate(' + i * 0 + 'deg)' }}>
              <svg
                width="1920"
                height="1080"
                style={{ ...fill, filter: 'drop-shadow(0 0 11px ' + color + ')' }}
              >
                <g transform="translate(960 540)">
                  <path
                    d={'M0 0L' + -x + ' ' + y + ' A379 379 0 0 0 ' + x + ' ' + y + 'Z'}
                    fill={color}
                    fillOpacity=".13"
                    stroke={color}
                    strokeWidth="5"
                  />
                  {list(17, (j) => (
                    <ellipse
                      key={j}
                      cx="0"
                      cy="206"
                      rx={v * (110 + 5 * j)}
                      ry={132 + j}
                      fill="none"
                      stroke={color}
                      strokeWidth={j % 5 === 0 ? 2 : 1}
                      opacity={0.2 + 0.45 * rand(j)}
                      transform={'rotate(' + Math.sin(p * 8 + j * 0.27 + i) * 34 + ' 0 206)'}
                    />
                  ))}
                  {list(50, (j) => (
                    <circle
                      key={j}
                      cx={v * 480 * (rand(j) - 0.5)}
                      cy={150 + rand(j + 7) * 165}
                      r={rand(j + 31) * 2.3}
                      fill="#fff"
                      opacity={0.55 + 0.45 * Math.sin(j + p * 49)}
                    />
                  ))}
                </g>
              </svg>
              <div
                style={text(960, 760, 52, {
                  letterSpacing: 3 + 34 * (1 - v),
                  opacity: ease((v - 0.75) * 4),
                })}
              >
                {words[i]}
              </div>
            </div>
          );
        })
        .map((el, i) => (
          <div style={{ ...fill, transform: 'rotate(' + -120 * i + 'deg)' }} key={i}>
            {el}
          </div>
        ))}
      <div
        style={tile(923, 503, 74, 74, {
          borderRadius: '50%',
          background: 'radial-gradient(circle at 33% 30%,white,#d7cbb5 54%,white 70%)',
          boxShadow: '0 0 25px white,0 0 65px #ffb64f',
          transform: 'translateY(' + -377 * (1 - ease(p * 10)) + 'px)',
        })}
      />
    </div>
  );
}
function Motion({ p, Media, id, title, detail, accent, transparent, ...props }) {
  const n = +id.slice(2),
    words = title.split('|'),
    S = (start, len = 0.23) => ease((p - start) / len),
    F = (start, len) => clamp((p - start) / len),
    a = S(0.08, 0.55),
    v = Math.sin(Math.PI * p),
    bg = <Media slot="B" />,
    face = <Media slot="A" />,
    both = (
      <>
        {bg}
        {face}
      </>
    ),
    plate = <Plate {...{ Media, p, n: 1 }} />;
  if (n >= 25 && n <= 45) {
    const Group = n <= 36 ? Middle : End;
    return <Group {...{ p, Media, id, title, detail, accent, transparent, ...props }} />;
  }
  const dust = (
    <svg width="1920" height="1080" style={fill}>
      {list(165, (i) => (
        <circle
          key={i}
          cx={rand(i) * 1920}
          cy={(rand(i + 53) * 1080 + p * 87) % 1080}
          r={rand(i + 5) * 2.7}
          fill="#fbebcb"
          opacity={rand(i + 6)}
        />
      ))}
    </svg>
  );
  const leak = (
    <div
      style={{
        ...fill,
        opacity: v ** 2,
        background:
          'radial-gradient(ellipse 31% 105% at ' +
          (135 - 70 * p) +
          '% 56%,#fffbc0,#ffae26 24%,#dc4915b8 60%,transparent),linear-gradient(120deg,#ffb84a99,#e3380380)',
        mixBlendMode: 'screen',
      }}
    />
  );
  switch (n) {
    case 1:
    case 2:
    case 7:
      return (
        <>
          <div
            style={{
              ...fill,
              transform: 'scale(' + (n === 7 && p > 0.39 ? 1.32 : 1) + ')',
              transformOrigin: '50% 37%',
            }}
          >
            {n === 2 ? (
              <>
                {bg}
                <Media slot="A" style={{ transform: 'translateY(138px) scale(.86)' }} />
              </>
            ) : (
              both
            )}
          </div>
          {n === 2 && <div style={{ ...fill, boxShadow: 'inset 0 204px black,inset 0 -235px black' }} />}
        </>
      );
    case 3:
      return (
        <>
          {list(34, (i) => (
            <div
              key={i}
              style={{
                ...tile(16 + 56 * i, -1170 + ((p * 730 + rand(i) * 1300) % 1400), 38, 1960),
                color: accent,
                fontFamily: 'monospace',
                fontSize: 24,
                wordBreak: 'break-all',
                lineHeight: '38px',
                opacity: rand(i + 3) * S(rand(i) * 0.22, 0.4),
                textShadow: '0 0 9px ' + accent,
                maskImage: 'linear-gradient(transparent,#000 70%,transparent)',
              }}
            >
              {list(50, (j) => detail[(i + j * j) % detail.length] || '0')}
            </div>
          ))}
          <Media slot="A" style={{ filter: BlackWhite }} />
        </>
      );
    case 4:
      return (
        <>
          <Media
            slot="B"
            style={{
              filter: 'hue-rotate(' + Math.floor(p * 6) * 65 + 'deg) blur(6px)',
              transform: 'scale(' + (1.15 + (Math.floor(p * 6) % 3) * 0.28) + ')',
            }}
          />
          <div
            style={tile(597, 165, 726, 726, {
              borderRadius: '50%',
              background: 'repeating-radial-gradient(#ad7636 0 2px,#684319 3px 6px)',
              border: '16px double #fcd489',
              boxShadow: '0 20px 90px #000',
              transform: 'rotate(' + (a - 1) * 43 + 'deg) scale(' + (0.8 + 0.2 * a) + ')',
              display: 'grid',
              placeItems: 'center',
            })}
          >
            {props.mediaA ? (
              face
            ) : (
              <b style={{ font: 'bold 290px Georgia', color: accent, textShadow: '6px 6px #382314' }}>
                {title}
              </b>
            )}
          </div>
          <div
            style={{
              ...fill,
              background:
                'linear-gradient(' +
                (p * 3 + 86) +
                'deg,transparent ' +
                (p * 150 - 40) +
                '%,#ffdfa2cf ' +
                (p * 150 - 20) +
                '%,transparent ' +
                p * 150 +
                '%)',
            }}
          />
        </>
      );
    case 5: {
      const path = [
          [260, 451],
          [712, 730],
          [1070, 542],
          [1470, 190],
          [1680, 286],
        ],
        along = (x) => {
          let i = Math.min(3, Math.floor(x)),
            t = x - i;
          return path[i].map((b, k) => b + t * (path[i + 1][k] - b));
        };
      const tip = along(F(0.01, 0.86) * 4);
      return (
        <div
          style={{ ...fill, transform: 'scale(' + (1 + 1.65 * (1 - a)) + ')', transformOrigin: '16% 48%' }}
        >
          <svg style={fill} viewBox="0 0 1920 1080">
            <path
              d={
                'M260 451 ' +
                list(395, (i) => {
                  let [x, y] = along((4 * i) / 394);
                  return 'L' + x + ' ' + (y + Math.sin(i / 13) * 32 + rand(i) * 62 - 28);
                }).join(' ')
              }
              stroke="#c6aa7a"
              strokeWidth="2"
              fill="none"
            />
            <path
              d={
                'M' +
                path
                  .slice(0, 1 + Math.floor(F(0.01, 0.86) * 4))
                  .concat([tip])
                  .map((x) => x.join(' '))
                  .join('L')
              }
              stroke={accent}
              strokeWidth="10"
              fill="none"
              style={{ filter: 'drop-shadow(0 0 13px ' + accent + ')' }}
            />
            <circle cx={tip[0]} cy={tip[1]} r="20" fill="#fff" stroke={accent} strokeWidth="11" />
            {[
              [260, 451],
              [712, 730],
              [1470, 190],
            ].map(([x, y], i) => (
              <g key={i} opacity={S([0, 0.225, 0.655][i], 0.09)}>
                <circle cx={x} cy={y} r="19" fill={accent} stroke="white" strokeWidth="3" />
                <text x={x} y={y - 44} fontSize="43" fill="#ffe8ba" textAnchor="middle">
                  {words[i]}
                </text>
              </g>
            ))}
          </svg>
          <div style={grains} />
        </div>
      );
    }
    case 6:
    case 13:
      return (
        <>
          <div style={{ ...fill, background: '#e7e6e0' }} />
          {list(n === 6 ? 1 : 2, (i) => (
            <div
              key={i}
              style={{
                ...(n === 6
                  ? tile(-140, 197, 2200, 680, { transform: 'rotate(-10deg)' })
                  : tile(237 + i * 917, -30, 546, 1210)),
                clipPath:
                  'polygon(0 0,' +
                  list(
                    58,
                    (j) => S(0.09 + i * 0.09, 0.39) * 119 - 17 + rand(j) * 15 + '% ' + (j * 100) / 57 + '%',
                  ).join(',') +
                  ',0 100%)',
              }}
            >
              <Plate {...{ p, Media, n: i + 1 }} />
            </div>
          ))}
          <div style={grains} />
        </>
      );
    case 8:
      return (
        <>
          {bg}
          <div style={{ ...fill, background: '#000', opacity: 0.74 * a }} />
          <Media slot="A" style={{ filter: 'drop-shadow(0 0 ' + 15 * a + 'px #fff)' }} />
          <div
            style={tile(-730 + 2900 * F(0.01, 0.33), -120, 662, 1320, {
              background: '#fffe',
              transform: 'skew(-7deg)',
            })}
          />
        </>
      );
    case 9:
      return (
        <>
          {words.slice(0, 3).map((w, i) => {
            let q = S(0.23 * i, 0.2);
            return (
              <div
                key={i}
                style={tile(524 - 61 * i, 176 + i * 198 + 960 * (1 - q), 872 + 122 * i, 555, {
                  background: '#f5f3ec',
                  color: '#141619',
                  padding: '28px 48px',
                  boxShadow: '0 0 25px #0005',
                  transform: 'perspective(1550px) rotateX(13deg)',
                  borderBottom: '6px solid black',
                })}
              >
                <b style={{ font: 'bold 25px Georgia' }}>
                  {detail}　/　0{i + 1}
                </b>
                <div style={{ fontSize: 62, fontWeight: 900, marginTop: 10 }}>
                  <span
                    style={{
                      background:
                        'linear-gradient(transparent 50%,' +
                        accent +
                        ' 50% 92%,transparent 92%) no-repeat 0 0/' +
                        100 * S(0.12 + i * 0.23, 0.15) +
                        '% 100%',
                    }}
                  >
                    {w}
                  </span>
                </div>
                <div style={tile(48, 156, 766 + i * 122, 360)}>{i === 2 ? bg : plate}</div>
              </div>
            );
          })}
        </>
      );
    case 10:
      return (
        <>
          {both}
          {words.map((w, i) => (
            <div
              key={i}
              style={text(278 + (1364 * (i + 0.5)) / words.length, 711, 88, {
                fontFamily: 'Impact,Arial Black,sans-serif',
                transform: 'translate(-50%,-50%) scaleX(.75)',
                opacity: clamp((p - 0.08 - i * 0.19) * 25),
                textShadow: '4px 5px #101010',
              })}
            >
              {w}
            </div>
          ))}
        </>
      );
    case 11:
      return (
        <>
          {list(3, (i) => (
            <div key={i} style={tile(i * 640, 0, 638, 1080, { opacity: S(0.08 * i) })}>
              <Media
                slot={i === 1 ? 'B' : 'A'}
                style={{
                  transform: 'scale(' + (1 + i * 0.12 + p * 0.1) + ')',
                  filter: i === 2 ? BlackWhite : 'none',
                }}
              />
              <span style={text(320, 796, 38)}>{words[i]}</span>
            </div>
          ))}
        </>
      );
    case 12:
    case 19:
      return (
        <>
          {n === 19 && p < 0.37 && plate}
          <div
            style={tile(665, 165, 590, 732, {
              border: '18px solid #fff',
              transform: 'scale(' + (1 + 2.8 * (1 - a)) + ') rotate(' + (24 - 27 * a) + 'deg)',
              opacity: n === 19 ? S(0.25, 0.16) : 1,
            })}
          >
            {plate}
          </div>
          {n === 19 && (
            <div
              style={{
                ...fill,
                opacity: Math.exp(-((p - 0.36) ** 2) * 85),
                background: 'linear-gradient(45deg,white,#fff9)',
              }}
            />
          )}
          {dust}
        </>
      );
    case 14: {
      let q = S(0.07, 0.8);
      return (
        <>
          {bg}
          <div
            style={tile(737, 194, 446, 647, {
              background:
                q < 0.5 ? 'repeating-linear-gradient(45deg,#812219 0 7px,#eedccc 7px 10px)' : '#f8f5e9',
              border: '12px solid #fff',
              boxShadow: '1px 8px 45px #111a',
              borderRadius: 25,
              transform:
                'perspective(1800px) translateX(' +
                (450 - 350 * q) +
                'px) rotate(' +
                (-15 + 34 * q) +
                'deg) rotateY(' +
                (180 - 180 * q) +
                'deg) scale(' +
                (0.63 + q * 0.55) +
                ')',
              color: '#be4026',
            })}
          >
            {q > 0.5 && (
              <>
                <b style={text(56, 73, 76)}>{title}</b>
                <b style={text(218, 308, 228)}>{detail}</b>
                <b style={text(370, 544, 76)}>{title}</b>
              </>
            )}
          </div>
        </>
      );
    }
    case 15:
      return <Wheel {...{ p, title }} />;
    case 16:
      return (
        <>
          <div style={{ ...fill, background: 'radial-gradient(#fff,#b1afa9)' }} />
          {list(3, (i) => {
            let q = S(i * 0.3, 0.25);
            return (
              <div
                key={i}
                style={tile(414 + (i - 1) * 207, 190 + i * 20, 995, 624, {
                  opacity: q * (1 - S(0.24 + i * 0.3, 0.2) * 0.77),
                  transform: 'rotate(' + (i - 1) * 5 + 'deg) scale(' + (2.44 - 1.44 * q) + ')',
                  border: '18px solid white',
                  boxShadow: '0 16px 40px #0003',
                })}
              >
                {i === 1 ? bg : <Plate {...{ p, Media, n: i }} />}
              </div>
            );
          })}
          <div style={grains} />
        </>
      );
    case 17:
    case 24:
    case 46:
      return (
        <>
          {n === 46 && (
            <div
              style={{ ...fill, background: 'radial-gradient(ellipse at 52% 39%,#38627b,transparent 66%)' }}
            />
          )}
          {dust}
          <Media
            slot="A"
            style={{ filter: BlackWhite, transform: 'translateX(' + (n === 46 ? 0 : 448) + 'px)' }}
          />
          {words.map((w, i) => (
            <div
              key={i}
              style={text(
                n === 46 ? 386 + 1150 * i : 615,
                n === 46 ? 521 : n === 17 ? 405 + 144 * i : 374 + 101 * i,
                n === 17 ? 121 : n === 46 ? 79 : 56,
                {
                  opacity: S(0.08 + i * 0.18),
                  fontFamily: n === 17 ? 'STKaiti,KaiTi,serif' : song,
                  letterSpacing: n === 17 ? 13 : 3,
                  color: n === 17 ? accent : 'white',
                  textShadow: n === 17 ? '0 0 30px #fdad5099' : glow,
                  ...(n === 24 ? { left: 235, transform: 'translateY(-50%)' } : {}),
                },
              )}
            >
              {w}
            </div>
          ))}
          {n !== 46 && (
            <div
              style={text(n === 17 ? 615 : 852, n === 17 ? 699 : 712, 32, {
                opacity: S(0.52),
                fontFamily: 'Georgia,serif',
                color: accent,
                letterSpacing: 2,
              })}
            >
              {detail}
            </div>
          )}
          {n === 17 && (
            <div
              style={{
                ...fill,
                opacity: 1 - S(0.22, 0.5),
                background: 'linear-gradient(100deg,#bc420273,#b54820cb,#ffc343)',
              }}
            />
          )}
        </>
      );
    case 18:
      return (
        <>
          {bg}
          <div
            style={{ ...fill, background: 'linear-gradient(90deg,#000 6%,#000e 16%,transparent 51%)' }}
          />
          <div style={text(170, 540, 32)}>▸</div>
          {list(3, (i) => {
            let d = i - a;
            return (
              <div
                key={i}
                style={tile(210, 433 + d * 267, 363, 207, {
                  opacity: 1 - 0.34 * Math.abs(d),
                  transform: 'scale(' + (1 - 0.24 * Math.abs(d)) + ')',
                  transformOrigin: 'left center',
                  border: '1px solid #eee9',
                  background: '#151515',
                })}
              >
                {i === 1 ? plate : bg}
                <span style={text(182, 156, 34, { textShadow: '1px 2px 5px black' })}>{words[i]}</span>
              </div>
            );
          })}
        </>
      );
    case 20:
      return (
        <>
          <div style={tile(190, 228, 820, 595, { transform: 'rotate(-3deg)', border: '17px solid #eee' })}>
            {plate}
            <div
              style={tile(222, 121, 342 * S(0.16), 182, {
                border: '5px solid ' + accent,
                opacity: S(0.12),
              })}
            />
          </div>
          <div style={text(1120, 406, 60, { transform: 'none', opacity: S(0.29) })}>{title}</div>
          {detail.split('|').map((s, i) => (
            <div
              key={i}
              style={text(1120, 540 + i * 66, 36, {
                transform: 'none',
                opacity: S(0.4 + i * 0.1),
                textShadow: 'none',
              })}
            >
              {s}
            </div>
          ))}
        </>
      );
    case 21:
      return (
        <>
          <Media
            slot={Math.floor(p * 4) % 2 ? 'A' : 'B'}
            portrait={false}
            style={{
              filter: 'grayscale(.8) brightness(.6)',
              transform: 'scale(' + (1.13 + p * 0.44) + ')',
            }}
          />
          <div style={{ ...fill, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {words.map((s, i) => (
              <span
                key={i}
                style={{
                  fontFamily: song,
                  fontWeight: 700,
                  fontSize: 64,
                  textShadow: '0 2px 9px #111',
                  opacity: S(i * 0.2),
                }}
              >
                {i > 0 ? ' ── ' : ''}
                {s}
              </span>
            ))}
          </div>
        </>
      );
    case 22:
      return (
        <>
          {dust}
          <div
            style={text(960, 528, 88, {
              opacity: S(0),
              letterSpacing: 16 + 43 * (1 - a),
              textShadow: '0 0 33px #fff9',
            })}
          >
            {title}
          </div>
        </>
      );
    case 23:
      return (
        <>
          {list(2, (i) => (
            <div
              key={i}
              style={tile(312 + 748 * i, 158 + 107 * i, 511, 612, {
                border: '12px solid white',
                transform:
                  'translateY(' +
                  (1 - a) * (i ? 680 : -680) +
                  'px) rotate(' +
                  (1 - i * 2) * (25 - 29 * a) +
                  'deg)',
                filter: BlackWhite,
              })}
            >
              {i ? bg : plate}
            </div>
          ))}
        </>
      );
    case 47:
    case 48: {
      let L =
        n === 47
          ? [
              [960, 222],
              [960, 526],
              [960, 819],
            ]
          : [
              [960, 188],
              [960, 488],
              [492, 800],
              [1428, 800],
            ];
      const u = p * (L.length + 1),
        k = Math.min(L.length - 1, Math.floor(u)),
        pt = L[k].map(
          (x, i) => x + (L[Math.min(L.length - 1, k + 1)][i] - x) * S((k + 0.55) / (L.length + 1), 0.09),
        ),
        q = n === 47 ? 1 : S(0.65, 0.22),
        z = 1 + (1 - q) * 1.04;
      return (
        <>
          <div
            style={{
              ...fill,
              background: 'repeating-linear-gradient(102deg,#73787a25 0 1px,transparent 1px 6px)',
              opacity: q,
            }}
          />
          {list(22, (i) => (
            <div
              key={i}
              style={text(960, 10 + i * 54, 28, {
                opacity: 0.13 * q,
                color: n === 48 ? '#38e6b2' : '#ddd',
                fontFamily: 'monospace',
                textShadow: 'none',
                transform: 'translateX(-' + (42 + Math.sin(3 * p + i) * 6) + '%)',
              })}
            >
              {(detail + ' (' + i + ')   ' + (i * 5357).toString(2) + '     ').repeat(5)}
            </div>
          ))}
          <div
            style={{
              ...fill,
              transformOrigin: '0 0',
              transform:
                'translate(' +
                (960 - (960 * q + pt[0] * (1 - q)) * z) +
                'px,' +
                (540 - (540 * q + pt[1] * (1 - q)) * z) +
                'px) scale(' +
                z +
                ')',
            }}
          >
            <svg style={fill}>
              {L.map(([x, y], i) => {
                if (!i) return null;
                let [X, Y] = L[i === 3 ? 1 : i - 1];
                return (
                  <g key={i}>
                    <path
                      d={'M' + X + ' ' + (Y + 62) + ' V' + (y - 137) + 'H' + x + 'V' + (y - 60)}
                      fill="none"
                      stroke="#fff"
                      strokeWidth="4"
                      pathLength="1"
                      strokeDasharray={F((i - 0.55) / (L.length + 1), 0.12) + ' 1'}
                    />
                    <path
                      d={'M' + X + ' ' + (Y + 62) + ' V' + (y - 137) + 'H' + x + 'V' + (y - 60)}
                      fill="none"
                      stroke={accent}
                      opacity={q}
                      strokeWidth="7"
                      strokeDasharray="17 14"
                      strokeDashoffset={-590 * p}
                    />
                  </g>
                );
              })}
            </svg>
            {L.map(([x, y], i) => (
              <div
                key={i}
                style={text(x, y, 72, { opacity: S(i / (L.length + 1), 0.13), letterSpacing: 8 })}
              >
                {words[i]}
              </div>
            ))}
          </div>
        </>
      );
    }
    case 49:
    case 50:
      return (
        <>
          {list(8, (i) => (
            <div
              key={i}
              style={{
                ...fill,
                opacity: 1 / (i + 1),
                transform:
                  n === 49
                    ? 'scale(' + (1 + v ** 7 * i * 0.07) + ')'
                    : 'translateX(' + v ** 5 * i * 53 + 'px)',
              }}
            >
              {p < 0.5 ? bg : plate}
            </div>
          ))}
          {n === 50 && leak}
        </>
      );
    case 51:
      return (
        <>
          <div style={tile(0, 0, 958, 1080)}>{bg}</div>
          <div style={tile(961, 0, 959, 1080)}>{face}</div>
          <div style={tile(958, 0, 3, 1080, { background: '#fff' })} />
          <div style={text(490, 540, 60)}>{title}</div>
          {detail.split('|').map((s, i) => (
            <div key={i} style={text(1420, 714 + i * 65, 40, { opacity: S(0.16 + i * 0.2) })}>
              {s}
            </div>
          ))}
        </>
      );
    case 52:
      return (
        <>
          {!transparent && (p < 0.5 ? plate : bg)}
          {leak}
          {dust}
        </>
      );
    default:
      return null;
  }
}
function BrowserVideo({ t, ...rest }) {
  const ref = React.useRef(null);
  const sync = () => {
    const v = ref.current;
    if (
      v &&
      v.readyState > 0 &&
      v.paused &&
      v.duration > 0 &&
      Math.abs(v.currentTime - (t % v.duration)) > 0.025
    )
      v.currentTime = t % v.duration;
  };
  React.useLayoutEffect(sync, [t]);
  return <video muted playsInline ref={ref} {...rest} onLoadedMetadata={sync} />;
}
function makeMedia({ mediaA, mediaB, isVideoA, isVideoB, Asset }) {
  return function Media({ slot = 'A', style, portrait = slot === 'A' }) {
    const src = slot === 'A' ? mediaA : mediaB,
      video = (slot === 'A' ? isVideoA : isVideoB) || /\.(mov|mp4|webm|m4v)(\?|$)/i.test(src || '');
    const css = { ...fill, objectFit: 'cover', ...style };
    if (!src) return <Art person={portrait} style={css} />;
    return Asset ? (
      <Asset {...{ src, video, style: css }} />
    ) : video ? (
      <SyncedVideo src={src} style={css} />
    ) : (
      <img src={src} style={css} />
    );
  };
}
const Clock = React.createContext(0);
function SyncedVideo(props) {
  return <BrowserVideo {...props} t={React.useContext(Clock)} />;
}
export function Scene(props) {
  const {
    id,
    title,
    t,
    seconds,
    mediaA,
    mediaB,
    isVideoA,
    isVideoB,
    Asset,
    transparent,
    subtitle,
    accent,
  } = props;
  const Media = React.useMemo(() => makeMedia(props), [mediaA, mediaB, isVideoA, isVideoB, Asset]);
  const p = clamp(t / seconds),
    cap = subtitle || (['CZ01', 'CZ02'].includes(id) ? title : '');
  return (
    <Clock.Provider value={t}>
      <div
        style={{
          ...fill,
          overflow: 'hidden',
          background: transparent ? 'transparent' : '#07090c',
          color: 'white',
          fontFamily: '"PingFang SC","Noto Sans SC",sans-serif',
          isolation: 'isolate',
        }}
      >
        {!(transparent && ['CZ01', 'CZ02', 'CZ10'].includes(id)) && <Motion {...props} {...{ Media, p }} />}
        {transparent && id === 'CZ10' && <Motion {...props} Media={() => null} p={p} />}
        {cap && (
          <div
            style={text(960, id === 'CZ02' ? 872 : 852, Math.min(54, 1490 / Math.max(1, [...cap].length)), {
              transform: 'translate(-50%,-50%) skewX(-10deg)',
              fontFamily: '"PingFang SC","Noto Sans SC",sans-serif',
              fontWeight: 900,
              WebkitTextStroke: '1.5px currentColor',
              textShadow: '3px 4px #050505,0 0 5px #000',
              letterSpacing: 1,
              zIndex: 99,
              color: id === 'CZ01' || id === 'CZ02' ? accent : 'white',
            })}
          >
            {cap}
          </div>
        )}
      </div>
    </Clock.Provider>
  );
}
