import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Chrome, Code, Camera, MoreHorizontal, X, Globe, FileText, Power } from "lucide-react";

const mainActions = [
  { label: "Chrome", icon: Chrome },
  { label: "VS Code", icon: Code },
  { label: "Camera", icon: Camera },
];

const moreActions = [
  { label: "Edge", icon: Globe },
  { label: "Notepad", icon: FileText },
  { label: "Shutdown", icon: Power },
];

const QuickActions = ({ onAction }: { onAction: (label: string) => void }) => {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="relative flex items-center gap-2">
      {mainActions.map(({ label, icon: Icon }) => (
        <motion.button
          key={label}
          onClick={() => onAction(label)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-card/40 backdrop-blur-sm border border-border/30 text-xs font-medium text-foreground/60 transition-colors hover:text-foreground/90 hover:border-border/60 hover:bg-card/70"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Icon size={13} className="opacity-50" />
          {label}
        </motion.button>
      ))}

      <motion.button
        onClick={() => setShowMore(!showMore)}
        className="flex items-center justify-center w-10 h-10 rounded-xl bg-card/40 backdrop-blur-sm border border-border/30 text-foreground/40 transition-colors hover:text-foreground/70 hover:border-border/60"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {showMore ? <X size={14} /> : <MoreHorizontal size={14} />}
      </motion.button>

      <AnimatePresence>
        {showMore && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-full mb-2 right-0 glass p-2 flex flex-col gap-1 min-w-[140px]"
          >
            {moreActions.map(({ label, icon: Icon }) => (
              <motion.button
                key={label}
                onClick={() => { onAction(label); setShowMore(false); }}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-foreground/60 hover:text-foreground/90 hover:bg-secondary/50 transition-colors text-left"
                whileTap={{ scale: 0.97 }}
              >
                <Icon size={13} className="opacity-50" />
                {label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default QuickActions;
