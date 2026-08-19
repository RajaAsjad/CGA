import Image from "next/image";

type LogoProps = {
  variant?: "navy" | "white";
  className?: string;
};

function kite(cx: number, cy: number, angle: number, inner: number, outer: number, spread: number) {
  const rad = (d: number) => (d * Math.PI) / 180;
  const pt = (r: number, a: number) => [cx + r * Math.cos(rad(a)), cy + r * Math.sin(rad(a))];
  const [tx, ty] = pt(outer, angle);
  const [s1x, s1y] = pt(inner, angle - spread);
  const [s2x, s2y] = pt(inner, angle + spread);
  const [bx, by] = pt(4, angle);
  return `${bx},${by} ${s1x},${s1y} ${tx},${ty} ${s2x},${s2y}`;
}

export function Burst({ className = "", size = 44 }: { className?: string; size?: number }) {
  const colors = ["#F6A21B", "#F05021", "#EE4611", "#D32B0C", "#C41E08", "#B51204", "#8B0008"];
  const leftAngles = [90, 120, 150, 180, 210, 240, 270];

  return (
    <svg
      className={className}
      width={size}
      height={size * 1.38}
      viewBox="0 0 90 124"
      aria-hidden="true"
      focusable="false"
    >
      {leftAngles.map((angle, i) => (
        <polygon
          key={colors[i]}
          className="petal"
          fill={colors[i]}
          points={kite(90, 62, angle, 18, 78, 16)}
        />
      ))}
    </svg>
  );
}

export default function Logo({ variant = "navy", className = "" }: LogoProps) {
  const src = variant === "white" ? "/images/cga-mark-white.png" : "/images/cga-mark.png";
  return (
    <span className={`brand ${className}`}>
      <Image
        src={src}
        alt="Common Good Alliance"
        width={220}
        height={92}
        className="brand-mark"
        priority
      />
    </span>
  );
}
