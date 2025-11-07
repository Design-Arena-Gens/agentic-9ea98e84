export function DevotionalIllustration() {
  return (
    <svg
      viewBox="0 0 1600 1000"
      className="w-full max-w-5xl drop-shadow-[0_35px_120px_rgba(255,196,0,0.45)]"
      role="img"
      aria-labelledby="devotional-title devotional-desc"
    >
      <title id="devotional-title">
        Sri Male Mahadeshwara Swamy seated on a tiger at sunrise
      </title>
      <desc id="devotional-desc">
        A devotional cinematic illustration of Sri Male Mahadeshwara Swamy
        seated upon a majestic tiger amidst a golden sunrise and misty forest.
      </desc>
      <defs>
        <linearGradient
          id="sunriseGradient"
          x1="0%"
          y1="100%"
          x2="0%"
          y2="0%"
        >
          <stop offset="0%" stopColor="#1d2b2f" />
          <stop offset="40%" stopColor="#30463f" />
          <stop offset="75%" stopColor="#f6b544" />
          <stop offset="100%" stopColor="#ffefc7" />
        </linearGradient>
        <radialGradient id="sunGlow" cx="50%" cy="18%" r="45%">
          <stop offset="0%" stopColor="#ffe7a2" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#ffcf74" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ff9a3c" stopOpacity="0.05" />
        </radialGradient>
        <linearGradient id="robeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ff7f36" />
          <stop offset="60%" stopColor="#ff571a" />
          <stop offset="100%" stopColor="#d93216" />
        </linearGradient>
        <radialGradient
          id="haloGradient"
          cx="50%"
          cy="50%"
          r="50%"
          fx="50%"
          fy="50%"
        >
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#ffe7a0" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#f7a94f" stopOpacity="0.1" />
        </radialGradient>
        <linearGradient id="tigerFur" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffbd6c" />
          <stop offset="60%" stopColor="#d2761b" />
          <stop offset="100%" stopColor="#8a3b0d" />
        </linearGradient>
        <linearGradient id="tigerStripes" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2d0c00" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#200500" stopOpacity="0.5" />
        </linearGradient>
        <radialGradient id="mistGradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e9f6ff" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#d1e5f0" stopOpacity="0.05" />
        </radialGradient>
        <filter
          id="softGlow"
          x="-30%"
          y="-30%"
          width="160%"
          height="160%"
        >
          <feGaussianBlur stdDeviation="18" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="tridentMetal" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f3f4ff" />
          <stop offset="45%" stopColor="#f7d273" />
          <stop offset="100%" stopColor="#d09b28" />
        </linearGradient>
      </defs>
      <rect width="1600" height="1000" fill="url(#sunriseGradient)" />

      <circle cx="800" cy="250" r="380" fill="url(#sunGlow)" filter="url(#softGlow)" />

      <g opacity="0.75">
        <path
          d="M0 700 C200 600 280 620 420 680 C560 740 780 760 920 720 C1100 660 1300 680 1600 560 L1600 1000 L0 1000 Z"
          fill="url(#mistGradient)"
        />
      </g>

      <g opacity="0.72">
        <path
          d="M120 650 C220 520 260 500 360 640 L360 1000 L120 1000 Z"
          fill="#123425"
        />
        <path
          d="M320 620 C430 460 480 450 580 620 L580 1000 L320 1000 Z"
          fill="#183a2a"
        />
        <path
          d="M520 640 C640 460 700 450 820 660 L820 1000 L520 1000 Z"
          fill="#1f4a35"
        />
        <path
          d="M760 600 C860 430 930 440 1030 620 L1030 1000 L760 1000 Z"
          fill="#214f3a"
        />
        <path
          d="M980 630 C1080 470 1160 480 1260 650 L1260 1000 L980 1000 Z"
          fill="#295940"
        />
        <path
          d="M1180 620 C1290 470 1360 480 1460 650 L1460 1000 L1180 1000 Z"
          fill="#2f6344"
        />
      </g>

      <g opacity="0.9" fill="#fef3c7">
        <path d="M280 260 C320 250 340 240 360 260 C340 250 320 250 280 260 Z" opacity="0.4" />
        <path d="M1260 280 C1280 270 1320 270 1340 288 C1320 274 1290 268 1260 280 Z" opacity="0.35" />
        <path d="M480 200 C500 190 530 188 560 210 C530 192 503 192 480 200 Z" opacity="0.28" />
      </g>

      <g fill="#fef8d8" opacity="0.8">
        <path d="M500 170 Q520 150 550 150 Q565 150 580 165 Q560 160 540 165 Q520 170 500 170 Z" />
        <path d="M1080 150 Q1100 130 1125 132 Q1155 134 1180 160 Q1150 150 1125 150 Q1100 150 1080 150 Z" />
      </g>

      <g
        transform="translate(725 320)"
        filter="url(#softGlow)"
      >
        <circle cx="80" cy="80" r="150" fill="url(#haloGradient)" opacity="0.9" />
      </g>

      <g transform="translate(540 330)">
        <path
          d="M230 40 C260 46 280 64 280 90 C280 120 260 140 230 140 C200 140 182 120 182 90 C182 64 200 42 230 40 Z"
          fill="#f9d4a6"
        />
        <path
          d="M156 72 C188 40 220 28 262 34 C304 40 340 62 356 112 L320 142 L132 130 Z"
          fill="#ff9740"
          opacity="0.65"
        />
        <path
          d="M180 78 C180 60 208 22 230 12 C252 22 280 60 280 78 C280 104 254 126 230 126 C206 126 180 104 180 78 Z"
          fill="#f7c183"
        />
        <path
          d="M220 64 C236 54 246 54 260 64 C264 68 248 72 240 72 C232 72 216 68 220 64 Z"
          fill="#2d1600"
          opacity="0.7"
        />
        <path
          d="M230 98 C220 104 208 104 198 92 C206 112 228 122 230 122 C232 122 254 112 262 92 C252 104 240 104 230 98 Z"
          fill="#d27b3d"
        />
        <path
          d="M180 24 C200 4 232 -10 260 -10 C288 -10 320 4 340 24 C310 18 280 18 260 20 C240 22 210 22 180 24 Z"
          fill="#f77920"
        />
        <path
          d="M146 -70 C200 -120 282 -120 336 -70 L324 -24 C280 -44 214 -46 168 -22 Z"
          fill="#ff7f36"
        />
        <path
          d="M172 -52 C232 -70 294 -70 350 -40 C318 -56 270 -56 232 -44 C204 -38 196 -34 172 -52 Z"
          fill="#ff9340"
        />
        <rect
          x="308"
          y="10"
          width="28"
          height="188"
          fill="url(#tridentMetal)"
          rx="6"
        />
        <path
          d="M322 -68 C350 -64 366 -30 362 -2 C360 12 348 24 334 24 C320 24 310 12 308 -2 C304 -32 314 -62 322 -68 Z"
          fill="url(#tridentMetal)"
        />
        <path
          d="M304 -12 C296 -44 312 -74 340 -82 C320 -74 310 -48 310 -26 C310 -12 304 -12 304 -12 Z"
          fill="url(#tridentMetal)"
        />
        <path
          d="M344 -12 C352 -44 338 -74 308 -82 C328 -74 340 -48 340 -26 C340 -12 344 -12 344 -12 Z"
          fill="url(#tridentMetal)"
        />
        <path
          d="M150 140 C90 200 60 260 70 340 C80 428 150 480 232 480 C314 480 380 430 392 340 C404 252 362 188 308 152 L150 140 Z"
          fill="url(#robeGradient)"
        />
        <path
          d="M242 138 C200 250 210 332 240 434 C280 332 286 246 244 138 Z"
          fill="url(#robeGradient)"
          opacity="0.9"
        />
        <path
          d="M102 338 C150 310 210 296 260 300 C310 304 348 324 382 344 C360 412 300 454 232 454 C170 454 124 420 102 338 Z"
          fill="#d02f05"
          opacity="0.65"
        />
      </g>

      <g transform="translate(380 520)">
        <path
          d="M60 200 C40 120 80 40 160 10 C240 -20 360 -20 440 30 C520 80 560 160 534 250 C500 360 360 420 232 392 C124 368 80 300 60 200 Z"
          fill="url(#tigerFur)"
        />
        <path
          d="M152 130 C200 110 250 108 292 122 C334 136 374 160 394 200 C374 196 334 182 296 178 C258 174 214 178 160 194 Z"
          fill="url(#tigerStripes)"
          opacity="0.8"
        />
        <path
          d="M180 240 C230 212 320 212 370 234 C320 226 232 232 180 240 Z"
          fill="url(#tigerStripes)"
          opacity="0.7"
        />
        <path
          d="M126 178 C160 138 210 120 250 128 C210 134 170 154 126 178 Z"
          fill="#2d0c00"
          opacity="0.55"
        />
        <path
          d="M76 214 C110 190 148 170 192 170 C174 178 152 198 136 210 C116 224 96 224 76 214 Z"
          fill="#2d0c00"
          opacity="0.55"
        />
        <path
          d="M418 162 C386 132 330 124 296 126 C330 130 370 146 394 166 Z"
          fill="#2d0c00"
          opacity="0.55"
        />
        <path
          d="M430 220 C470 194 512 194 552 226 C520 216 492 220 460 232 C448 236 438 232 430 220 Z"
          fill="#2d0c00"
          opacity="0.6"
        />
        <path
          d="M440 90 C470 70 510 64 540 78 C570 92 582 120 580 150 C576 190 542 220 500 216 C458 212 430 170 440 130 C444 110 452 98 470 90 Z"
          fill="url(#tigerFur)"
        />
        <circle cx="520" cy="164" r="20" fill="#1a0a00" />
        <circle cx="520" cy="160" r="12" fill="#f7d489" />
        <circle cx="520" cy="160" r="6" fill="#130700" />
        <path
          d="M550 162 C562 150 574 150 586 160"
          stroke="#1c0900"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M468 174 C476 162 486 158 498 162 C482 164 476 168 468 174 Z"
          fill="#1c0a00"
        />
        <path
          d="M486 210 C516 206 536 210 554 228 C540 214 516 208 486 210 Z"
          fill="#1c0a00"
        />
        <path
          d="M210 350 C236 330 320 320 360 336 C310 352 250 356 210 350 Z"
          fill="#3c1804"
          opacity="0.6"
        />
      </g>

      <g fill="#fff1cc" opacity="0.8">
        <path d="M620 430 Q640 410 660 430 T700 430" stroke="#ffe8bb" strokeWidth="4" fill="none" />
        <path d="M900 350 Q920 330 940 350 T980 350" stroke="#ffe8bb" strokeWidth="4" fill="none" />
        <path d="M1080 420 Q1100 400 1120 420 T1160 420" stroke="#ffe8bb" strokeWidth="4" fill="none" />
      </g>

      <g opacity="0.65" stroke="#f8d899" strokeWidth="3" strokeLinecap="round">
        <path d="M400 300 Q420 280 440 300" />
        <path d="M320 260 Q340 240 360 260" />
        <path d="M1240 320 Q1260 300 1280 320" />
      </g>

      <g opacity="0.45" fill="url(#haloGradient)">
        <circle cx="280" cy="420" r="16" />
        <circle cx="340" cy="520" r="12" />
        <circle cx="1260" cy="440" r="14" />
        <circle cx="1320" cy="360" r="10" />
        <circle cx="980" cy="300" r="18" />
        <circle cx="840" cy="360" r="12" />
        <circle cx="1160" cy="280" r="12" />
      </g>
    </svg>
  );
}
