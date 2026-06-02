"use client";
import { useState, useRef, useEffect, useCallback } from "react";

const CONFIG = {
  BACKEND_URL: "https://widget.numbero.org",
  ASSISTANT_ID: "assistant_plumbing_reckon_reckon_plumbing_1778847074",
  BADGE_TEXT: "24/7 Live",
  TITLE: "Reckon & Reckon Plumbing",
  SUBTITLE: "LA's trusted family plumber since the 1920s",
  START_BUTTON_TEXT: "Talk to a Plumber",
  END_BUTTON_TEXT: "End Call",
  STATUS_READY: "Ready — tap to connect",
  STATUS_CONNECTED: "Connected",
  GREETING_TEXT:
    "Hi, you've reached Reckon & Reckon Plumbing. We've been serving LA for nearly 100 years — 24/7, no extra charge. What can we help you with today?",
  CONNECTING_TEXT: "Connecting you now...",
  CONNECTED_TEXT: "Connected — go ahead",
  AGENT_READY_TEXT: "AI receptionist ready",
  DISCONNECTED_TEXT: "Call ended",
  CONNECTION_FAILED_TEXT:
    "Connection failed — please call 877-473-2566 directly",
  PRIMARY_COLOR: "#1A3A6B",
  ACCENT_COLOR: "#FFFFFF",
  END_BUTTON_COLOR: "#C62828",
  SUCCESS_COLOR: "#2E7D32",
};

type CallStatus =
  | "idle"
  | "connecting"
  | "connected"
  | "agent_ready"
  | "disconnected"
  | "error";

export default function VoiceWidget() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<CallStatus>("idle");
  const [transcript, setTranscript] = useState<string[]>([]);
  const wsRef = useRef<WebSocket | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  const cleanup = useCallback(() => {
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
  }, []);

  useEffect(() => {
    return cleanup;
  }, [cleanup]);

  const startCall = async () => {
    try {
      setStatus("connecting");
      setTranscript([CONFIG.CONNECTING_TEXT]);

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      const wsUrl = `${CONFIG.BACKEND_URL.replace(/^http/, "ws")}/ws?assistant_id=${CONFIG.ASSISTANT_ID}`;
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        setStatus("connected");
        setTranscript((p) => [...p, CONFIG.CONNECTED_TEXT]);
      };

      ws.onmessage = (evt) => {
        try {
          const msg = JSON.parse(evt.data);
          if (msg.type === "agent_ready") {
            setStatus("agent_ready");
            setTranscript((p) => [...p, CONFIG.AGENT_READY_TEXT]);
          }
          if (msg.type === "transcript" && msg.text) {
            setTranscript((p) => [...p, msg.text]);
          }
        } catch {
          /* non-JSON frame */
        }
      };

      ws.onerror = () => {
        setStatus("error");
        setTranscript((p) => [...p, CONFIG.CONNECTION_FAILED_TEXT]);
        cleanup();
      };

      ws.onclose = () => {
        if (status !== "error") {
          setStatus("disconnected");
          setTranscript((p) => [...p, CONFIG.DISCONNECTED_TEXT]);
        }
        cleanup();
      };

      audioContextRef.current = new AudioContext();
    } catch {
      setStatus("error");
      setTranscript((p) => [...p, CONFIG.CONNECTION_FAILED_TEXT]);
      cleanup();
    }
  };

  const endCall = () => {
    setStatus("disconnected");
    setTranscript((p) => [...p, CONFIG.DISCONNECTED_TEXT]);
    cleanup();
  };

  const isActive =
    status === "connecting" ||
    status === "connected" ||
    status === "agent_ready";

  return (
    <>
      {/* Floating trigger button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full px-5 py-3.5 text-white shadow-2xl transition-all hover:scale-105 active:scale-95 pulse-warm"
        style={{ backgroundColor: CONFIG.PRIMARY_COLOR }}
        aria-label="Open voice assistant"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" y1="19" x2="12" y2="23" />
          <line x1="8" y1="23" x2="16" y2="23" />
        </svg>
        <span className="text-sm font-semibold tracking-wide font-body hidden sm:inline">
          {CONFIG.START_BUTTON_TEXT}
        </span>
        <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-[40px] items-center justify-center rounded-full px-1.5 text-[10px] font-bold text-white"
          style={{ backgroundColor: CONFIG.SUCCESS_COLOR }}>
          {CONFIG.BADGE_TEXT}
        </span>
      </button>

      {/* Panel */}
      {open && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => {
              if (!isActive) setOpen(false);
            }}
          />
          <div className="relative z-10 w-full max-w-md mx-4 mb-4 sm:mb-0 rounded-2xl overflow-hidden shadow-2xl bg-white">
            {/* Header */}
            <div
              className="px-6 py-5 text-white"
              style={{ backgroundColor: CONFIG.PRIMARY_COLOR }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold font-display">
                    {CONFIG.TITLE}
                  </h3>
                  <p className="text-sm opacity-80 mt-0.5">{CONFIG.SUBTITLE}</p>
                </div>
                <button
                  onClick={() => {
                    if (isActive) endCall();
                    setOpen(false);
                  }}
                  className="rounded-full p-2 hover:bg-white/20 transition"
                  aria-label="Close"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="px-6 py-6 space-y-4">
              {status === "idle" && (
                <p className="text-sm text-gray-600 text-center leading-relaxed">
                  {CONFIG.GREETING_TEXT}
                </p>
              )}

              {transcript.length > 0 && status !== "idle" && (
                <div className="max-h-48 overflow-y-auto space-y-2">
                  {transcript.map((line, i) => (
                    <p
                      key={i}
                      className="text-sm text-gray-700 bg-gray-50 rounded-lg px-3 py-2"
                    >
                      {line}
                    </p>
                  ))}
                </div>
              )}

              <p className="text-xs text-center text-gray-400 font-medium">
                {status === "idle" && CONFIG.STATUS_READY}
                {status === "connecting" && CONFIG.CONNECTING_TEXT}
                {status === "connected" && CONFIG.STATUS_CONNECTED}
                {status === "agent_ready" && CONFIG.AGENT_READY_TEXT}
                {status === "disconnected" && CONFIG.DISCONNECTED_TEXT}
                {status === "error" && CONFIG.CONNECTION_FAILED_TEXT}
              </p>

              <div className="flex justify-center pt-2">
                {!isActive ? (
                  <button
                    onClick={() => {
                      setTranscript([]);
                      startCall();
                    }}
                    className="rounded-full px-8 py-3 text-white font-semibold text-sm shadow-lg transition hover:brightness-110 active:scale-95"
                    style={{ backgroundColor: CONFIG.PRIMARY_COLOR }}
                  >
                    {CONFIG.START_BUTTON_TEXT}
                  </button>
                ) : (
                  <button
                    onClick={endCall}
                    className="rounded-full px-8 py-3 text-white font-semibold text-sm shadow-lg transition hover:brightness-110 active:scale-95"
                    style={{ backgroundColor: CONFIG.END_BUTTON_COLOR }}
                  >
                    {CONFIG.END_BUTTON_TEXT}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
