import { useEffect, useState } from "react";

const Header = ({ status }: { status: "ONLINE" | "LISTENING" | "OFFLINE" }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const dotColor =
    status === "ONLINE" ? "bg-emerald-400" : status === "LISTENING" ? "bg-primary" : "bg-destructive";

  return (
    <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-8 py-5">
      <span className="text-xs font-medium tracking-[0.25em] text-foreground/70 uppercase">Jarvis</span>
      <div className="flex items-center gap-5">
        <span className="text-xs font-mono text-foreground/50">
          {time.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
        </span>
        <span className="text-xs font-mono text-foreground/70">
          {time.toLocaleTimeString("en-US", { hour12: false })}
        </span>
        <div className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
      </div>
    </header>
  );
};

export default Header;
