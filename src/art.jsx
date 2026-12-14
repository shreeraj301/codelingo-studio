import React from "react";

export function ProjectArt({ index }) {
  const accents = [
    "#fa713a",
    "#b5c9f4",
    "#a2cdb8",
    "#ef8354",
    "#c2d48c",
    "#efb56f",
    "#b9b3e9",
    "#fa7245",
    "#8cccca",
  ];
  const accent = accents[index];
  const n = index % 3;
  const ink = "#25262a",
    paper = "#fffaf3";
  return (
    <svg
      className="pavilion"
      aria-hidden="true"
      viewBox="0 0 220 128"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="220" height="128" fill={accent} />
      <circle
        cx={n === 2 ? 72 : 174}
        cy="27"
        r="55"
        fill="#fff"
        opacity=".14"
      />
      <rect
        x="31"
        y="22"
        width="158"
        height="109"
        rx="10"
        fill={index === 1 || index === 7 ? ink : paper}
      />
      <g fill={index === 1 || index === 7 ? paper : ink}>
        <rect x="45" y="36" width="56" height="6" rx="3" />
        <circle cx="168" cy="39" r="5" fill={accent} />
        {index === 0 ? (
          <>
            <circle cx="72" cy="85" r="27" fill={accent} />
            <path d="M49 98l22-30 14 24 9-13 5 14z" />
            <rect x="110" y="73" width="62" height="5" rx="2" />
            <rect x="110" y="85" width="42" height="4" rx="2" opacity=".5" />
          </>
        ) : index === 1 ? (
          <>
            <rect x="45" y="63" width="48" height="17" rx="4" />
            <rect x="45" y="94" width="127" height="22" rx="6" fill={accent} />
          </>
        ) : index === 2 || index === 3 || index === 8 ? (
          Array.from({ length: 6 }, (_, i) => (
            <g
              key={i}
              transform={
                "translate(" +
                (45 + (i % 3) * 44) +
                " " +
                (56 + Math.floor(i / 3) * 46) +
                ")"
              }
            >
              <rect width="39" height="29" rx="3" fill={i % 2 ? ink : accent} />
              <path d="M0 21L20 6L39 18V29H0Z" fill={i % 2 ? accent : ink} />
              <rect y="33" width="26" height="3" rx="1" />
            </g>
          ))
        ) : index === 7 ? (
          [20, 40, 28, 52, 35, 58, 42].map((h, i) => (
            <rect
              key={i}
              x={45 + i * 19}
              y={114 - h}
              width="13"
              height={h}
              fill={i === 5 ? accent : paper}
              opacity={i === 5 ? 1 : 0.7}
              rx="3"
            />
          ))
        ) : (
          [0, 1, 2].map((i) => (
            <g key={i} transform={"translate(45 " + (56 + i * 22) + ")"}>
              <rect
                width="12"
                height="12"
                rx={index === 6 ? 3 : 6}
                fill={i === 1 ? ink : accent}
              />
              <rect x="20" y="4" width={64 + i * 8} height="4" rx="2" />
              <rect x="105" y="3" width="22" height="6" rx="3" fill={accent} />
            </g>
          ))
        )}
      </g>
    </svg>
  );
}

export function Pavilion({ variant = 0 }) {
  const [ink, brick, gold, pale] = [
    ["#312826", "#ea582c", "#ffac71", "#ffdbb2"],
    ["#253c45", "#417a76", "#a4cdaf", "#e2e6c3"],
    ["#312e3b", "#736594", "#f09472", "#ffc99a"],
  ][variant];
  const bars = Array.from({ length: 32 }, (_, i) => i * 9);
  return (
    <svg
      aria-hidden="true"
      className="pavilion"
      viewBox="0 0 600 250"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="600" height="250" fill={pale} />
      <circle fill="#fff3d7" cx={variant === 1 ? 195 : 436} cy="71" r="43" />
      <path fill={gold} d="M0 172L230 61 480 178V250H0Z" />
      <path fill={brick} d="M0 174L230 61V250H0Z" />
      {bars.slice(0, 26).map((n) => (
        <path
          key={n}
          stroke={ink}
          opacity=".45"
          strokeWidth="1.25"
          d={"M" + n + " " + (174 - n * 0.49) + "V250"}
        />
      ))}
      <path fill={ink} d="M228 250V61L322 107V250Z" />
      <path fill={gold} d="M321 111L578 26V250H321Z" />
      {bars.slice(0, 29).map((n) => (
        <path
          key={n}
          stroke={brick}
          strokeWidth="3"
          d={"M" + (322 + n) + " " + (111 - n * 0.33) + "V250"}
        />
      ))}
      <path
        fill={ink}
        d="M577 26L600 38V250H577ZM0 244L234 134 364 197 234 250H0Z"
      />
      <path fill={brick} d="M152 250L488 100L600 151V250Z" />
      <path fill={ink} d="M488 100L600 151V250H488Z" />
      {Array.from({ length: 18 }, (_, i) => (
        <path
          key={i}
          stroke={pale}
          strokeWidth="1.5"
          opacity=".72"
          d={"M488 " + (102 + 9 * i) + "l-334 149"}
        />
      ))}
      <path fill={gold} d="M0 175L119 231 119 250H0Z" />
    </svg>
  );
}
