export default function CrossSection() {
  return (
    <div className="rounded-[28px] border border-white/15 bg-white/5 p-5 backdrop-blur-md sm:p-8">
      <div className="mb-5 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-300">
        <span>Subsurface Interpretation Model</span>
        <span>Elev. / Depth</span>
      </div>

      <svg
        className="h-auto w-full rounded-2xl"
        viewBox="0 0 520 380"
        role="img"
        aria-label="Cross-section showing topsoil, laterite clay, sand aquifer with water table, silty clay and bedrock, intersected by a cased borehole and resistivity curve"
      >
        <defs>
          <linearGradient id="csTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5E8C61" />
            <stop offset="1" stopColor="#41704B" />
          </linearGradient>
          <linearGradient id="csLat" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#B07B48" />
            <stop offset="1" stopColor="#8F5F35" />
          </linearGradient>
          <linearGradient id="csSand" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2563EB" />
            <stop offset="1" stopColor="#1D4ED8" />
          </linearGradient>
          <linearGradient id="csClay" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#475569" />
            <stop offset="1" stopColor="#334155" />
          </linearGradient>
          <linearGradient id="csRock" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1E293B" />
            <stop offset="1" stopColor="#0F172A" />
          </linearGradient>
        </defs>

        <rect width="520" height="380" rx="14" fill="#0B1B36" />
        <path
          d="M0 42 C110 28 220 52 340 38 S460 34 520 40 V88 C400 96 300 80 190 90 S70 84 0 88Z"
          fill="url(#csTop)"
        />
        <path
          d="M0 88 C70 84 120 94 190 90 S400 96 520 88 V148 C410 156 290 140 180 150 S60 144 0 148Z"
          fill="url(#csLat)"
        />
        <path
          d="M0 148 C60 144 110 154 180 150 S410 156 520 148 V248 C390 256 280 240 170 250 S60 244 0 248Z"
          fill="url(#csSand)"
        />
        <path
          d="M0 248 C60 244 100 254 170 250 S390 256 520 248 V316 C380 322 260 310 150 318 S40 312 0 316Z"
          fill="url(#csClay)"
        />
        <path d="M0 316 C40 312 90 320 150 318 S380 322 520 316 V380 H0Z" fill="url(#csRock)" />

        <g stroke="rgba(255,255,255,.12)" strokeWidth="1">
          <line x1="420" y1="0" x2="420" y2="380" />
          <line x1="460" y1="0" x2="460" y2="380" />
          <line x1="500" y1="0" x2="500" y2="380" />
          <line x1="0" y1="88" x2="400" y2="88" strokeDasharray="3 5" />
          <line x1="0" y1="148" x2="400" y2="148" strokeDasharray="3 5" />
          <line x1="0" y1="248" x2="400" y2="248" strokeDasharray="3 5" />
        </g>

        <path d="M0 168 H520" stroke="#6EE7B7" strokeWidth="2.2" strokeDasharray="8 6" />
        <rect x="332" y="14" width="18" height="252" rx="2" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
        <rect x="338" y="14" width="6" height="240" fill="#38BDF8" opacity=".85" />
        <path d="M341 6 V280" stroke="#071F44" strokeWidth="2" strokeDasharray="4 4" />
        <path
          d="M395 74 L418 66 L434 94 L448 50 L464 118 L480 88 L500 108 L516 82"
          fill="none"
          stroke="#6EE7B7"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <g fontFamily="Inter, sans-serif" fontSize="12" fill="#F8FAFC" fontWeight="600">
          <text x="16" y="68">Topsoil</text>
          <text x="16" y="123">Laterite / Clay</text>
          <text x="16" y="205">Sand Aquifer</text>
          <text x="16" y="286">Silty Clay</text>
          <text x="16" y="350">Bedrock</text>
          <text x="20" y="161" fill="#6EE7B7" fontSize="11">Water table</text>
          <text x="358" y="32" fill="#E2E8F0" fontSize="10.5">Cased borehole</text>
        </g>
      </svg>

      <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-200">
        <span className="inline-flex items-center gap-2">
          <i className="h-2.5 w-2.5 rounded-sm bg-sky-400" /> Hydrogeology
        </span>
        <span className="inline-flex items-center gap-2">
          <i className="h-2.5 w-2.5 rounded-sm bg-brandgreen-300" /> Water table / signal
        </span>
        <span className="inline-flex items-center gap-2">
          <i className="h-2.5 w-2.5 rounded-sm bg-slate-50" /> Borehole casing
        </span>
      </div>
    </div>
  );
}
