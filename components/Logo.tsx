import Link from "next/link";

export function Mark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="28 14 1104 1104" role="img" aria-label="TammyAI Creative TM logo">
      <rect x="28" y="14" width="1104" height="1104" rx="96" fill="#013A80" />
      <path
        fill="#fff"
        d="M168 315H592L740 598 886 315H993V822H891V495L767 734H709L534 407H424V822H320V407H168ZM483 474H503L580 610Q586 621 586 638V822H483Z"
      />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex min-h-11 items-center gap-3" aria-label="TammyAI Creative, home">
      <Mark />
      <span className="text-[1.0625rem] font-semibold tracking-[-0.01em] whitespace-nowrap text-black">TammyAI Creative</span>
    </Link>
  );
}
