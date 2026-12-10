import { useState } from "react";
import type { Player } from "../types";
import { STRIPES } from "../lib/field";
import { initials } from "../lib/text";

const ORDER = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];

function sector(index: number, inner: number, outer: number) {
  const start = ((index * 18 - 99) * Math.PI) / 180;
  const end = (((index + 1) * 18 - 99) * Math.PI) / 180;
  const at = (angle: number, radius: number) => [50 + radius * Math.cos(angle), 50 + radius * Math.sin(angle)];
  const [x0, y0] = at(start, outer);
  const [x1, y1] = at(end, outer);
  const [x2, y2] = at(end, inner);
  const [x3, y3] = at(start, inner);
  return `M ${x0} ${y0} A ${outer} ${outer} 0 0 1 ${x1} ${y1} L ${x2} ${y2} A ${inner} ${inner} 0 0 0 ${x3} ${y3} Z`;
}

export function Dartboard({ size = 72 }: { size?: number }) {
  const black = "#1a120f";
  const cream = "#f3e6c8";
  const red = "#d23b32";
  const green = "#1d8a4e";
  return (
    <svg className="dartboard" viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      {ORDER.map((_, index) => (
        <g key={index}>
          <path d={sector(index, 45.6, 50)} fill={index % 2 ? green : red} />
          <path d={sector(index, 28.2, 45.6)} fill={index % 2 ? cream : black} />
          <path d={sector(index, 23.4, 28.2)} fill={index % 2 ? green : red} />
          <path d={sector(index, 7.6, 23.4)} fill={index % 2 ? cream : black} />
        </g>
      ))}
      <circle cx="50" cy="50" r="7.6" fill={green} />
      <circle cx="50" cy="50" r="3.4" fill={red} />
    </svg>
  );
}

export function PlayerFace({ player, size = 58 }: { player: Player; size?: number }) {
  const [failed, setFailed] = useState(false);
  const stripes = STRIPES[player.country] ?? ["#e4b15a", "#3a2a1c"];
  const background = `linear-gradient(145deg, ${stripes[0]}, ${stripes[1]} 54%, ${stripes[2] ?? stripes[0]})`;
  return (
    <span className="face" style={{ width: size, height: size, background }}>
      {player.photo && !failed ? (
        <img
          src={player.photo}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
        />
      ) : (
        <span>{initials(player.name)}</span>
      )}
    </span>
  );
}
