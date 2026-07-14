import React, { useState } from "react";
import { Languages, HelpCircle, ArrowRightLeft, Sparkles, Send, RefreshCw, Volume2 } from "lucide-react";

const COMMON_PRESETS = [
  {
    title: "Symptom translation (Assamese to English)",
    source: "Assamese",
    target: "English",
    text: "মোৰ যোৱা তিনিদিনৰ পৰা কাহত বুকুখন বিষাইছে আৰু কটা ঠাইখন পকিছে।",
    category: "symptoms"
  },
  {
    title: "Prescription translation (English to Bengali)",
    source: "English",
    target: "Bengali",
    text: "Take 1 Paracetamol tablet after food three times a day for fever, and keep the finger wound clean.",
    category: "prescription"
  },
  {
    title: "Preventive health guidance (English to Hindi)",
    source: "English",
    target: "Hindi",
    text: "Ensure you drink at least 4 liters of clean water during hot construction shifts to prevent dehydration.",
    category: "education"
  },
  {
    title: "Symptom description (Odia to Malayalam)",
    source: "Odia",
    target: "Malayalam",
    text: "ମୋତେ ଦୁଇ ଦିନ ହେଲା ପ୍ରବଳ ଜ୍ୱର ହେଉଛି, ମୁଣ୍ଡ ବିନ୍ଧୁଛି ଏବଂ କାମ କରିବାକୁ ବଳ ପାଉନି।",
    category: "symptoms"
  }
];

export default function TranslationHub() {
  const [sourceLang, setSourceLang] = useState("English");
  const [targetLang, setTargetLang] = useState("Bengali");
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSimulated, setIsSimulated] = useState(false);
  const [infoMessage, setInfoMessage] = useState("");

  const handleSwap = () => {
    const temp = sourceLang;
    setSourceLang(targetLang);
    setTargetLang(temp);
    setInputText(translatedText);
    setTranslatedText(inputText);
  };

  const handleTranslate = async (textToTranslate = inputText) => {
    if (!textToTranslate.trim()) return;
    setIsLoading(true);
    setInfoMessage("");
    try {
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          text: textToTranslate,
          sourceLang,
          targetLang,
          contextType: "medical_advice"
        })
      });
      const data = await response.json();
      if (data.error) {
        setTranslatedText(`Error: ${data.error}`);
      } else {
        setTranslatedText(data.translatedText);
        setIsSimulated(!!data.isSimulated);
        if (data.isSimulated && data.explanation) {
          setInfoMessage(data.explanation);
        }
      }
    } catch (err: any) {
      setTranslatedText(`Error communicating with server: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const applyPreset = (preset: typeof COMMON_PRESETS[0]) => {
    setSourceLang(preset.source);
    setTargetLang(preset.target);
    setInputText(preset.text);
    setTranslatedText("");
    setInfoMessage("");
    handleTranslate(preset.text);
  };

  const triggerTTS = () => {
    if (!translatedText) return;
    // Native HTML5 Speech Synthesis
    const utterance = new SpeechSynthesisUtterance(translatedText);
    const langCodeMap: { [key: string]: string } = {
      "Bengali": "bn-IN",
      "Hindi": "hi-IN",
      "Odia": "or-IN",
      "Assamese": "as-IN",
      "English": "en-IN",
      "Malayalam": "ml-IN"
    };
    utterance.lang = langCodeMap[targetLang] || "en-US";
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
      {/* Left side: Translator interface */}
      <div className="lg:col-span-2 space-y-4">
        <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800/80 shadow-xl space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center border border-teal-500/20 text-teal-400">
                <Languages className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-100">AI Multilingual Clinical Translator</h3>
                <p className="text-[10px] text-slate-400">Eliminating language-barrier risks in diagnostic consults.</p>
              </div>
            </div>
            
            {/* Status indicators */}
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Sparkles className="w-3 h-3" />
              <span>Gemini 2.5 Active</span>
            </span>
          </div>

          {/* Language Selectors Row */}
          <div className="flex items-center justify-between gap-3 bg-slate-950 p-2.5 rounded-xl border border-slate-800/60">
            <div className="flex-1">
              <label className="block text-[9px] uppercase tracking-wider text-slate-500 font-bold mb-1 pl-1">Source Language</label>
              <select
                value={sourceLang}
                onChange={(e) => setSourceLang(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-xs py-1.5 px-2 rounded-lg outline-none"
              >
                {["English", "Malayalam", "Bengali", "Hindi", "Assamese", "Odia"].map((lang) => (
                  <option key={lang} value={lang}>{lang}</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleSwap}
              className="p-2 mt-4 bg-slate-800 hover:bg-slate-700 text-teal-400 rounded-lg hover:text-teal-300 transition-all border border-slate-700/60 active:scale-90 shrink-0"
              title="Swap Languages"
            >
              <ArrowRightLeft className="w-4 h-4" />
            </button>

            <div className="flex-1">
              <label className="block text-[9px] uppercase tracking-wider text-slate-500 font-bold mb-1 pl-1">Target Language</label>
              <select
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-xs py-1.5 px-2 rounded-lg outline-none"
              >
                {["Bengali", "Hindi", "Assamese", "Odia", "Malayalam", "English"].map((lang) => (
                  <option key={lang} value={lang}>{lang}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Translation Dual-box */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Input Column */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold px-1">
                <span>{sourceLang.toUpperCase()} SCRIPT</span>
                <span>{inputText.length} chars</span>
              </div>
              <textarea
                rows={6}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={`Describe worker symptoms, or type physician recommendations in ${sourceLang}...`}
                className="w-full bg-slate-950 border border-slate-800/80 focus:border-teal-500/80 text-slate-200 rounded-xl p-3 text-xs outline-none resize-none transition-colors"
              />
            </div>

            {/* Output Column */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold px-1">
                <span>{targetLang.toUpperCase()} TRANSLATED PATIENT SCRIPT</span>
                <div className="flex gap-1">
                  {translatedText && (
                    <button
                      onClick={triggerTTS}
                      className="text-teal-400 hover:text-teal-300 font-medium flex items-center gap-0.5"
                      title="Listen"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Listen</span>
                    </button>
                  )}
                </div>
              </div>
              <div className="w-full h-[134px] md:h-[134px] bg-slate-950 border border-slate-800/80 rounded-xl p-3 text-xs text-slate-300 overflow-y-auto relative">
                {isLoading ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-950/80">
                    <RefreshCw className="w-5 h-5 text-teal-400 animate-spin" />
                  </div>
                ) : translatedText ? (
                  <p className="font-medium text-teal-300 leading-relaxed font-sans">{translatedText}</p>
                ) : (
                  <span className="text-slate-600 block italic pt-1">
                    AI Translation output will appear here. Powered by clinical phrasing models.
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex justify-between items-center pt-2">
            <button
              onClick={() => {
                setInputText("");
                setTranslatedText("");
                setInfoMessage("");
              }}
              className="text-[10px] font-bold text-slate-500 hover:text-slate-300 transition-colors"
            >
              Clear Fields
            </button>
            <button
              onClick={() => handleTranslate()}
              disabled={!inputText.trim() || isLoading}
              className="flex items-center gap-1.5 px-5 py-2 bg-teal-500 hover:bg-teal-400 disabled:opacity-40 text-slate-950 rounded-lg text-xs font-bold transition-all shadow-md shadow-teal-500/10 active:scale-95"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Translate Clinical Advice</span>
            </button>
          </div>
        </div>

        {/* Informational API Alert Banner if simulated */}
        {isSimulated && infoMessage && (
          <div className="bg-amber-950/15 border border-amber-500/20 rounded-xl p-3 flex gap-2.5 items-start">
            <HelpCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-[10.5px] text-slate-300 leading-relaxed">
              <span className="font-bold text-amber-300 block">Demonstration Fallback Active:</span>
              <span>{infoMessage}</span>
            </div>
          </div>
        )}
      </div>

      {/* Right side: Presets / Click-to-Test */}
      <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800/80 shadow-xl space-y-4">
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1">
            <span>Pre-Set Test Scenarios</span>
          </h4>
          <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">
            Select standard clinical scenarios to immediately verify bidirectional translation capabilities.
          </p>
        </div>

        <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
          {COMMON_PRESETS.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => applyPreset(preset)}
              className="w-full text-left bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700/60 p-3 rounded-xl transition-all group duration-150 flex flex-col gap-1 hover:shadow-md"
            >
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-teal-400 tracking-wide uppercase">
                  {preset.source} → {preset.target}
                </span>
                <span className={`text-[8px] font-mono tracking-wider uppercase px-1.5 py-0.5 rounded ${
                  preset.category === "symptoms"
                    ? "bg-rose-500/10 text-rose-400 border border-rose-500/15"
                    : preset.category === "prescription"
                    ? "bg-blue-500/10 text-blue-400 border border-blue-500/15"
                    : "bg-teal-500/10 text-teal-400 border border-teal-500/15"
                }`}>
                  {preset.category}
                </span>
              </div>
              <p className="text-[11px] font-bold text-slate-300 mt-1 line-clamp-1 group-hover:text-white">
                {preset.title}
              </p>
              <p className="text-[10px] text-slate-500 mt-0.5 line-clamp-2 italic">
                "{preset.text}"
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
