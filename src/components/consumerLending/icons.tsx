import type { ReactNode } from "react";
import type { NodeType, StatusKind } from "./data";

const WIN = { tl: "#E0552E", tr: "#7DB343", bl: "#2E97D4", br: "#F0A93B" };

export function WindowsLogo({ size = 44, faded = false }: { size?: number; faded?: boolean }) {
  const n = size / 2;
  const a = 0.05 * size;
  const l = n - a;
  const r = 0.12 * size;
  return (
    <g opacity={faded ? 0.4 : 1}>
      <rect x={-n} y={-n} width={l} height={l} rx={r} fill={WIN.tl} />
      <rect x={a} y={-n} width={l} height={l} rx={r} fill={WIN.tr} />
      <rect x={-n} y={a} width={l} height={l} rx={r} fill={WIN.bl} />
      <rect x={a} y={a} width={l} height={l} rx={r} fill={WIN.br} />
    </g>
  );
}

export function NodeGlyph({ type }: { type: NodeType }) {
  if (type === "svc") {
    return (
      <g>
        <circle cx={0} cy={0} r={30} fill="#fff" stroke="#2E97D4" strokeWidth={6} />
        <circle cx={0} cy={0} r={21} fill="#4FA845" />
        <path d="M-9 1 l6 -6 4 3 4 -3 6 6 -5 6 -5 -4 -5 4 z" fill="#fff" opacity={0.95} />
      </g>
    );
  }
  if (type === "stack") {
    return (
      <g>
        <rect x={-26} y={-22} width={52} height={44} rx={7} fill="#2F4D7A" />
        <rect x={-26} y={-22} width={52} height={14} rx={7} fill="#3C5E92" />
        <circle cx={0} cy={6} r={11} fill="#22395C" stroke="#5B7CB0" strokeWidth={2} />
        <circle cx={0} cy={6} r={3} fill="#9DB6DC" />
      </g>
    );
  }
  if (type === "mssql") {
    return (
      <g>
        <g transform="translate(-9,-4)">
          <path d="M-11 -8 a11 4 0 0 1 22 0 v16 a11 4 0 0 1 -22 0 z" fill="#C0392B" />
          <ellipse cx={0} cy={-8} rx={11} ry={4} fill="#E74C3C" />
          <path d="M-11 -2 a11 4 0 0 0 22 0" fill="none" stroke="#fff" strokeWidth={1} opacity={0.55} />
          <path d="M-11 4 a11 4 0 0 0 22 0" fill="none" stroke="#fff" strokeWidth={1} opacity={0.55} />
        </g>
        <g transform="translate(9,7)">
          <rect x={-11} y={-9} width={22} height={18} rx={2.5} fill="#6E6E73" />
          <rect x={-8} y={-6} width={16} height={3} rx={1.2} fill="#cfcfd4" />
          <rect x={-8} y={-1} width={16} height={3} rx={1.2} fill="#cfcfd4" />
          <rect x={-8} y={4} width={9} height={3} rx={1.2} fill="#cfcfd4" />
        </g>
      </g>
    );
  }
  if (type === "ec2") {
    return (
      <g>
        <rect x={-21} y={-21} width={42} height={42} rx={6} fill="#E8770F" />
        <path d="M-9 -9 h18 v18 h-18 z" fill="none" stroke="#fff" strokeWidth={2} />
        <path
          d="M-9 -3 h-4 M-9 3 h-4 M9 -3 h4 M9 3 h4 M-3 -9 v-4 M3 -9 v-4 M-3 9 v4 M3 9 v4"
          stroke="#fff"
          strokeWidth={2}
          strokeLinecap="round"
        />
        <text x={0} y={19} textAnchor="middle" fontSize={6.6} fontWeight={700} fill="#fff" opacity={0.95} fontFamily="inherit">
          Amazon EC2
        </text>
      </g>
    );
  }
  if (type === "cloud") {
    return (
      <g>
        <circle cx={0} cy={0} r={20} fill="#E8770F" />
        <path d="M-10 4 a6 6 0 0 1 1 -11 a7 7 0 0 1 13 -1 a5 5 0 0 1 1 13 z" fill="#fff" transform="translate(-1 1)" />
      </g>
    );
  }
  if (type === "sg") {
    return (
      <g>
        <rect x={-20} y={-20} width={40} height={40} rx={7} fill="#fff" stroke="#D64B2E" strokeWidth={2.5} />
        <path d="M0 -11 l9 4 v6 c0 6 -5 9 -9 11 c-4 -2 -9 -5 -9 -11 v-6 z" fill="#E23B2E" />
      </g>
    );
  }
  if (type === "host") {
    return (
      <g>
        <circle cx={0} cy={0} r={20} fill="#1d1d1f" />
        <ellipse cx={0} cy={2} rx={9} ry={12} fill="#fff" />
        <ellipse cx={0} cy={5} rx={6} ry={8} fill="#e9e9ec" />
        <circle cx={-3} cy={-3} r={1.8} fill="#1d1d1f" />
        <circle cx={3} cy={-3} r={1.8} fill="#1d1d1f" />
        <path d="M-2 0 l2 3 l2 -3 z" fill="#F0A93B" />
        <path d="M-7 14 q-3 2 0 4 M7 14 q3 2 0 4" stroke="#F0A93B" strokeWidth={2.4} fill="none" strokeLinecap="round" />
      </g>
    );
  }
  if (type === "hub") {
    return (
      <g>
        <circle cx={0} cy={0} r={21} fill="#E8770F" />
        <path d="M0 -2 L-9 8 M0 -2 L9 8" stroke="#fff" strokeWidth={1.8} fill="none" />
        <rect x={-3} y={-11} width={6} height={6} rx={1.2} fill="#fff" />
        <rect x={-12} y={6} width={6} height={6} rx={1.2} fill="#fff" />
        <rect x={6} y={6} width={6} height={6} rx={1.2} fill="#fff" />
      </g>
    );
  }
  if (type === "more") return <WindowsLogo size={40} faded />;
  return <WindowsLogo size={44} />;
}

export function StatusGlyph({ kind }: { kind: StatusKind }) {
  if (kind === "alert") {
    return (
      <g transform="translate(-10 -10) scale(.5)">
        <path d="M23.3726 26.9585L24.6772 1.875H15.3228L16.6274 26.9585H23.3726Z" fill="black" />
        <path d="M16.6274 31.3799H23.3724V38.1249H16.6274V31.3799Z" fill="black" />
      </g>
    );
  }
  if (kind === "pending" || kind === "completed") {
    return (
      <g transform="translate(-10 -8.08) scale(.5333)">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M37.2641 6.53318L30.4574 11.9499C30.2651 12.103 30.018 12.1307 29.7966 12.0239C29.5751 11.9171 29.4429 11.7066 29.4429 11.4608V8.64607H25.6584C22.9905 8.64607 20.7001 9.96841 19.3662 12.2789L14.3668 20.938C12.2153 24.6645 8.52102 26.7974 4.21805 26.7974H0.9375C0.421172 26.7974 0 26.3762 0 25.8599V22.5308C0 22.0145 0.421172 21.5933 0.9375 21.5933H3.78453C6.45234 21.5933 8.74281 20.2709 10.0767 17.9605L15.0761 9.30138C17.2276 5.5749 20.9219 3.44201 25.2248 3.44201H29.443V0.627321C29.443 0.381462 29.5752 0.170915 29.7966 0.0641964C30.0181 -0.0426005 30.2652 -0.0149444 30.4575 0.138181L37.2641 5.5549C37.4183 5.67756 37.5 5.84709 37.5 6.04412C37.5 6.24115 37.4182 6.41068 37.2641 6.53334L37.2641 6.53318ZM4.21805 3.44193H0.9375C0.421172 3.44193 0 3.8631 0 4.37943V7.70849C0 8.22482 0.421172 8.64599 0.9375 8.64599H3.78453C6.45234 8.64599 8.74281 9.96834 10.0767 12.2788L10.3854 12.8134L13.0788 8.14818C13.1555 8.01537 13.234 7.88435 13.314 7.7549C11.1092 4.99099 7.88484 3.44193 4.21805 3.44193ZM16.1288 22.4844C18.3336 25.2483 21.558 26.7973 25.2248 26.7973H29.443V29.612C29.443 29.8579 29.5752 30.0684 29.7966 30.1752C30.0181 30.282 30.2652 30.2544 30.4575 30.1012L37.2641 24.6845C37.4183 24.5619 37.5 24.3923 37.5 24.1953C37.5 23.9983 37.4182 23.8287 37.2641 23.7061L30.4575 18.2894C30.2652 18.1362 30.0181 18.1086 29.7966 18.2154C29.5752 18.3222 29.443 18.5326 29.443 18.7785V21.5932H25.6584C22.9906 21.5932 20.7002 20.2708 19.3662 17.9604L19.0576 17.4258L16.3641 22.091C16.2875 22.2238 16.209 22.3548 16.129 22.4843L16.1288 22.4844Z"
          fill={kind === "completed" ? "#FF0000" : "black"}
        />
      </g>
    );
  }
  return (
    <g transform="translate(-7.85 -10) scale(.5)">
      <path
        d="M0.854763 0H30.555C31.0268 0 31.4097 0.382898 31.4097 0.854683V17.2565C31.4097 26.0195 27.3666 31.6762 23.9744 34.8783C20.318 38.3312 16.6416 39.7227 16.4873 39.7799L16.0416 39.9462C15.9455 39.9821 15.8442 40 15.7433 40C15.6429 40 15.5429 39.9825 15.4472 39.947L14.9989 39.7816C14.8429 39.7235 11.1387 38.3223 7.47684 34.8826C4.06581 31.6792 8.2016e-05 26.0208 8.2016e-05 17.2565V0.854683C8.2016e-05 0.382898 0.383406 0 0.854763 0ZM15.7331 35.6163C18.3642 34.3527 27.1363 29.2507 27.1363 17.4236V4.4405H15.7049L15.7331 35.6163Z"
        fill="#FF0000"
      />
    </g>
  );
}

export function VirimaEye({ className, gradientId }: { className?: string; gradientId: string }) {
  return (
    <svg className={className} viewBox="0 0 36 24.3" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient
          cx="33.8031987%"
          cy="49.5764836%"
          fx="33.8031987%"
          fy="49.5764836%"
          r="68.555164%"
          gradientTransform="translate(0.338032,0.495765),scale(1.000000,0.771512),rotate(180.000000),translate(-0.338032,-0.495765)"
          id={gradientId}
        >
          <stop stopColor="#B9D877" offset="5%" />
          <stop stopColor="#32B44A" offset="100%" />
        </radialGradient>
      </defs>
      <path
        d="M35.5092025,11.9852761 C35.5092025,11.9852761 32.1030675,17.4282209 26.797546,20.8196319 C21.4920245,24.2110429 17.403681,24.0981595 17.403681,24.0981595 L17.403681,19.8134969 C17.403681,19.8134969 24.5398773,18.7239264 24.5398773,11.9852761 C24.5398773,5.24662577 17.7472393,5.18282209 17.7472393,5.18282209 L17.6687117,0.687116564 C17.6687117,0.687116564 21.4871166,-2.22044605e-16 27.3423313,3.43558282 C30.8262016,5.44585734 33.6605183,8.4130327 35.5092025,11.9852761 Z"
        fill={`url(#${gradientId})`}
      />
      <polygon fill="#55BA63" points="16.6773006 23.2490798 16.6773006 22.1447853 15.7202454 21.590184 14.7680982 22.1447853 14.7680982 23.2490798 15.7202454 23.798773" />
      <polygon fill="#55BA63" points="12.5546012 23.1214724 12.5546012 22.2674847 11.8134969 21.8404908 11.0723926 22.2674847 11.0723926 23.1214724 11.8134969 23.5484663" />
      <polygon fill="#55BA63" points="15.7202454 20.3877301 15.7202454 18.1300613 13.7668712 17.001227 11.8134969 18.1300613 11.8134969 20.3877301 13.7668712 21.5165644" />
      <polygon fill="#55BA63" points="10.8662577 19.8429448 10.8662577 18.6748466 9.85521472 18.0907975 8.84417178 18.6748466 8.84417178 19.8429448 9.85521472 20.4269939" />
      <polygon fill="#55BA63" points="9.21717791 16.5840491 9.21717791 15.0674847 7.90184049 14.3067485 6.58650307 15.0674847 6.58650307 16.5840491 7.90184049 17.3447853" />
      <polygon fill="#55BA63" points="5.01104294 16.4122699 5.01104294 15.2392638 3.99018405 14.6503067 2.97423313 15.2392638 2.97423313 16.4122699 3.99018405 17.001227" />
      <polygon fill="#55BA63" points="3.99018405 13.5214724 3.99018405 11.2638037 2.03680982 10.1349693 0.0834355828 11.2638037 0.0834355828 13.5214724 2.03680982 14.6503067" />
      <polygon fill="#55BA63" points="10.8662577 12.9766871 10.8662577 11.808589 9.85521472 11.2245399 8.84417178 11.808589 8.84417178 12.9766871 9.85521472 13.5607362" />
      <polygon fill="#55BA63" points="5.12392638 9.45766871 5.12392638 8.29447853 4.11288344 7.71042945 3.10184049 8.29447853 3.10184049 9.45766871 4.11288344 10.0466258" />
      <polygon fill="#55BA63" points="9.42331288 9.83558282 9.42331288 8.07852761 7.90184049 7.2 6.3803681 8.07852761 6.3803681 9.83558282 7.90184049 10.7141104" />
      <polygon fill="#55BA63" points="10.8760736 6.11042945 10.8760736 4.93251534 9.85521472 4.34355828 8.8392638 4.93251534 8.8392638 6.11042945 9.85521472 6.6993865" />
      <polygon fill="#55BA63" points="14.7239264 6.00245399 14.7239264 4.89815951 13.7668712 4.34355828 12.809816 4.89815951 12.809816 6.00245399 13.7668712 6.55705521" />
      <polygon fill="#55BA63" points="16.6773006 2.79754601 16.6773006 1.3791411 15.4503067 0.667484663 14.2233129 1.3791411 14.2233129 2.79754601 15.4503067 3.50429448" />
      <polygon fill="#7DC242" points="17.9141104 16.0147239 21.1484663 14.0858896 21.1042945 10.3214724 17.9288344 12.2110429" />
      <polygon fill="#CBDB2A" points="17.9288344 12.2110429 21.1042945 10.3214724 17.8110429 8.4809816 14.5766871 10.409816" />
      <polygon fill="#A4D178" points="14.5766871 10.409816 14.6208589 14.1742331 17.9141104 16.0147239 17.9288344 12.2110429" />
    </svg>
  );
}

export function LegendStatusIcon({ kind }: { kind: StatusKind }) {
  return (
    <svg viewBox="-11 -11 22 22" width={16} height={16} aria-hidden="true" focusable="false">
      <StatusGlyph kind={kind} />
    </svg>
  );
}

export function InspectorGlyph({ type }: { type: NodeType }): ReactNode {
  return (
    <svg viewBox="-32 -32 64 64" width={40} height={40} aria-hidden="true">
      <NodeGlyph type={type} />
    </svg>
  );
}
