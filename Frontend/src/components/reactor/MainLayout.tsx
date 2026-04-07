import { useState, useEffect, useCallback } from "react";
import Header from "@/components/reactor/Header";
import ArcReactor from "@/components/reactor/ArcReactor";
import InteractionPanel from "@/components/reactor/InteractionPanel";
import QuickActions from "@/components/reactor/QuickActions";

const API_URL = import.meta.env.VITE_API_URL;

type Status = "ONLINE" | "LISTENING" | "OFFLINE";

type JarvisApiState = {
  status?: string;
  lastUserCommand?: string;
  lastJarvisResponse?: string;
  isListening?: boolean;
  isSpeaking?: boolean;
  voiceLevel?: number;
};

type SpeechRecognitionType = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: any) => void) | null;
  onerror: ((event: any) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

type SpeechRecognitionConstructor = new () => SpeechRecognitionType;

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  }
}

const mapBackendStatusToUI = (backendState?: JarvisApiState): Status => {
  if (!backendState) return "ONLINE";

  if (backendState.status?.toLowerCase() === "offline") return "OFFLINE";
  if (backendState.isListening) return "LISTENING";

  return "ONLINE";
};

const MainLayout = () => {
  const [status, setStatus] = useState<Status>("LISTENING");
  const [lastUser, setLastUser] = useState("Standing by...");
  const [lastJarvis, setLastJarvis] = useState("Always listening.");
  const [showInteraction, setShowInteraction] = useState(true);

  const fetchJarvisState = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/status`);

      if (!res.ok) {
        throw new Error(`Failed to fetch status: ${res.status}`);
      }

      const data: JarvisApiState = await res.json();

      setStatus(mapBackendStatusToUI(data));
      setLastUser(data.lastUserCommand || "Standing by...");
      setLastJarvis(data.lastJarvisResponse || "Always listening.");
      setShowInteraction(true);
    } catch (error) {
      console.error("Error fetching Jarvis state:", error);
    }
  }, []);

  const updateJarvisState = useCallback(
    async (newState: JarvisApiState) => {
      try {
        const res = await fetch(`${API_URL}/update`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newState),
        });

        if (!res.ok) {
          throw new Error(`Failed to update state: ${res.status}`);
        }

        setTimeout(fetchJarvisState, 150);
      } catch (error) {
        console.error("Error updating Jarvis state:", error);
      }
    },
    [fetchJarvisState]
  );

  const sendCommand = useCallback(
    async (command: string) => {
      try {
        const res = await fetch(`${API_URL}/command`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ command }),
        });

        if (!res.ok) {
          throw new Error(`Failed to send command: ${res.status}`);
        }

        setTimeout(fetchJarvisState, 150);
      } catch (error) {
        console.error("Command error:", error);
      }
    },
    [fetchJarvisState]
  );

  const handleAction = useCallback(
    async (label: string) => {
      const command =
        label === "Shutdown" ? "shutdown" : `open ${label.toLowerCase()}`;

      await sendCommand(command);
    },
    [sendCommand]
  );

  const startVoiceRecognition = useCallback(() => {
    const SpeechRecognitionClass =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognitionClass) {
      console.error("Speech Recognition not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognitionClass();

    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onresult = async (event: any) => {
      const transcript =
        event.results[event.results.length - 1][0].transcript?.trim();

      if (!transcript) return;

      setLastUser(transcript);
      setLastJarvis("Processing voice command...");
      setShowInteraction(true);

      await sendCommand(transcript.toLowerCase());
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error:", event);
    };

    recognition.onend = () => {
      try {
        recognition.start();
      } catch (error) {
        console.error("Speech recognition restart error:", error);
      }
    };

    try {
      recognition.start();
    } catch (error) {
      console.error("Speech recognition start error:", error);
    }

    return () => {
      try {
        recognition.stop();
      } catch (error) {
        console.error("Speech recognition stop error:", error);
      }
    };
  }, [sendCommand]);

  useEffect(() => {
    updateJarvisState({
      status: "online",
      isListening: true,
      isSpeaking: false,
      lastJarvisResponse: "Always listening.",
    });
  }, [updateJarvisState]);

  useEffect(() => {
    fetchJarvisState();

    const interval = setInterval(() => {
      fetchJarvisState();
    }, 1000);

    return () => clearInterval(interval);
  }, [fetchJarvisState]);

  useEffect(() => {
    const stopRecognition = startVoiceRecognition();

    return () => {
      if (stopRecognition) {
        stopRecognition();
      }
    };
  }, [startVoiceRecognition]);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-background">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse at 50% 45%, hsl(200 50% 10% / 0.35) 0%, transparent 55%),
            radial-gradient(ellipse at 50% 100%, hsl(220 30% 8% / 0.5) 0%, transparent 50%)
          `,
        }}
      />

      <Header status={status} />

      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ marginTop: "-24px" }}
      >
        <ArcReactor status={status} />
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-20 pb-8 px-8 flex flex-col items-center gap-5">
        <InteractionPanel
          userText={lastUser}
          jarvisText={lastJarvis}
          visible={showInteraction}
        />
        <QuickActions onAction={handleAction} />
      </div>
    </div>
  );
};

export default MainLayout;