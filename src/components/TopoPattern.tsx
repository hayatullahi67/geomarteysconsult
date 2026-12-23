export default function TopoPattern() {
  const paths = [
    'M-80 180 C180 90 380 290 640 190 S1080 40 1520 180',
    'M-80 240 C190 150 390 350 660 250 S1090 110 1520 240',
    'M-80 305 C200 215 400 415 680 315 S1110 180 1520 305',
    'M-80 375 C210 285 420 485 700 385 S1130 255 1520 375',
    'M-80 450 C220 360 440 560 720 460 S1150 330 1520 450',
    'M-80 530 C230 440 460 640 740 540 S1170 410 1520 530',
    'M-80 615 C240 525 480 725 760 625 S1190 495 1520 615',
    'M-80 705 C250 615 500 815 780 715 S1210 585 1520 705',
    'M-80 800 C260 710 520 910 800 810 S1230 680 1520 800',
  ];

  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g fill="none" stroke="#7CC4FA" strokeWidth="1.4">
        {paths.map((d, idx) => (
          <path key={idx} d={d} />
        ))}
      </g>
    </svg>
  );
}
