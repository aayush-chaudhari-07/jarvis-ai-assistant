import { motion, AnimatePresence } from "framer-motion";

type Props = {
  userText: string;
  jarvisText: string;
  visible: boolean;
};

const InteractionPanel = ({ userText, jarvisText, visible }: Props) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="glass px-5 py-3.5 max-w-sm"
        >
          <div className="space-y-2">
            <div className="flex items-start gap-3">
              <span className="text-[10px] font-medium tracking-wider text-muted-foreground uppercase shrink-0 pt-0.5">You</span>
              <span className="text-sm text-foreground/80">{userText}</span>
            </div>
            <div className="w-full h-px bg-border/50" />
            <div className="flex items-start gap-3">
              <span className="text-[10px] font-medium tracking-wider text-primary/70 uppercase shrink-0 pt-0.5">Jarvis</span>
              <span className="text-sm text-foreground/60">{jarvisText}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default InteractionPanel;
