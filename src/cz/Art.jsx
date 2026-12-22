import React from 'react';
export const fill = { position: 'absolute', inset: 0, width: '100%', height: '100%' };
export const list = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export const rand = (i) => {
  let a = Math.sin(i * 113.22 + 6.15) * 953.21;
  return a - Math.floor(a);
};
export function Art({ person, style }) {
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const u = (k) => 'url(#' + id + k + ')';
  return (
    <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" style={{ ...fill, ...style }}>
      <defs>
        <linearGradient id={id + 'a'} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#f8e1bc" />
          <stop offset=".54" stopColor="#bc8561" />
          <stop offset="1" stopColor="#442e28" />
        </linearGradient>
        <linearGradient id={id + 'b'} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#0c1729" />
          <stop offset=".57" stopColor="#465564" />
          <stop offset=".78" stopColor="#e8915c" />
          <stop offset="1" stopColor="#221a19" />
        </linearGradient>
        <pattern
          id={id + 'h'}
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-35)"
        >
          <path d="M0 0H7" stroke="#fcf8e8" strokeOpacity=".38" strokeWidth="2" />
        </pattern>
        <pattern id={id + 'w'} width="104" height="85" patternUnits="userSpaceOnUse">
          {list(5, (i) =>
            list(5, (j) => (
              <rect
                key={i * 5 + j}
                x={i * 20}
                y={17 * j}
                width="12"
                height="7"
                fill={rand(i + j * 5) > 0.72 ? '#fbd49d' : '#648da0'}
                opacity={rand(i * 3 + j) * 0.72}
              />
            )),
          )}
        </pattern>
      </defs>
      {person ? (
        <g>
          <path
            fill="#080f18"
            stroke="#68707a"
            strokeWidth="5"
            d="M470 1100Q505 828 573 786L810 658 832 592 1070 590 1104 656 1367 792Q1442 851 1475 1100Z"
          />
          <path
            fill="#263143"
            d="M496 1080L586 799 818 679 709 788 792 830 741 893 890 1080ZM1070 1080L1178 816 1136 766 1202 745 1344 806 1380 1080Z"
          />
          <path
            fill={u('h')}
            d="M470 1100Q505 828 573 786L810 658 736 793 690 863 617 1100Z M1150 1080L1282 795 1367 792Q1442 851 1475 1100Z"
          />
          <path fill="#794f40" d="M827 475H1070L1086 684 959 826 805 672Z" />
          <path fill="#ede4d3" d="M806 634L963 789 1080 641 1112 702 965 1020 798 707Z" />
          <path fill="#35465b" d="M961 768L1006 810 978 861 1000 958 963 1030 922 944 946 860 913 815Z" />
          <path
            fill={u('a')}
            d="M793 323Q798 161 976 188Q1162 215 1118 419L1106 502 1072 580 997 650 929 655 859 606 823 517Q765 496 765 416L792 420Z"
          />
          <path
            fill="#4c332e"
            opacity=".73"
            d="M1025 302L1118 316 1094 493 1065 584 994 644 954 650 1004 586 987 535 1020 508 1009 474 1068 438 1035 410Z"
          />
          <path
            fill="#111926"
            d="M789 438Q744 370 770 256L747 219 798 212Q888 82 1054 138L1030 109Q1173 156 1157 292L1130 393 1104 342 1080 247Q1000 326 831 310L810 455Z"
          />
          <path
            fill={u('h')}
            d="M755 247Q834 88 1070 128L942 226 798 285 800 398Z M1050 255L1098 304 1096 505 998 646 1036 447Z"
          />
          <path
            fill="#241a1a"
            d="M839 387L886 369 943 392 882 387ZM1004 387L1058 368 1090 380 1046 383Z M857 426L897 409 925 427 892 422ZM1015 420L1044 406 1071 420 1040 417Z M972 416L976 511 946 501 986 520 1005 506Z M913 558Q978 571 1030 546L985 566 944 566Z"
          />
          <g fill="#192536" fillOpacity=".19" stroke="#1a1f28" strokeWidth="12">
            <rect x="827" y="387" rx="33" width="125" height="89" />
            <rect x="991" y="383" rx="32" width="116" height="87" />
            <path d="M951 407Q971 396 992 407M784 393L827 403" />
          </g>
          <path d="M837 404L896 391M1001 400L1051 387" stroke="#fff1d9" strokeWidth="4" />
        </g>
      ) : (
        <g>
          <rect width="1920" height="1080" fill={u('b')} />
          <circle cx="1220" cy="545" r="133" fill="#fff5db" />
          {list(105, (i) => (
            <circle
              key={i}
              cx={rand(i) * 1920}
              cy={rand(i + 28) * 582}
              r={rand(i + 11) * 1.9}
              fill="#fff"
              opacity=".54"
            />
          ))}
          {list(2, (j) => (
            <g key={j} opacity={j ? 1 : 0.58}>
              {list(19, (i) => {
                let h = 245 + rand(i + j * 17) * 366 + j * 193,
                  x = i * 110 - 85 * j;
                return (
                  <g key={i} transform={'translate(' + x + ' ' + (1080 - h) + ')'}>
                    <path d="M0 0L93 -11 127 10V1000H0Z" fill={j ? '#101b29' : '#354758'} />
                    <path d="M0 0L93 -11V1000H0Z" fill={u('w')} />
                    <path d="M93 -11L127 10V1000H93Z" fill="#050910" />
                    <path d="M64 -8v-45" stroke="#243446" strokeWidth="4" />
                  </g>
                );
              })}
            </g>
          ))}
          <path d="M-20 1040L1960 881" stroke="#0b0e18" strokeWidth="125" />
          <path d="M-20 1020L1960 861" stroke="#f4ab76" strokeWidth="7" />
        </g>
      )}
    </svg>
  );
}
