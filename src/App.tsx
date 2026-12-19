import {useCallback, useEffect, useRef, useState} from 'react';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {PromptLab} from './components/PromptLab';
import {Toast} from './components/Toast';
import {ToolsSection} from './components/ToolsSection';
import {
  AI_TOOLS,
  CHAT_LOG_STORAGE_KEY,
  PORTFOLIO_PROFILE,
  QUICK_PROMPTS,
  STARTER_MESSAGES,
  type AiToolId,
  type ChatMessage,
  type ToolbarModuleId,
} from './data/portfolioData';

function loadSavedChatLog(): ChatMessage[] {
  try {
    const raw = window.localStorage.getItem(CHAT_LOG_STORAGE_KEY);
    if (!raw) return STARTER_MESSAGES;
    const parsed = JSON.parse(raw);
    if (
      Array.isArray(parsed) &&
      parsed.length > 0 &&
      parsed.every(
        (item) =>
          item &&
          typeof item.id === 'string' &&
          typeof item.role === 'string' &&
          typeof item.text === 'string' &&
          typeof item.isAI === 'boolean',
      )
    ) {
      return parsed;
    }
  } catch {
    // Ignore storage read errors in restricted contexts
  }
  return STARTER_MESSAGES;
}

function createMessageId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export default function App() {
  const [selectedToolId, setSelectedToolId] = useState<AiToolId>('chatgpt');
  const [activeModuleId, setActiveModuleId] =
    useState<ToolbarModuleId>('sparkle');
  const [promptInput, setPromptInput] = useState<string>(
    PORTFOLIO_PROFILE.defaultPrompt,
  );
  const [chatLog, setChatLog] = useState<ChatMessage[]>(loadSavedChatLog);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>('');
  const [toastVisible, setToastVisible] = useState<boolean>(false);

  const toastTimerRef = useRef<number | null>(null);
  const replyTimerRef = useRef<number | null>(null);

  const selectedTool =
    AI_TOOLS.find((tool) => tool.id === selectedToolId) ?? AI_TOOLS[0];

  useEffect(() => {
    try {
      window.localStorage.setItem(CHAT_LOG_STORAGE_KEY, JSON.stringify(chatLog));
    } catch {
      // Ignore storage write errors
    }
  }, [chatLog]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2200);
  }, []);

  const copyText = useCallback(
    (text: string, label: string) => {
      const fallbackCopy = () => {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.className = 'fixed -left-[9999px] top-0 opacity-0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
          document.execCommand('copy');
          showToast(label);
        } catch {
          showToast('Copy failed — please select manually.');
        }
        document.body.removeChild(textarea);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => showToast(label))
          .catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
    },
    [showToast],
  );

  const handleCopyWhatsapp = useCallback(() => {
    copyText(
      PORTFOLIO_PROFILE.whatsappNumber,
      `WhatsApp number copied: ${PORTFOLIO_PROFILE.whatsappNumber}`,
    );
  }, [copyText]);

  const handleSelectTool = useCallback(
    (id: AiToolId, scrollToLab: boolean) => {
      const tool = AI_TOOLS.find((item) => item.id === id);
      if (!tool) return;
      setSelectedToolId(tool.id);
      setPromptInput(tool.prompt);
      showToast(`${tool.name} prompt loaded`);
      if (scrollToLab) {
        const lab = document.getElementById('prompt-lab');
        lab?.scrollIntoView({behavior: 'smooth', block: 'center'});
      }
    },
    [showToast],
  );

  const handleSelectQuickPrompt = useCallback(
    (prompt: string) => {
      setPromptInput(prompt);
      showToast('Quick prompt ready');
    },
    [showToast],
  );

  const handleCopyPrompt = useCallback(() => {
    const trimmed = promptInput.trim();
    if (!trimmed) {
      showToast('Type a prompt first!');
      return;
    }
    copyText(trimmed, 'Prompt copied to clipboard!');
  }, [copyText, promptInput, showToast]);

  const handleRunPrompt = useCallback(() => {
    const trimmed = promptInput.trim();
    if (!trimmed) {
      showToast('Please enter a prompt first.');
      return;
    }
    if (isRunning) return;

    const matchedTool = AI_TOOLS.find((tool) => tool.prompt === trimmed);
    const matchedQuick = QUICK_PROMPTS.find((item) => item.prompt === trimmed);

    let replyText: string;
    if (trimmed === PORTFOLIO_PROFILE.defaultPrompt) {
      replyText = PORTFOLIO_PROFILE.defaultPromptReply;
    } else if (matchedTool && matchedTool.id === selectedTool.id) {
      replyText = matchedTool.reply;
    } else if (matchedTool) {
      replyText = matchedTool.reply;
    } else if (matchedQuick) {
      replyText = matchedQuick.reply;
    } else {
      replyText = `Demo preview (${selectedTool.name}): Great prompt! Try refining it with a specific goal, audience, and output format for sharper results.`;
    }

    const userMsg: ChatMessage = {
      id: createMessageId('prompt'),
      role: 'Prompt',
      text: trimmed,
      isAI: false,
    };

    setChatLog((prev) => [...prev, userMsg]);
    setIsRunning(true);

    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
    }

    replyTimerRef.current = window.setTimeout(() => {
      const replyMsg: ChatMessage = {
        id: createMessageId('reply'),
        role: `${selectedTool.name} Demo`,
        text: replyText,
        isAI: true,
      };
      setChatLog((prev) => [...prev, replyMsg]);
      setIsRunning(false);
    }, 260);
  }, [isRunning, promptInput, selectedTool, showToast]);

  const handleClearLog = useCallback(() => {
    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }
    setIsRunning(false);
    setChatLog([
      {
        id: createMessageId('cleared'),
        role: PORTFOLIO_PROFILE.cohortTitle,
        text: 'Prompt log cleared. Pick any AI tool or run a new demo prompt!',
        isAI: true,
      },
    ]);
    showToast('Prompt log cleared');
  }, [showToast]);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="ambient-glow-top pointer-events-none fixed right-[-8%] top-[10%] z-0 h-[460px] w-[460px] rounded-full"
      />
      <div
        aria-hidden="true"
        className="ambient-glow-bottom pointer-events-none fixed bottom-[8%] left-[-8%] z-0 h-[440px] w-[440px] rounded-full"
      />

      <Navbar />

      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
        <HeroSection
          selectedToolId={selectedToolId}
          activeModuleId={activeModuleId}
          onSelectTool={handleSelectTool}
          onSelectModule={setActiveModuleId}
          onCopyWhatsapp={handleCopyWhatsapp}
        />

        <ToolsSection
          selectedToolId={selectedToolId}
          onSelectTool={handleSelectTool}
        />

        <PromptLab
          selectedTool={selectedTool}
          promptInput={promptInput}
          chatLog={chatLog}
          isRunning={isRunning}
          onPromptChange={setPromptInput}
          onSelectQuickPrompt={handleSelectQuickPrompt}
          onRunPrompt={handleRunPrompt}
          onCopyPrompt={handleCopyPrompt}
          onClearLog={handleClearLog}
        />

        <Footer onCopyWhatsapp={handleCopyWhatsapp} />
      </main>

      <Toast message={toastMessage} visible={toastVisible} />
    </div>
  );
}
