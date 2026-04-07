import { motion } from "framer-motion";

type Status = "ONLINE" | "LISTENING" | "OFFLINE";

const ArcReactor = ({ status }: { status: Status }) => {
  const isListening = status === "LISTENING";
  const isOffline = status === "OFFLINE";
  const baseOpacity = isOffline ? 0.3 : 1;
  const pulseIntensity = isListening ? 1.15 : 1.05;

  return (
    <div className="relative flex items-center justify-center select-none" style={{ width: 320, height: 320 }}>
      {/* Ambient glow */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 300,
          height: 300,
          background: isOffline
            ? "radial-gradient(circle, hsl(0 40% 30% / 0.08) 0%, transparent 70%)"
            : "radial-gradient(circle, hsl(195 100% 70% / 0.12) 0%, hsl(200 80% 50% / 0.04) 40%, transparent 70%)",
        }}
        animate={{ scale: [1, pulseIntensity, 1], opacity: [baseOpacity * 0.6, baseOpacity, baseOpacity * 0.6] }}
        transition={{ duration: isListening ? 1.5 : 3.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Outer ring 3 */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 260,
          height: 260,
          border: `1px solid ${isOffline ? "hsl(0, 30%, 25%)" : "hsl(200, 50%, 30%)"}`,
          opacity: baseOpacity * 0.25,
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />

      {/* Outer ring 2 - segmented */}
      <svg className="absolute" width="230" height="230" viewBox="0 0 230 230" style={{ opacity: baseOpacity * 0.5 }}>
        <motion.g
          style={{ transformOrigin: "115px 115px" }}
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const r = 108;
            const arcLen = 18;
            const x1 = 115 + r * Math.cos(angle);
            const y1 = 115 + r * Math.sin(angle);
            const x2 = 115 + r * Math.cos(angle + (arcLen * Math.PI) / 180);
            const y2 = 115 + r * Math.sin(angle + (arcLen * Math.PI) / 180);
            return (
              <path
                key={i}
                d={`M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`}
                fill="none"
                stroke={isOffline ? "hsl(0, 30%, 35%)" : "hsl(195, 70%, 45%)"}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            );
          })}
        </motion.g>
      </svg>

      {/* Outer ring 1 - tick marks */}
      <svg className="absolute" width="200" height="200" viewBox="0 0 200 200" style={{ opacity: baseOpacity * 0.4 }}>
        <motion.g
          style={{ transformOrigin: "100px 100px" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {Array.from({ length: 36 }).map((_, i) => {
            const angle = (i * 10 * Math.PI) / 180;
            const r1 = 90;
            const r2 = i % 3 === 0 ? 84 : 87;
            return (
              <line
                key={i}
                x1={100 + r1 * Math.cos(angle)}
                y1={100 + r1 * Math.sin(angle)}
                x2={100 + r2 * Math.cos(angle)}
                y2={100 + r2 * Math.sin(angle)}
                stroke={isOffline ? "hsl(0, 25%, 30%)" : "hsl(195, 60%, 40%)"}
                strokeWidth={i % 3 === 0 ? "1.5" : "0.75"}
              />
            );
          })}
        </motion.g>
      </svg>

      {/* Middle ring */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 150,
          height: 150,
          border: `1.5px solid ${isOffline ? "hsl(0, 35%, 30%)" : "hsl(195, 80%, 50%)"}`,
          opacity: baseOpacity * 0.4,
        }}
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />

      {/* Energy segments */}
      <svg className="absolute" width="140" height="140" viewBox="0 0 140 140" style={{ opacity: baseOpacity }}>
        <motion.g
          style={{ transformOrigin: "70px 70px" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i * 45 * Math.PI) / 180;
            const r = 58;
            const arcLen = 25;
            const x1 = 70 + r * Math.cos(angle);
            const y1 = 70 + r * Math.sin(angle);
            const x2 = 70 + r * Math.cos(angle + (arcLen * Math.PI) / 180);
            const y2 = 70 + r * Math.sin(angle + (arcLen * Math.PI) / 180);
            return (
              <motion.path
                key={i}
                d={`M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`}
                fill="none"
                stroke={isOffline ? "hsl(0, 40%, 35%)" : "hsl(195, 90%, 55%)"}
                strokeWidth="2"
                strokeLinecap="round"
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: i * 0.25 }}
              />
            );
          })}
        </motion.g>
      </svg>

      {/* Inner ring */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 90,
          height: 90,
          border: `1px solid ${isOffline ? "hsl(0, 35%, 35%)" : "hsl(195, 85%, 55%)"}`,
          opacity: baseOpacity * 0.5,
        }}
      />

      {/* Core glow */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 60,
          height: 60,
          background: isOffline
            ? "radial-gradient(circle, hsl(0 40% 40% / 0.4) 0%, hsl(0 30% 25% / 0.1) 60%, transparent 100%)"
            : "radial-gradient(circle, hsl(195 100% 80% / 0.6) 0%, hsl(195 90% 60% / 0.2) 50%, transparent 100%)",
          boxShadow: isOffline
            ? "0 0 30px hsl(0 40% 40% / 0.2)"
            : "0 0 40px hsl(195 100% 70% / 0.25), 0 0 80px hsl(195 90% 60% / 0.1)",
        }}
        animate={{
          scale: [1, pulseIntensity, 1],
          opacity: [baseOpacity * 0.8, baseOpacity, baseOpacity * 0.8],
        }}
        transition={{ duration: isListening ? 1.2 : 2.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Core center */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 16,
          height: 16,
          background: isOffline
            ? "radial-gradient(circle, hsl(0 50% 50%) 0%, hsl(0 40% 35%) 100%)"
            : "radial-gradient(circle, hsl(195 100% 90%) 0%, hsl(195 90% 65%) 100%)",
          boxShadow: isOffline
            ? "0 0 10px hsl(0 50% 45% / 0.5)"
            : "0 0 15px hsl(195 100% 75% / 0.6), 0 0 30px hsl(195 90% 60% / 0.3)",
        }}
        animate={{ scale: [1, isListening ? 1.3 : 1.1, 1] }}
        transition={{ duration: isListening ? 0.8 : 2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Status text */}
      <div className="absolute -bottom-2 flex flex-col items-center gap-1">
        <span
          className="text-[11px] font-medium tracking-[0.35em] uppercase"
          style={{
            color: isOffline ? "hsl(0, 40%, 50%)" : "hsl(195, 80%, 60%)",
            textShadow: isOffline ? "none" : "0 0 12px hsl(195, 80%, 60%, 0.3)",
          }}
        >
          JARVIS
        </span>
        <span className="text-[9px] tracking-[0.3em] text-muted-foreground uppercase">{status}</span>
      </div>
    </div>
  );
};

export default ArcReactor;
