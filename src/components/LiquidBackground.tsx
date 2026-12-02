const LiquidBackground = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    >
      {/* Layer 1: Base obsidian */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "#050505" }}
      />

      {/* Layer 2: Ambient charcoal gradients for depth */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(ellipse 80% 60% at 75% 12%, rgba(30, 30, 30, 0.55) 0%, transparent 55%)",
            "radial-gradient(ellipse 65% 50% at 18% 85%, rgba(25, 25, 25, 0.50) 0%, transparent 55%)",
            "radial-gradient(ellipse 100% 80% at 50% 50%, rgba(10, 10, 10, 0.30) 0%, transparent 70%)",
          ].join(", "),
        }}
      />

      {/* Layer 3: Liquid Chrome Ribbons */}
      <svg
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1920 1080"
        style={{ filter: "blur(2px)" }}
      >
        <defs>
          {/* Primary chrome gradient — dark to silver to dark */}
          <linearGradient
            id="chrome-primary"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="80%"
          >
            <stop offset="0%" stopColor="#050505" stopOpacity="0" />
            <stop offset="15%" stopColor="#1a1a1a" stopOpacity="0.40" />
            <stop offset="40%" stopColor="#454545" stopOpacity="0.30" />
            <stop offset="48%" stopColor="#C6C6C6" stopOpacity="0.18" />
            <stop offset="52%" stopColor="#E8E8E8" stopOpacity="0.10" />
            <stop offset="60%" stopColor="#858585" stopOpacity="0.25" />
            <stop offset="85%" stopColor="#1a1a1a" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#050505" stopOpacity="0" />
          </linearGradient>

          {/* Secondary chrome — softer, more diffuse */}
          <linearGradient
            id="chrome-secondary"
            x1="100%"
            y1="30%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#050505" stopOpacity="0" />
            <stop offset="25%" stopColor="#2a2a2a" stopOpacity="0.30" />
            <stop offset="50%" stopColor="#A5A5A5" stopOpacity="0.10" />
            <stop offset="75%" stopColor="#2a2a2a" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#050505" stopOpacity="0" />
          </linearGradient>

          {/* Tertiary chrome — subtle lower-left accent */}
          <linearGradient
            id="chrome-tertiary"
            x1="10%"
            y1="100%"
            x2="90%"
            y2="20%"
          >
            <stop offset="0%" stopColor="#050505" stopOpacity="0" />
            <stop offset="30%" stopColor="#333333" stopOpacity="0.20" />
            <stop offset="50%" stopColor="#C6C6C6" stopOpacity="0.07" />
            <stop offset="70%" stopColor="#333333" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#050505" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Upper-right flowing ribbon */}
        <path
          d="M 1920,-50 C 1700,50 1450,80 1350,200 C 1250,320 1400,400 1500,500 C 1600,600 1800,550 1920,450 L 1920,-50 Z"
          fill="url(#chrome-primary)"
        />

        {/* Mid-right ribbon */}
        <path
          d="M 1920,350 C 1750,400 1600,450 1550,550 C 1500,650 1650,700 1800,680 C 1850,675 1900,660 1920,650 L 1920,350 Z"
          fill="url(#chrome-secondary)"
        />

        {/* Lower-left flowing ribbon */}
        <path
          d="M -50,750 C 150,720 350,780 450,900 C 550,1020 350,1080 200,1050 C 100,1030 0,1060 -50,1080 L -50,750 Z"
          fill="url(#chrome-tertiary)"
        />

        {/* Bottom-left subtle accent */}
        <path
          d="M -50,500 C 100,480 200,520 250,480 C 300,440 200,400 100,420 C 50,430 0,450 -50,460 L -50,500 Z"
          fill="url(#chrome-tertiary)"
          opacity="0.5"
        />
      </svg>

      {/* Layer 4: Vignette — darken edges to keep center focus */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at center, transparent 0%, transparent 40%, rgba(5, 5, 5, 0.30) 75%, rgba(5, 5, 5, 0.60) 100%)",
        }}
      />
    </div>
  );
};

export default LiquidBackground;
