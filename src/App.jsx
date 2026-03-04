import React, { useState, useEffect, useRef } from 'react';

import {

  Terminal, Folder, FileCode, MessageSquare, Sparkles,

  Copy, Check, ChevronRight, Monitor, Command, Box, Coffee,

  Save, Clipboard, RefreshCw, AlertCircle, Shield, DownloadCloud, ExternalLink, Smile,

  Square, CheckSquare, MousePointer2, Globe, Lock, UserCheck, XCircle, ChevronLeft, HardDrive, User, Loader2, Send

} from 'lucide-react';



// 模擬的 AI 回應資料

const mockAiResponse = {

  pip: "pip install customtkinter",

  code: `import customtkinter as ctk



def create_note():

    app = ctk.CTk()

    app.geometry("300x250")

    app.title("AI 便條紙")



    textbox = ctk.CTkTextbox(app, width=280, height=230, corner_radius=10)

    textbox.pack(padx=10, pady=10)

    textbox.insert("0.0", "在這裡寫下你的點子...")



    app.mainloop()



if __name__ == "__main__":

    create_note()`

};



export default function App() {

  const [activeTab, setActiveTab] = useState('basic-install');

  const [copiedStates, setCopiedStates] = useState({});

  const [resetKey, setResetKey] = useState(0);



  // --- Python 分頁狀態 ---

  const [isNoteFolderCreated, setIsNoteFolderCreated] = useState(false);

  const [isNotePySaved, setIsNotePySaved] = useState(false);

  const [isStep1Done, setIsStep1Done] = useState(false);

  const [isStep2Done, setIsStep2Done] = useState(false);

  const [mockCheck1, setMockCheck1] = useState(false);

  const [mockCheck2, setMockCheck2] = useState(false);



  // --- Gemini CLI 分頁狀態 ---

  // 1: 安裝, 2: 啟動, 3: Google驗證, 4: CMD Logo, 5: 找Hady_Tang, 6: 找.gemini, 7: 放檔案, 8: 點擊完成, 9: Vibe Coding啟動

  const [geminiStep, setGeminiStep] = useState(1);

  const [isGeminiTerminalOpen, setIsGeminiTerminalOpen] = useState(false);



  const handleResetAll = () => {

    setIsStep1Done(false);

    setIsStep2Done(false);

    setIsNoteFolderCreated(false);

    setIsNotePySaved(false);

    setMockCheck1(false);

    setMockCheck2(false);

    setGeminiStep(1);

    setIsGeminiTerminalOpen(false);

    setCopiedStates({});

    setResetKey(prev => prev + 1);

  };



  const handleCopy = (text, id) => {

    const textArea = document.createElement("textarea");

    textArea.value = text;

    document.body.appendChild(textArea);

    textArea.select();

    try {

      document.execCommand('copy');

      setCopiedStates({ ...copiedStates, [id]: true });

      setTimeout(() => {

        setCopiedStates({ ...copiedStates, [id]: false });

      }, 2000);

    } catch (err) {

      console.error('無法複製', err);

    }

    document.body.removeChild(textArea);

  };



  return (

    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-4 md:p-6 font-sans text-slate-800 text-sm md:text-base">

      <div className="max-w-5xl mx-auto space-y-8">



        {/* Header - 修改後的網頁名稱與 @Hady */}

        <header className="text-center space-y-4 pt-4 md:pt-8 pb-4 font-sans">

          <div className="inline-flex flex-col items-center justify-center p-4 bg-white rounded-3xl shadow-sm mb-2 border border-white/50 relative overflow-hidden group">

            <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="relative z-10 flex items-center mb-1">

              <Sparkles className="w-8 h-8 text-yellow-400 mr-2 animate-pulse" />

              <h1 className="text-2xl md:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 tracking-tight">

                Vibe Coding 魔法學院：AI 工具開發實戰

              </h1>

            </div>

            <div className="relative z-10 text-[10px] font-black tracking-[0.3em] text-slate-400 uppercase mt-1">

              Powered by <span className="text-indigo-500 font-black">@Hady</span>

            </div>

          </div>

        </header>



        {/* 導覽列 */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 items-stretch relative text-center font-sans">

          <div onClick={() => setActiveTab('basic-install')} className={`cursor-pointer rounded-2xl p-4 transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-center border-2 ${activeTab === 'basic-install' ? 'bg-white shadow-lg border-purple-300 ring-2 ring-purple-100 z-10' : 'bg-white/60 hover:bg-white shadow-sm border-transparent'}`}>

            <div className="flex items-center space-x-3 text-left">

              <div className={`shrink-0 p-2.5 rounded-xl ${activeTab === 'basic-install' ? 'bg-purple-100 text-purple-600' : 'bg-slate-100 text-slate-400'}`}>

                <Coffee className="w-6 h-6" />

              </div>

              <div>

                <h2 className="font-bold text-slate-800 text-sm md:text-base leading-tight">基礎課安裝</h2>

                <p className="text-slate-500 text-[11px] mt-0.5 font-medium italic">前置環境準備</p>

              </div>

            </div>

          </div>



          <div onClick={() => setActiveTab('python-ai')} className={`cursor-pointer rounded-2xl p-4 transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-center border-2 ${activeTab === 'python-ai' ? 'bg-white shadow-lg border-purple-300 ring-2 ring-purple-100 z-10' : 'bg-white/60 hover:bg-white shadow-sm border-transparent'}`}>

            <div className="flex items-center space-x-3 text-left">

              <div className={`shrink-0 p-2.5 rounded-xl ${activeTab === 'python-ai' ? 'bg-purple-100 text-purple-600' : 'bg-slate-100 text-slate-400'}`}>

                <Box className="w-6 h-6" />

              </div>

              <div>

                <h2 className="font-bold text-slate-800 text-sm md:text-base leading-tight">基礎 Python + AI</h2>

                <p className="text-slate-500 text-[11px] mt-0.5 font-medium italic">虛擬環境與腳本</p>

              </div>

            </div>

          </div>



          <div onClick={() => setActiveTab('gemini-cli')} className={`cursor-pointer rounded-2xl p-4 transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-center border-2 ${activeTab === 'gemini-cli' ? 'bg-white shadow-lg border-blue-300 ring-2 ring-blue-100 z-10' : 'bg-white/60 hover:bg-white shadow-sm border-transparent'}`}>

            <div className="flex items-center space-x-3 text-left">

              <div className={`shrink-0 p-2.5 rounded-xl ${activeTab === 'gemini-cli' ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'}`}>

                <Command className="w-6 h-6" />

              </div>

              <div>

                <h2 className="font-bold text-slate-800 text-sm md:text-base leading-tight">Gemini CLI</h2>

                <p className="text-slate-500 text-[11px] mt-0.5 font-medium italic">Vibe coding</p>

              </div>

            </div>

          </div>



          <div className="relative rounded-2xl p-4 transition-all duration-300 flex flex-col justify-center border-2 bg-white/60 shadow-sm border-transparent cursor-not-allowed opacity-70">

            <div className="absolute top-2 right-2 bg-pink-100 text-pink-600 text-[10px] font-bold px-2 py-0.5 rounded-full font-sans shadow-sm">即將推出</div>

            <div className="flex items-center space-x-3 text-left">

              <div className="shrink-0 p-2.5 rounded-xl bg-slate-100 text-slate-400"><Terminal className="w-6 h-6" /></div>

              <div>

                <h2 className="font-bold text-slate-800 text-sm md:text-base leading-tight">進階課安裝</h2>

                <p className="text-slate-500 text-[11px] mt-0.5 font-medium italic">進階開發配置</p>

              </div>

            </div>

          </div>

        </div>



        {/* -------------------- 1. 基礎課安裝 -------------------- */}

        {activeTab === 'basic-install' && (

          <div key={`basic-${resetKey}`} className="mt-8 space-y-6 animate-in fade-in duration-500 text-sm font-sans">

            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100">

              <h3 className="text-xl font-bold mb-6 flex items-center text-blue-700"><DownloadCloud className="w-6 h-6 mr-2 font-sans" /> 下載與安裝三劍客</h3>



              <div className="grid lg:grid-cols-1 gap-8">

                <div className="border-2 border-blue-100 rounded-3xl p-6 bg-blue-50/30 flex flex-col md:flex-row gap-8 items-start relative overflow-hidden">

                  <div className="flex-grow md:w-1/2 relative z-10">

                    <div className="flex items-center mb-4">

                      <div className="bg-blue-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3 shadow-sm">1</div>

                      <h4 className="font-bold text-slate-800 text-xl font-sans">Python (3.11.9)</h4>

                    </div>

                    <p className="text-slate-600 mb-6 leading-relaxed font-black">安裝過程請務必將 <strong className="text-red-500 border-b-2 border-red-200 animate-pulse font-sans">下方兩個選項打勾</strong>，接著按 Install Now。</p>

                    <a href="https://www.python.org/ftp/python/3.11.9/python-3.11.9-amd64.exe" target="_blank" rel="noreferrer" className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-2xl text-base transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-sans">

                      <DownloadCloud className="w-5 h-5 mr-2" /> 下載 Python 3.11.9

                    </a>

                  </div>

                  <div className="md:w-1/2 w-full relative z-10">

                    <div className="bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden font-sans max-w-[400px] mx-auto ring-1 ring-slate-100">

                      <div className="bg-slate-100 px-3 py-2 flex items-center justify-between border-b border-slate-200 text-[11px] font-sans">

                        <div className="flex items-center font-sans"><div className="w-4 h-4 mr-2 bg-blue-600 rounded-sm flex items-center justify-center text-[10px] text-white font-bold shadow-sm font-sans">P</div><span className="font-medium text-slate-600">Python 3.11.9 (64-bit) Setup</span></div>

                        <div className="flex space-x-2"><div className="w-3 h-0.5 bg-slate-400 mt-2"></div><div className="text-slate-400 font-bold cursor-pointer">✕</div></div>

                      </div>

                      <div className="p-6">

                        <h5 className="text-lg text-blue-800 font-medium mb-6 font-sans">Install Python 3.11.9</h5>

                        <div className="flex items-start p-3 border-2 border-transparent hover:bg-slate-50 cursor-default mb-4">

                          <div className="bg-blue-100 p-2 rounded-lg mr-4 shadow-sm"><Monitor className="w-8 h-8 text-blue-600" /></div>

                          <div><div className="text-blue-600 font-bold text-sm">Install Now</div><div className="text-[10px] text-slate-400 italic font-mono">C:\Users\Hady_Tang\AppData\Local\Programs...</div></div>

                        </div>

                        <div className="mt-10 pt-4 border-t border-slate-100 relative">

                          <div className="absolute -inset-2 border-2 border-dashed border-red-500 rounded-lg animate-pulse pointer-events-none"></div>

                          <div className="absolute -right-6 -top-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded shadow-md transform rotate-12 z-10 shadow-red-200 font-sans tracking-tight">這裡必勾！</div>

                          <div className="space-y-3 relative z-0">

                            <div onClick={() => setMockCheck1(!mockCheck1)} className="flex items-center space-x-2 cursor-pointer group">

                              {mockCheck1 ? <CheckSquare className="w-4 h-4 text-blue-600" /> : <Square className="w-4 h-4 text-slate-300 group-hover:text-blue-400 transition-colors" />}

                              <span className="text-[11px] text-slate-600 font-medium">Use admin privileges when installing py.exe</span>

                            </div>

                            <div onClick={() => setMockCheck2(!mockCheck2)} className="flex items-center space-x-2 cursor-pointer group font-black">

                              {mockCheck2 ? <CheckSquare className="w-4 h-4 text-blue-600" /> : <Square className="w-4 h-4 text-slate-300 group-hover:text-blue-400 transition-colors" />}

                              <span className="text-[11px] text-slate-800 font-black">Add python.exe to PATH</span>

                            </div>

                          </div>

                        </div>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </div>



            {/* Python 成功確認畫面 */}

            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100">

              <h3 className="text-xl font-bold mb-6 flex items-center text-slate-800 font-sans"><Terminal className="w-6 h-6 mr-2 text-slate-700 font-sans" /> 上面都裝完後，需確認Python有安裝成功</h3>

              <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 mb-8 flex items-center shadow-sm text-sm">

                 <div className="bg-indigo-500 text-white rounded-lg p-2 mr-4 shadow-md font-sans"><Terminal className="w-5 h-5 font-sans" /></div>

                 <p className="font-black text-indigo-900 text-lg leading-relaxed font-sans tracking-tight">對著 <span className="text-pink-600 bg-pink-100 px-2 py-0.5 rounded shadow-sm">任一資料夾</span>，按下右鍵，開啟終端機，指令: <span className="text-green-600 font-mono underline decoration-wavy underline-offset-4 font-black tracking-tighter italic">python</span></p>

              </div>

              <div className="grid lg:grid-cols-2 gap-8 mb-8 font-mono text-[11px]">

                <div className="flex flex-col group">

                  <div className="bg-slate-900 rounded-t-xl px-4 py-2 flex items-center justify-between border-b border-slate-700 shadow-lg">

                    <div className="flex items-center space-x-2">

                       <div className="w-3 h-3 bg-red-500 rounded-full"></div><div className="w-3 h-3 bg-yellow-500 rounded-full"></div><div className="w-3 h-3 bg-green-500 rounded-full"></div>

                       <span className="text-slate-400 text-[10px] font-mono ml-4 tracking-tighter italic font-sans uppercase">Powershell - python</span>

                    </div>

                  </div>

                  <div className="bg-slate-900 rounded-b-xl p-5 font-mono leading-relaxed shadow-2xl relative min-h-[220px] overflow-hidden border border-slate-800 border-t-0">

                    <div className="absolute -top-1 left-4 bg-green-500 text-white text-[10px] font-black px-3 py-0.5 rounded-b-lg shadow-md flex items-center z-10 font-sans"><Check className="w-3 h-3 mr-1" /> Python 啟動成功</div>

                    <div className="text-slate-300">C:\Users\Hady_Tang&gt; <span className="text-green-400 font-bold font-mono">python</span></div>

                    <div className="mt-4 space-y-1 text-slate-200">

                      <div>Python 3.11.9 (tags/v3.11.9:de54cf5, Mar  2 2024) [MSC v.1938 64 bit] on win32</div>

                      <div>Type "help", "copyright", "credits" or "license" for more information.</div>

                      <div className="flex items-center mt-3">

                        <span className="text-pink-500 font-black mr-2 font-mono">&gt;&gt;&gt;</span>

                        <span className="w-2 h-4 bg-white animate-pulse shadow-sm shadow-white/50"></span>

                      </div>

                    </div>

                  </div>

                  <div className="mt-4 bg-[#fefce8] text-yellow-800 text-sm font-black p-3 rounded-2xl text-center border-2 border-yellow-500 shadow-sm transform -rotate-1 ring-4 ring-yellow-50 font-sans">看到「&gt;&gt;&gt;」代表 Python 安裝成功！🎉</div>

                </div>

                <div className="flex flex-col opacity-80">

                  <div className="bg-slate-900 rounded-t-xl px-4 py-2 flex items-center justify-between border-b border-slate-700 shadow-lg font-mono">

                    <div className="flex items-center space-x-2">

                       <div className="w-3 h-3 bg-slate-600 rounded-full"></div><div className="w-3 h-3 bg-slate-600 rounded-full"></div><div className="w-3 h-3 bg-slate-600 rounded-full"></div>

                       <span className="text-slate-500 text-[10px] ml-4 font-sans italic uppercase">Windows PowerShell</span>

                    </div>

                  </div>

                  <div className="bg-slate-900 rounded-b-xl p-5 font-mono leading-relaxed shadow-lg relative min-h-[180px] border border-slate-800 border-t-0">

                    <div className="absolute -top-1 left-4 bg-red-500 text-white text-[10px] font-black px-3 py-0.5 rounded-b-lg shadow-md flex items-center z-10 font-sans"><AlertCircle className="w-3 h-3 mr-1" /> 未偵測到 Python</div>

                    <div className="text-slate-300">C:\Users\Hady_Tang&gt; <span className="text-green-400 font-mono">python</span></div>

                    <div className="mt-4 text-slate-500 italic font-mono border-l-2 border-slate-700 pl-3 leading-relaxed tracking-tighter">

                       'python' 不是內部或外部命令、<br/>

                       可執行的程式或批次檔。<br/>

                       ... (跳轉至 Microsoft Store)

                    </div>

                  </div>

                  <div className="mt-4 bg-red-50 text-red-800 text-sm font-black p-3 rounded-2xl text-center border-2 border-red-300 shadow-sm transform rotate-1 ring-4 ring-red-50 font-sans">若跳出商店，請確認「PATH」勾選</div>

                </div>

              </div>

            </div>

          </div>

        )}



        {/* -------------------- 2. 基礎 Python + AI -------------------- */}

        {activeTab === 'python-ai' && (

          <div key={`pyai-${resetKey}`} className="mt-8 animate-in fade-in duration-500 font-sans">

            <div className="flex justify-end mb-4 font-sans"><button onClick={handleResetAll} className="text-sm font-bold text-slate-500 hover:text-slate-700 bg-white hover:bg-slate-50 px-4 py-2 rounded-full transition-colors flex items-center shadow-sm border border-slate-200 active:scale-95"><RefreshCw className="w-4 h-4 mr-2 shadow-sm" /> 重新再來</button></div>

            <div className="grid lg:grid-cols-12 gap-6 items-start font-sans">

              <div className="lg:col-span-5 space-y-6 font-sans text-sm">

                <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">

                  <h3 className="text-xl font-bold mb-6 flex items-center text-indigo-700 font-sans font-black tracking-tight"><MessageSquare className="w-6 h-6 mr-2" /> 第一階段：向 AI 許願</h3>

                  <div className="space-y-6">

                    <div className="bg-indigo-50 rounded-2xl p-5 border border-indigo-100 relative shadow-inner">

                      <span className="absolute -top-3 left-4 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm font-sans">步驟 1</span>

                      <p className="text-slate-700 font-medium leading-relaxed italic tracking-tight uppercase">「你是資深 Python 專家，我現在要寫一個關於便條紙工具，請協助給我 PIP 指令 + Python 代碼。」</p>

                      <div className="mt-4 flex justify-between items-center font-sans font-black">

                        <button onClick={() => handleCopy("你是資深 Python 專家...", 'prompt')} className="text-indigo-500 hover:text-indigo-700 transition-colors flex items-center font-black bg-indigo-100 px-3 py-1.5 rounded-lg shadow-sm active:scale-95 font-sans tracking-tight">{copiedStates['prompt'] ? <Check className="w-4 h-4 mr-1 font-sans shadow-sm" /> : <Copy className="w-4 h-4 mr-1 font-sans" />} 複製</button>

                        <button onClick={() => setIsStep1Done(true)} disabled={isStep1Done} className={`font-black px-4 py-1.5 rounded-lg transition-all flex items-center active:scale-95 shadow-md ${isStep1Done ? 'bg-indigo-200 text-indigo-500 cursor-default shadow-inner' : 'bg-indigo-500 text-white hover:bg-indigo-600 shadow-md font-sans uppercase tracking-tighter'}`}>{isStep1Done ? '已發送' : '模擬發送給 AI'}{!isStep1Done && <ChevronRight className="w-4 h-4 ml-1" />}</button>

                      </div>

                    </div>

                    {isStep1Done && (

                      <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 relative animate-in fade-in slide-in-from-top-4 duration-500 text-xs font-mono shadow-sm">

                         <span className="absolute -top-3 left-4 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm font-sans uppercase font-black">步驟 2: AI 的回覆</span>

                         <div className="mt-4 space-y-4">

                            <div><p className="text-slate-500 font-bold mb-2 font-sans tracking-tight">1. PIP 指令:</p><code className="bg-slate-800 text-green-400 px-3 py-2 rounded-lg block border border-slate-700 shadow-inner font-mono tracking-tighter uppercase font-black">{mockAiResponse.pip}</code></div>

                            <div><p className="text-slate-500 font-bold mb-2 font-sans tracking-tight">2. Python 代碼:</p><div className="relative font-mono"><pre className="bg-slate-800 text-slate-200 p-3 rounded-xl overflow-x-auto border border-slate-700 shadow-inner leading-relaxed text-[11px] font-mono"><code>{mockAiResponse.code}</code></pre><button onClick={() => handleCopy(mockAiResponse.code, 'code')} className="absolute top-2 right-2 text-slate-400 hover:text-white bg-slate-700 p-1.5 rounded-md shadow-lg active:scale-95 border border-white/5">{copiedStates['code'] ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}</button></div></div>

                         </div>

                         <div className="mt-5 flex justify-end border-t border-slate-200 pt-4 font-sans"><button onClick={() => setIsStep2Done(true)} disabled={isStep2Done} className={`text-sm font-bold px-4 py-2 rounded-xl transition-all flex items-center active:scale-95 shadow-md ${isStep2Done ? 'bg-green-100 text-green-600 shadow-inner font-black' : 'bg-green-500 text-white hover:bg-green-600 shadow-md uppercase tracking-tight'}`}>{isStep2Done ? '已解鎖第二階段' : '我已了解，進入下一步'}{!isStep2Done && <ChevronRight className="w-4 h-4 ml-1" />}</button></div>

                      </div>

                    )}

                  </div>

                </div>

                <div className={`bg-white rounded-3xl p-6 shadow-sm border transition-all duration-500 relative overflow-hidden font-sans ${isStep2Done ? 'border-slate-100 shadow-md' : 'border-slate-200 opacity-60 grayscale-[30%] shadow-none'}`}>

                  {!isStep2Done && <div className="absolute inset-0 z-10 bg-white/40 backdrop-blur-[1px] flex flex-col justify-center items-center cursor-not-allowed"></div>}

                  <h3 className="text-xl font-bold mb-6 flex items-center text-pink-600 font-sans font-black tracking-tight"><Folder className="w-6 h-6 mr-2 font-sans" /> 第二階段：建立檔案與結構</h3>

                  <div className="grid sm:grid-cols-1 gap-6 font-sans">

                    <div className="bg-orange-50 rounded-2xl p-5 border border-orange-100 relative flex flex-col justify-center shadow-inner font-sans">

                      <span className="absolute -top-3 left-4 bg-orange-400 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm font-sans uppercase font-black">步驟 3</span>

                      <div className="flex items-center mb-2 mt-1 justify-between font-sans"><div className="flex items-center font-sans"><Folder className="w-6 h-6 text-orange-400 mr-3 shadow-inner font-sans" /><h4 className="font-bold text-orange-800 tracking-tight font-sans">建立 <code className="bg-white px-1.5 py-0.5 rounded text-orange-600 shadow-sm text-sm font-mono font-bold tracking-tighter">note</code> 資料夾</h4></div><button onClick={() => setIsNoteFolderCreated(true)} disabled={isNoteFolderCreated} className={`font-black px-4 py-1.5 rounded-lg transition-all shadow-sm active:scale-95 font-sans uppercase tracking-tight ${isNoteFolderCreated ? 'bg-green-100 text-green-700 shadow-inner' : 'bg-orange-400 text-white hover:bg-orange-500 shadow-md'}`}>{isNoteFolderCreated ? '已建立' : '點擊建立'}</button></div>

                    </div>

                    <InteractiveEditor mockCode={mockAiResponse.code} onSave={() => setIsNotePySaved(true)} onReset={() => setIsNotePySaved(false)} />

                  </div>

                </div>

              </div>

              <div className="lg:col-span-7 sticky top-6">

                <InteractiveTerminalSection

                  pipCommand={mockAiResponse.pip}

                  isNoteFolderCreated={isNoteFolderCreated}

                  isNotePySaved={isNotePySaved}

                  isStage2Done={isNoteFolderCreated && isNotePySaved}

                />

              </div>

            </div>

          </div>

        )}



        {/* -------------------- 3. Gemini CLI (重點改動區) -------------------- */}

        {activeTab === 'gemini-cli' && (

          <div key={`gemini-${resetKey}`} className="mt-8 animate-in fade-in duration-500 font-sans tracking-tight">

            <div className="flex justify-end mb-4 font-sans"><button onClick={handleResetAll} className="text-sm font-bold text-slate-500 hover:text-slate-700 bg-white hover:bg-slate-50 px-4 py-2 rounded-full transition-colors flex items-center shadow-sm border border-slate-200 active:scale-95 shadow-indigo-100"><RefreshCw className="w-4 h-4 mr-2 shadow-sm animate-spin-slow" /> 重新再來</button></div>



            <div className="grid lg:grid-cols-12 gap-6 items-start font-sans">

              <div className="lg:col-span-5 space-y-6 font-sans">

                <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 font-sans">

                  <h3 className="text-xl font-bold mb-6 flex items-center text-blue-700 font-sans font-black tracking-tight"><Shield className="w-6 h-6 mr-2 font-sans shadow-sm" /> 第一階段：安裝環境</h3>

                  <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100 relative shadow-inner font-sans">

                     <span className="absolute -top-3 left-4 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm font-sans uppercase font-black">步驟 1</span>

                     <div className="space-y-3 font-sans">

                        <p className="text-blue-900 leading-relaxed font-black font-sans tracking-tight">對 <span className="text-pink-600 bg-pink-100 px-2 py-0.5 rounded shadow-sm italic underline">任一資料夾空白處</span> 按下右鍵，<br/>選擇「在終端機開啟」</p>

                        <div className="relative font-mono"><code className="bg-slate-800 text-green-400 px-3 py-3 rounded-xl font-mono text-[11px] block border border-slate-700 shadow-inner tracking-tighter uppercase font-black">npm install -g @google/gemini-cli</code><button onClick={() => handleCopy("npm install -g @google/gemini-cli", 'npm')} className="absolute top-2 right-2 text-slate-400 bg-slate-700 p-1.5 rounded-md hover:text-white transition-colors shadow-lg active:scale-95 border border-white/10 font-sans">{copiedStates['npm'] ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}</button></div>

                        <button onClick={() => { setIsGeminiTerminalOpen(true); if(geminiStep === 1) setGeminiStep(2); }} className={`w-full py-2.5 rounded-xl font-black transition-all flex items-center justify-center shadow-md active:scale-95 tracking-tight font-sans uppercase ${isGeminiTerminalOpen ? 'bg-green-100 text-green-600 shadow-inner' : 'bg-blue-500 text-white hover:bg-blue-600 shadow-lg'}`}>{isGeminiTerminalOpen ? <><Check className="w-4 h-4 mr-2 font-sans"/> 已開啟並執行安裝</> : '模擬右鍵開啟終端機'}</button>

                     </div>

                  </div>

                </div>



                <div className={`bg-white rounded-3xl p-6 shadow-sm border transition-all duration-500 relative overflow-hidden font-sans ${geminiStep >= 2 ? 'border-slate-100 shadow-md' : 'border-slate-200 opacity-50 grayscale-[30%] shadow-none'}`}>

                   {geminiStep < 2 && <div className="absolute inset-0 z-10 bg-white/40 backdrop-blur-[1px] flex flex-col justify-center items-center cursor-not-allowed"></div>}

                   <h3 className="text-xl font-bold mb-6 flex items-center text-pink-600 font-sans font-black tracking-tight leading-none"><UserCheck className="w-6 h-6 mr-2 font-sans shadow-sm" /> 第二階段：驗證 Gemini</h3>

                   <div className="space-y-6 font-sans">

                      <div className="bg-pink-50 rounded-2xl p-4 border border-pink-100 relative shadow-inner font-sans">

                         <span className="absolute -top-3 left-4 bg-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm font-sans uppercase font-black">步驟 2</span>

                         <p className="text-pink-900 mb-3 mt-1 font-mono italic font-black leading-relaxed underline decoration-pink-300 decoration-2">指令：gemini</p>

                         <button onClick={() => setGeminiStep(3)} disabled={geminiStep >= 3} className={`w-full py-2.5 rounded-xl font-black transition-all shadow-md flex items-center justify-center active:scale-95 font-sans uppercase tracking-tight ${geminiStep >= 3 ? 'bg-green-500 text-white shadow-inner shadow-green-100' : 'bg-pink-500 text-white hover:bg-pink-600 shadow-lg ring-2 ring-pink-100'}`}>{geminiStep >= 3 ? <><Check className="w-4 h-4 mr-2 font-sans"/> 指令已執行，請完成瀏覽器驗證</> : '模擬啟動指令並驗證'}</button>

                      </div>

                      <div className={`bg-green-50 rounded-2xl p-4 border border-green-100 relative transition-all shadow-sm font-sans ${geminiStep >= 3 ? 'opacity-100' : 'opacity-40'}`}>

                         <span className="absolute -top-3 left-4 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm font-sans uppercase font-black">步驟 3</span>

                         <p className="text-[13px] font-bold text-green-900 mt-1 leading-relaxed text-center italic tracking-tight font-sans">請完成右側模擬瀏覽器的授權流程。<br/>結束後，終端機會呈現漸層 Logo 畫面。</p>

                      </div>

                   </div>

                </div>



                <div className={`bg-white rounded-3xl p-6 shadow-sm border transition-all duration-500 relative overflow-hidden font-sans ${geminiStep >= 5 ? 'border-slate-100 shadow-md' : 'border-slate-200 opacity-50 grayscale-[30%] shadow-none'}`}>

                   {geminiStep < 5 && <div className="absolute inset-0 z-10 bg-white/40 backdrop-blur-[1px] flex flex-col justify-center items-center cursor-not-allowed"></div>}

                   <h3 className="text-xl font-bold mb-6 flex items-center text-indigo-600 font-sans font-black tracking-tight leading-none"><MessageSquare className="w-6 h-6 mr-2 font-sans shadow-sm" /> 第三階段：放入系統提示詞</h3>

                   <div className="space-y-5 font-sans">

                      <div className="bg-indigo-50 rounded-2xl p-4 border border-indigo-100 relative shadow-inner font-sans">

                         <span className="absolute -top-3 left-4 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm font-sans uppercase font-black">步驟 4</span>

                         <div className="bg-white border-2 border-[#8b5a33] rounded-lg p-2 font-black text-[#5c3a21] shadow-sm mb-2 text-center tracking-tight leading-relaxed italic underline decoration-indigo-200 decoration-2 font-sans">找 C: &gt; 使用者 &gt; <span className="bg-yellow-100 px-1 font-black">Hady_Tang</span> (點擊進入)</div>

                         <button onClick={() => setGeminiStep(6)} disabled={geminiStep >= 6} className="w-full bg-indigo-500 text-white py-2 rounded-xl font-black hover:bg-indigo-600 shadow-md transition-all active:scale-95 disabled:bg-green-100 disabled:text-green-700 font-sans uppercase tracking-tight">{geminiStep >= 6 ? '已進入 Hady_Tang' : '模擬點擊進入'}</button>

                      </div>

                      <div className={`bg-indigo-50 rounded-2xl p-4 border border-indigo-100 relative transition-all shadow-inner font-sans ${geminiStep >= 6 ? 'opacity-100' : 'opacity-40'}`}>

                         <span className="absolute -top-3 left-4 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm font-sans uppercase font-black">步驟 5</span>

                         <div className="bg-white border-2 border-[#8b5a33] rounded-lg p-2 font-black text-[#5c3a21] shadow-sm mb-2 text-center font-mono italic underline decoration-indigo-200 decoration-2 tracking-tighter font-black uppercase">找到 .gemini 資料夾 (點擊進入)</div>

                         <button onClick={() => setGeminiStep(7)} disabled={geminiStep >= 7 || geminiStep < 6} className="w-full bg-indigo-500 text-white py-2 rounded-xl font-black hover:bg-indigo-600 shadow-md transition-all active:scale-95 disabled:bg-green-100 disabled:text-green-700 font-sans uppercase tracking-tight">{geminiStep >= 7 ? '已進入 .gemini' : '模擬進入 .gemini'}</button>

                      </div>

                      <div className={`bg-indigo-50 rounded-2xl p-4 border border-indigo-100 relative transition-all shadow-inner font-sans ${geminiStep >= 7 ? 'opacity-100' : 'opacity-40'}`}>

                         <span className="absolute -top-3 left-4 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm font-sans uppercase font-black font-sans">步驟 6</span>

                         <div className="bg-white border-2 border-[#8b5a33] rounded-lg p-3 font-bold text-[#5c3a21] shadow-sm space-y-3 text-center leading-relaxed">

                            <p className="italic font-black text-indigo-900 tracking-tighter uppercase decoration-double underline decoration-indigo-200 font-sans">將解壓後的 GEMINI.md & skills<br/>拖入 .gemini 資料夾</p>

                            <button onClick={() => setGeminiStep(8)} disabled={geminiStep >= 8 || geminiStep < 7} className={`w-full py-2.5 rounded-xl font-black transition-all shadow-md flex items-center justify-center active:scale-95 font-sans uppercase tracking-tight ${geminiStep >= 8 ? 'bg-green-50 text-green-700 shadow-inner border border-green-200' : 'bg-indigo-500 text-white hover:bg-indigo-600 shadow-lg ring-2 ring-indigo-100'}`}>{geminiStep >= 8 ? '✅ 配置大功告成' : '已經拉入 skills & Gemini.md'}</button>

                         </div>

                      </div>

                   </div>

                </div>



                {/* 第四階段 */}

                <div className={`bg-white rounded-3xl p-6 shadow-sm border transition-all duration-500 relative overflow-hidden font-sans ${geminiStep >= 8 ? 'border-slate-100 shadow-md' : 'border-slate-200 opacity-50 grayscale-[30%] shadow-none font-sans'}`}>

                   {geminiStep < 8 && <div className="absolute inset-0 z-10 bg-white/40 backdrop-blur-[1px] flex flex-col justify-center items-center cursor-not-allowed font-sans font-black"></div>}

                   <h3 className="text-xl font-bold mb-6 flex items-center text-emerald-600 font-sans font-black tracking-tight leading-none italic underline decoration-emerald-200 decoration-4 underline-offset-4"><Sparkles className="w-6 h-6 mr-2 font-sans shadow-sm shadow-emerald-200" /> 第四階段：Vibe Coding</h3>

                   <div className="space-y-4 font-bold text-slate-700 font-sans">

                      <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100 relative shadow-inner font-sans">

                         <span className="absolute -top-3 left-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm font-sans uppercase font-black">步驟 7</span>

                         <p className="leading-relaxed font-black tracking-tighter font-sans">對 <span className="bg-white px-2 rounded border shadow-sm text-emerald-700 font-sans font-black underline decoration-2">note資料夾</span> 空白處按右鍵，<br/>選擇「在終端中開啟」，指令：<span className="text-emerald-600 font-mono font-black underline underline-offset-4 decoration-emerald-300 uppercase tracking-widest italic">gemini</span></p>

                         <button onClick={() => setGeminiStep(9)} disabled={geminiStep >= 9} className="w-full mt-3 bg-emerald-600 text-white py-3 rounded-xl hover:bg-emerald-700 transition-all shadow-lg font-black uppercase tracking-widest active:scale-95 ring-2 ring-emerald-100 shadow-emerald-200/50">啟動 Vibe Coding 魔法</button>

                      </div>

                      <div className={`bg-emerald-50 rounded-2xl p-4 border border-emerald-100 relative transition-all shadow-sm font-sans ${geminiStep >= 9 ? 'opacity-100 scale-100' : 'opacity-40 scale-95'}`}>

                         <span className="absolute -top-3 left-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm font-sans uppercase font-black">步驟 8</span>

                         <p className="leading-relaxed font-black text-emerald-800 text-center animate-pulse text-lg tracking-tighter italic font-sans decoration-wavy underline decoration-emerald-200 underline-offset-8">

                           現在，開始向 Gemini 許願吧！ ✨

                         </p>

                      </div>

                   </div>

                </div>

              </div>



              {/* 右側：展示區 (具備動態側欄與打字機邏輯) */}

              <div className="lg:col-span-7 sticky top-6">

                <GeminiInteractiveDisplay currentStep={geminiStep} isOpen={isGeminiTerminalOpen} onStepComplete={(step) => setGeminiStep(step)} />

              </div>

            </div>

          </div>

        )}

      </div>

    </div>

  );

}



// -------------------- 子元件：編輯器 --------------------

function InteractiveEditor({ mockCode, onSave, onReset }) {

  const [editorStep, setEditorStep] = useState(0);

  return (

    <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100 relative flex flex-col justify-center mt-2 shadow-inner">

      <span className="absolute -top-3 left-4 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm font-sans uppercase font-black tracking-tight">步驟 4</span>

      <div className="flex items-center mb-4 mt-1 font-sans"><FileCode className="w-6 h-6 text-blue-400 mr-3 shadow-sm" /><h4 className="font-bold text-blue-800 tracking-tight font-sans uppercase">開啟編輯器並存檔</h4></div>

      <div className="grid grid-cols-3 gap-2 mb-4 font-sans font-black tracking-tighter">

        <button onClick={() => setEditorStep(1)} disabled={editorStep >= 1} className={`py-2 px-1 rounded-lg text-[10px] md:text-xs flex flex-col items-center justify-center transition-all shadow-sm active:scale-95 ${editorStep >= 1 ? 'bg-blue-200 text-blue-700 opacity-50 shadow-inner border-blue-300' : 'bg-blue-500 text-white hover:bg-blue-600 shadow-md ring-1 ring-white/20'}`}><Monitor className="w-4 h-4 mb-1" /> 1. Kate</button>

        <button onClick={() => setEditorStep(2)} disabled={editorStep !== 1} className={`py-2 px-1 rounded-lg text-[10px] md:text-xs flex flex-col items-center justify-center transition-all shadow-sm active:scale-95 ${editorStep >= 2 ? 'bg-blue-200 opacity-50 shadow-inner border-blue-300' : (editorStep === 1 ? 'bg-blue-500 text-white ring-2 ring-blue-300 shadow-md animate-bounce ring-offset-2 ring-offset-blue-50' : 'bg-slate-200 text-slate-400 grayscale')}`}><Clipboard className="w-4 h-4 mb-1" /> 2. 貼上</button>

        <button onClick={() => { setEditorStep(3); onSave(); }} disabled={editorStep !== 2} className={`py-2 px-1 rounded-lg text-[10px] md:text-xs flex flex-col items-center justify-center transition-all shadow-sm active:scale-95 ${editorStep === 3 ? 'bg-green-500 text-white shadow-lg border-green-600 ring-2 ring-green-100' : (editorStep === 2 ? 'bg-blue-500 text-white ring-2 ring-blue-300 shadow-md ring-offset-2 ring-offset-blue-50' : 'bg-slate-200 text-slate-400 grayscale')}`}><Save className="w-4 h-4 mb-1" /> 3. 存檔</button>

      </div>

      <div className={`bg-white rounded-xl overflow-hidden shadow-2xl border border-slate-200 transition-all duration-500 flex flex-col ${editorStep === 0 ? 'h-0 opacity-0' : 'h-[160px] opacity-100 shadow-black/5'}`}>

        <div className="bg-slate-100 px-3 pt-2 flex items-end border-b shadow-sm"><div className="flex space-x-1 mr-4 pb-2"><div className="w-2 h-2 rounded-full bg-slate-300 shadow-inner"></div><div className="w-2 h-2 rounded-full bg-slate-300 shadow-inner"></div></div><div className="text-[10px] px-3 py-1 bg-white rounded-t font-mono border-b-2 border-blue-500 font-black italic text-blue-600 shadow-inner tracking-tighter">note.py</div></div>

        <div className="p-3 font-mono text-[10px] overflow-y-auto flex-grow shadow-inner bg-slate-50/30">{editorStep >= 2 ? <pre className="text-slate-700 leading-relaxed font-mono whitespace-pre-wrap">{mockAiResponse.code}</pre> : <span className="italic text-slate-400 animate-pulse font-mono tracking-tighter opacity-70 italic font-medium leading-relaxed uppercase">等待內容讀取中 ...</span>}</div>

      </div>

    </div>

  );

}



// -------------------- 子元件：基礎終端機 (恢復目錄結構與指令標註) --------------------

function InteractiveTerminalSection({ pipCommand, isNoteFolderCreated, isNotePySaved, isStage2Done }) {

  const [terminalLines, setTerminalLines] = useState(["Windows PowerShell", "Copyright (C) Microsoft Corporation. All rights reserved.", ""]);

  const [venvActive, setVenvActive] = useState(false);

  const [currentStep, setCurrentStep] = useState(5);

  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  const [showApp, setShowApp] = useState(false);

  const terminalRef = useRef(null);



  const runCommand = (step, command, outputLines, vActive = false) => {

    if (step !== currentStep) return;

    if (step === 5) { setIsTerminalOpen(true); setCurrentStep(6); return; }

    setTerminalLines(prev => [...prev, `D:\\Python\\note> ${command}`]);

    setTimeout(() => {

      if (outputLines) setTerminalLines(prev => [...prev, ...outputLines, ""]); else setTerminalLines(prev => [...prev, ""]);

      if (vActive) setVenvActive(true);

      setCurrentStep(step + 1);

      if (step === 9) setTimeout(() => setShowApp(true), 800);

    }, 600);

  };



  useEffect(() => {

    if (terminalRef.current) terminalRef.current.scrollTop = terminalRef.current.scrollHeight;

  }, [terminalLines]);



  return (

    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 overflow-hidden relative min-h-[480px] font-sans">

      <h3 className="text-xl font-bold mb-6 flex items-center text-slate-800 font-sans font-black tracking-tight"><Terminal className="w-6 h-6 mr-2 text-slate-700 font-sans" /> 第三階段：終端機魔法 (CMD)</h3>



      <div className="bg-slate-900 rounded-2xl shadow-inner border-4 border-slate-800 h-[300px] flex overflow-hidden relative mb-6 font-mono border-white/5">

        <div className="w-1/3 bg-slate-800/80 border-r border-slate-700 flex flex-col font-mono text-[11px] p-3 overflow-y-auto shadow-inner">

           <div className="text-slate-400 font-bold mb-3 border-b border-slate-700 pb-1 flex items-center font-sans tracking-widest opacity-60 italic font-black uppercase tracking-tighter"><HardDrive className="w-3 h-3 mr-1"/> D:\Python</div>

           {!isNoteFolderCreated ? (

             <div className="text-slate-500 italic text-[10px] animate-pulse font-sans tracking-tight font-medium">等待建立專案夾...</div>

           ) : (

             <div className="animate-in fade-in slide-in-from-left-2 duration-300">

               <div className="flex items-center text-slate-300 font-bold mb-2">

                 <Folder className="w-4 h-4 mr-2 text-orange-400 fill-orange-400/20 shadow-md font-sans" /> note

               </div>

               <div className="ml-4 space-y-2 border-l border-slate-700 pl-4 py-1">

                 {venvActive && (

                   <div className="flex items-center text-green-400 font-black animate-in zoom-in duration-500 drop-shadow-[0_0_8px_rgba(74,222,128,0.3)]">

                     <Folder className="w-4 h-4 mr-2 fill-green-400/10 font-sans" /> venv

                   </div>

                 )}

                 {isNotePySaved && (

                   <div className="flex items-center text-blue-300 font-black animate-in slide-in-from-left duration-300 drop-shadow-[0_0_8px_rgba(59,130,246,0.3)]">

                     <FileCode className="w-4 h-4 mr-2 font-sans" /> note.py

                   </div>

                 )}

               </div>

             </div>

           )}

        </div>



        <div className="w-2/3 flex flex-col">

          <div className="bg-slate-800 px-4 py-2 flex items-center space-x-2 border-b border-slate-700 shadow-md">

            <div className="w-3 h-3 rounded-full bg-red-500 shadow-inner"></div><div className="w-3 h-3 rounded-full bg-yellow-500 shadow-inner"></div><div className="w-3 h-3 rounded-full bg-green-500 shadow-inner"></div>

            <span className="text-[10px] text-slate-400 font-mono ml-4 font-black tracking-tight uppercase opacity-70 italic font-black uppercase">PowerShell</span>

          </div>

          <div ref={terminalRef} className="p-4 text-green-400 font-mono text-[11px] overflow-y-auto h-[280px] whitespace-pre-wrap leading-relaxed shadow-inner font-mono tracking-tight font-black uppercase font-black uppercase">

            {!isTerminalOpen ? <div className="absolute inset-0 flex items-center justify-center text-slate-600 italic text-[10px] font-sans tracking-tight font-medium opacity-80 italic font-black uppercase">請按下方按鈕開啟終端機...</div> :

            <>{terminalLines.map((l, i) => <div key={i}>{l}</div>)}<div className="flex"><span>{venvActive ? '(venv) ' : ''}D:\Python\note&gt; </span><span className="w-2 h-4 bg-green-400 ml-1 animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.5)] shadow-green-500"></span></div></>}

          </div>



          {showApp && (

            <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center animate-in zoom-in duration-500">

               <div className="bg-yellow-100 w-60 h-60 rounded-[2rem] shadow-2xl border-2 border-yellow-300 transform rotate-2 p-5 relative flex flex-col ring-8 ring-white/10 font-sans shadow-black/40">

                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-yellow-400/30 rounded-full shadow-inner border border-yellow-400/20 shadow-inner"></div>

                  <h4 className="text-center font-black text-yellow-900 mt-6 mb-3 text-sm italic font-sans tracking-tighter shadow-sm uppercase font-black font-sans uppercase">我的 AI 便條紙</h4>

                  <textarea className="w-full flex-grow bg-transparent border-none resize-none focus:ring-0 text-yellow-950 font-black text-[12px] leading-relaxed p-1 italic opacity-90 font-sans tracking-tight" placeholder="大功告成！你成功執行了第一個 Python 專案！🎉" readOnly></textarea>

                  <button onClick={() => setShowApp(false)} className="absolute -top-4 -right-4 bg-red-500 text-white rounded-full w-10 h-10 flex items-center justify-center shadow-2xl hover:bg-red-600 border-4 border-white transition-all transform hover:scale-110 active:scale-90 font-sans uppercase font-black font-sans shadow-red-500/30 uppercase tracking-tighter">✕</button>

               </div>

            </div>

          )}

        </div>

      </div>



      <div className="relative font-sans tracking-tighter">

        {!isStage2Done && <div className="absolute -inset-2 z-20 bg-white/70 backdrop-blur-[4px] flex items-center justify-center rounded-2xl font-black text-slate-900 shadow-inner border border-white/50 tracking-widest uppercase italic font-black shadow-black/5 uppercase">請先完成第二階段</div>}

        <div className="grid grid-cols-3 lg:grid-cols-5 gap-3 font-black uppercase text-[10px]">

          <StepButton step={5} currentStep={currentStep} title="步驟 5" desc="按右鍵 -> 在終端機開啟" onClick={() => runCommand(5)} buttonText="開啟" />

          <StepButton step={6} currentStep={currentStep} title="步驟 6" desc="指令：python -m venv venv" onClick={() => runCommand(6, "python -m venv venv", ["Creating virtual environment... Done."], false)} buttonText="執行" />

          <StepButton step={7} currentStep={currentStep} title="步驟 7" desc="指令：.\\venv\\Scripts\\Activate" onClick={() => runCommand(7, ".\\venv\\Scripts\\Activate", [], true)} buttonText="執行" />

          <StepButton step={8} currentStep={currentStep} title="步驟 8" desc={`指令：pip install 套件`} onClick={() => runCommand(8, pipCommand, ["Collecting customtkinter...", "Successfully installed!"], false)} buttonText="執行" />

          <StepButton step={9} currentStep={currentStep} title="步驟 9" desc="指令：python note.py" onClick={() => runCommand(9, "python note.py", ["Starting..."], false)} buttonText="執行" />

        </div>

      </div>

    </div>

  );

}



// -------------------- Gemini 展示邏輯元件 (核心動態更新) --------------------

function GeminiInteractiveDisplay({ currentStep, isOpen, onStepComplete }) {

  const [lines, setLines] = useState(["Windows PowerShell", "Copyright (C) Microsoft.", ""]);

  const [showAuthWindow, setShowAuthWindow] = useState(false);

  const [authState, setAuthState] = useState('login');

  const terminalRef = useRef(null);



  // Vibe Coding 特有動態狀態

  const fullPromptText = "我想要開發一款便條紙工具，用Python，請幫我於此專案資料夾建立.py，並告訴我建立虛擬環境/啟動虛擬環境/pip指令與開啟.py指令。";

  const [typedPrompt, setTypedPrompt] = useState("");

  const [isTypingDone, setIsTypingDone] = useState(false);

  const [showAppFile, setShowAppFile] = useState(false);



  useEffect(() => {

    if (terminalRef.current) terminalRef.current.scrollTop = terminalRef.current.scrollHeight;

  }, [lines, currentStep, typedPrompt]);



  // 打字機邏輯：逐字產出

  useEffect(() => {

    if (currentStep === 9) {

      setTypedPrompt("");

      setIsTypingDone(false);

      setShowAppFile(false);

      let index = 0;

      const interval = setInterval(() => {

        if (index < fullPromptText.length) {

          setTypedPrompt(fullPromptText.slice(0, index + 1));

          index++;

        } else {

          clearInterval(interval);

          setTimeout(() => {

            setIsTypingDone(true);

            // 當 Gemini 訊息快讀完時，讓檔案蹦出來

            setTimeout(() => setShowAppFile(true), 1200);

          }, 800);

        }

      }, 50);

      return () => clearInterval(interval);

    }

  }, [currentStep]);



  useEffect(() => {

    if (currentStep === 2) {

      setLines(prev => [...prev, "PS D:\\Python> npm install -g @google/gemini-cli", "changed 431 packages in 24s", "", "123 packages are looking for funding", ""]);

    }

    if (currentStep === 3) {

      setLines(prev => [...prev, "PS D:\\Python> gemini", "Please log in to your Google account via the browser...", ""]);

      setTimeout(() => { setShowAuthWindow(true); setAuthState('login'); }, 500);

    }

  }, [currentStep]);



  return (

    <div className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-slate-100 overflow-hidden relative min-h-[650px] transition-all font-sans ring-1 ring-white shadow-2xl">

       <h3 className="text-xl font-bold mb-6 flex items-center text-slate-800 font-sans tracking-tight leading-none uppercase font-black underline underline-offset-4 decoration-indigo-200 decoration-4">

         {(currentStep < 5 || currentStep === 4 || currentStep >= 9) ? <><Terminal className="w-6 h-6 mr-3 text-slate-700 font-sans shadow-sm" /> 終端機模擬器</> : <><Folder className="w-6 h-6 mr-3 text-indigo-600 font-sans shadow-sm" /> 虛擬檔案總管 (C:\)</>}

       </h3>



       {(currentStep < 5 || currentStep === 4 || currentStep >= 9) && (

         <div className="bg-slate-900 rounded-[2rem] shadow-[0_30px_60px_rgba(0,0,0,0.3)] border-4 border-slate-800 h-[520px] overflow-hidden relative font-mono shadow-black/40">

            <div className="bg-slate-800 px-5 py-2.5 flex items-center justify-between shadow-lg border-b border-white/5">

              <div className="flex items-center space-x-2.5">

                <div className="w-3.5 h-3.5 rounded-full bg-[#ff5f57] shadow-inner shadow-red-950"></div><div className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e] shadow-inner shadow-yellow-950"></div><div className="w-3.5 h-3.5 rounded-full bg-[#27c93f] shadow-inner shadow-green-950"></div>

                <span className="text-slate-400 text-[11px] ml-4 font-bold tracking-tighter uppercase font-black italic opacity-60">Terminal - {currentStep >= 9 ? 'GEMINI CLI VIBE MODE' : 'PowerShell'}</span>

              </div>

            </div>



            <div className={`flex h-[480px] ${currentStep >= 9 ? 'flex-row' : 'flex-col'}`}>

              {/* Vibe Coding 模式下的動態側欄 (重點改動) */}

              {currentStep >= 9 && (

                <div className="w-2/5 bg-slate-800/80 border-r border-white/5 p-4 text-[10px] text-slate-300 font-mono shadow-inner animate-in slide-in-from-left duration-700 shadow-black/20">

                   <div className="text-slate-500 font-black mb-4 border-b border-white/5 pb-2 tracking-widest flex items-center uppercase italic font-black shadow-sm opacity-50"><HardDrive className="w-3 h-3 mr-1" /> D:\Python</div>

                   <div className="flex items-center text-slate-100 font-black mb-3 italic tracking-tight"><Folder className="w-4 h-4 mr-2 text-orange-400 fill-orange-400/20 shadow-md shadow-orange-500/10" /> note資料夾</div>

                   <div className="ml-4 space-y-4 border-l border-white/5 pl-5 py-2">

                      <div className="flex items-center opacity-30 grayscale blur-[0.5px] scale-95 transition-all"><Folder className="w-4 h-4 mr-2 text-slate-500" /> venv環境</div>



                      {/* 當 Gemini 講完後，檔案動態跳出 */}

                      {showAppFile && (

                        <div className="flex items-center text-blue-400 font-black animate-in zoom-in duration-700 shadow-blue-500/20 relative group">

                           <div className="absolute -inset-2 bg-blue-500/30 rounded-xl blur-md animate-pulse"></div>

                           <FileCode className="w-4 h-4 mr-2 shadow-xl animate-bounce relative z-10" />

                           <span className="underline underline-offset-4 decoration-blue-500/50 decoration-2 relative z-10 italic font-black uppercase tracking-tighter">note_app.py</span>

                        </div>

                      )}

                   </div>

                   {showAppFile && (

                      <div className="mt-10 p-4 bg-blue-900/40 border border-blue-500/30 rounded-[1.5rem] text-[9px] text-blue-200 italic animate-in fade-in duration-1000 shadow-2xl leading-relaxed ring-1 ring-blue-400/20">

                         <Sparkles className="w-4 h-4 mb-2 text-yellow-400 animate-spin-slow shadow-sm" />

                         ✨ AI 魔杖揮動：已於 note 資料夾中成功建立 note_app.py！

                      </div>

                   )}

                </div>

              )}



              <div className={`${currentStep >= 9 ? 'w-3/5' : 'w-full'} p-5 text-green-400 text-[13px] h-full overflow-y-auto whitespace-pre-wrap relative leading-relaxed shadow-inner bg-black/40 font-mono tracking-tight`}>

                {!isOpen ? <div className="absolute inset-0 flex items-center justify-center text-slate-600 italic text-xs font-sans font-black uppercase tracking-widest italic opacity-60">等待開啟終端機介面 ...</div> : (

                  <>

                    {currentStep < 4 ? (

                      <>

                        {lines.map((l, i) => <div key={i} className="mb-0.5">{l}</div>)}

                        <div className="flex mt-1"><span>PS D:\Python&gt; </span><span className="w-2 h-4 bg-green-400 ml-1 animate-pulse shadow-green-500/30 shadow-lg"></span></div>

                      </>

                    ) : currentStep === 4 ? (

                      <div className="animate-in fade-in duration-1000 text-white bg-black h-full -m-5 p-6 flex flex-col font-mono shadow-inner">

                         <div className="text-slate-500 text-[10px] mb-3 font-bold italic font-mono uppercase tracking-widest leading-none opacity-60">Microsoft Windows [版本 10.0.22631.6199]</div>

                         <div className="mb-8 font-bold text-slate-400 italic">D:\Python&gt;<span className="text-green-400 font-mono font-black italic underline decoration-green-900">gemini</span></div>

                         <div className="text-5xl font-black tracking-tighter mb-6 flex items-center select-none font-sans drop-shadow-[0_0_15px_rgba(59,130,246,0.3)]">

                            <span className="text-blue-500 mr-2 animate-pulse font-mono">&gt;</span>

                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 uppercase italic">GEMINI</span>

                         </div>

                         <div className="space-y-1 text-slate-400 text-xs opacity-90 mb-8 italic leading-relaxed font-mono tracking-tighter border-l-2 border-white/5 pl-4 uppercase">

                            <p>Tips for getting started:</p>

                            <p>1. Ask questions, edit files, or run commands.</p>

                            <p>2. Be specific for the best results.</p>

                            <p>3. /help for more information.</p>

                         </div>

                         <div className="border-2 border-yellow-500/20 rounded-[1.5rem] p-4 text-yellow-200/70 text-[11px] mb-8 bg-yellow-500/5 shadow-inner leading-relaxed ring-1 ring-yellow-500/10 font-sans font-medium tracking-tight italic">

                            <AlertCircle className="w-3 h-3 inline mr-1 text-yellow-500 mb-0.5" /> You are running Gemini CLI in your home directory. It is recommended to run in a project-specific directory.

                         </div>

                         <div className="mt-auto border-t border-white/5 pt-6 flex flex-col items-center shadow-inner">

                            <p className="text-indigo-400 font-black mb-5 animate-bounce tracking-widest text-center shadow-indigo-500/10 font-sans uppercase italic text-lg decoration-double underline decoration-indigo-200/30">✨ 驗證成功！大 Logo 已現身 ✨</p>

                            <button onClick={() => onStepComplete(5)} className="bg-indigo-600 hover:bg-indigo-700 text-white px-12 py-3.5 rounded-[1.5rem] text-sm font-black shadow-2xl transition-all active:scale-90 ring-4 ring-indigo-400/20 uppercase tracking-widest font-sans border-b-4 border-indigo-800">開始配置提示詞環境</button>

                         </div>

                      </div>

                    ) : currentStep >= 9 ? (

                      <div className="animate-in fade-in zoom-in duration-700 text-white bg-black h-full flex flex-col p-2 font-mono">

                         <div className="text-slate-500 text-[9px] mb-6 font-black tracking-widest uppercase italic border-b border-white/5 pb-2 opacity-50">D:\PYTHON\NOTE - VIBE CODING MODE - @HADY</div>

                         <div className="space-y-8 text-slate-300 text-[13px] leading-relaxed mb-6 font-mono">

                            <div className="flex items-start">

                               <span className="text-indigo-400 font-black mr-2 shrink-0 border-b border-indigo-400/30 italic">ME:</span>

                               <p className="bg-indigo-900/40 p-4 rounded-[1.5rem] border border-indigo-500/30 shadow-inner italic leading-relaxed relative min-h-[60px] shadow-indigo-500/10 font-black">

                                  {typedPrompt}

                                  {!isTypingDone && <span className="w-2.5 h-5 bg-white ml-1.5 inline-block animate-pulse align-middle shadow-[0_0_10px_white]"></span>}

                               </p>

                            </div>



                            {isTypingDone && (

                              <div className="flex items-start animate-in slide-in-from-bottom duration-1000 delay-300">

                                 <span className="text-pink-400 font-black mr-2 shrink-0 border-b border-pink-400/30 italic font-black">GEMINI:</span>

                                 <div className="space-y-4 font-mono">

                                    <p className="text-indigo-100 font-black leading-relaxed tracking-tight italic">沒問題！我已經為你在目前資料夾建立了 <span className="bg-indigo-950 px-2 font-mono text-white rounded-lg border border-indigo-700 shadow-xl font-black italic underline decoration-indigo-400 decoration-4 underline-offset-4">note_app.py</span>。以下是環境配置步驟：</p>

                                    <div className="bg-slate-900/90 border border-white/10 rounded-[1.5rem] p-5 space-y-3 font-mono text-[12px] text-emerald-400 shadow-2xl ring-2 ring-emerald-500/10 shadow-black/80 font-black tracking-tight">

                                       <div className="text-slate-500 italic font-medium"># 1. 建立虛擬環境</div>

                                       <div className="font-black drop-shadow-[0_0_5px_rgba(74,222,128,0.5)] tracking-widest">&gt; python -m venv venv</div>

                                       <div className="text-slate-500 italic mt-3 font-medium"># 2. 啟動虛擬環境</div>

                                       <div className="font-black drop-shadow-[0_0_5px_rgba(74,222,128,0.5)] tracking-widest">&gt; .\venv\Scripts\Activate</div>

                                       <div className="text-slate-500 italic mt-3 font-medium"># 3. 安裝介面套件</div>

                                       <div className="font-black drop-shadow-[0_0_5px_rgba(74,222,128,0.5)] tracking-widest">&gt; pip install customtkinter</div>

                                       <div className="text-slate-500 italic mt-3 font-medium"># 4. 執行程式</div>

                                       <div className="font-black drop-shadow-[0_0_5px_rgba(74,222,128,0.5)] tracking-widest">&gt; python note_app.py</div>

                                    </div>

                                    <p className="text-indigo-300 italic font-black tracking-tight text-center animate-pulse mt-6 underline decoration-wavy underline-offset-[12px] decoration-indigo-500/60 uppercase text-[11px] leading-relaxed font-sans">✨ Vibe Coding 魔法已生效！請開始輸入指令打造你的專屬工具！</p>

                                 </div>

                              </div>

                            )}

                         </div>

                         <div className="mt-auto pt-6 border-t border-white/10">

                            <div className="bg-white/5 border-2 border-blue-500/30 rounded-[1.5rem] p-4 flex items-center shadow-[0_0_40px_rgba(59,130,246,0.2)] transition-all hover:bg-white/10 group cursor-text ring-1 ring-white/5">

                               <div className="bg-blue-600/20 p-2 rounded-xl mr-4 shadow-inner group-hover:scale-110 transition-transform border border-blue-500/20"><Send className="w-5 h-5 text-blue-500 drop-shadow-md" /></div>

                               <span className="text-slate-500 text-sm font-black italic opacity-80 uppercase tracking-tighter font-sans">大家可以開始打字，做自己想做的工具囉 ...</span>

                               <span className="w-1.5 h-6 bg-white ml-3 animate-pulse shadow-2xl shadow-white ring-2 ring-white/20"></span>

                            </div>

                         </div>

                      </div>

                    ) : null}

                  </>

                )}

              </div>

            </div>



            {/* Google 瀏覽器模擬 */}

            {showAuthWindow && currentStep === 3 && (

              <div className="absolute inset-0 z-30 bg-slate-500/50 backdrop-blur-md flex items-center justify-center p-4 animate-in zoom-in duration-300 font-sans shadow-black/50 shadow-2xl">

                  <div className="bg-white w-full max-w-[460px] min-h-[440px] rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col border border-slate-200 ring-1 ring-slate-100 shadow-black/40 font-sans scale-105">

                    <div className="bg-slate-50 px-6 py-4 border-b flex items-center justify-between text-[11px] text-slate-500 font-black tracking-tighter font-sans shadow-sm uppercase italic">

                        <div className="flex items-center space-x-2 font-sans"><Globe className="w-4 h-4 text-slate-400 font-sans" /><span className="font-sans opacity-70">accounts.google.com/auth/gemini-cli</span></div>

                        <div className="flex space-x-2"><div className="w-3 h-3 bg-slate-300 rounded-full shadow-inner"></div><div className="w-3 h-3 bg-slate-300 rounded-full shadow-inner"></div></div>

                    </div>

                    <div className="p-10 flex flex-col flex-grow font-sans">

                       {authState === 'login' && (

                          <div className="space-y-10 animate-in fade-in font-sans">

                             <div className="text-center space-y-4 font-sans tracking-tight">

                                <div className="w-16 h-16 bg-white border-2 border-slate-50 rounded-full shadow-xl flex items-center justify-center mx-auto mb-2 overflow-hidden shadow-inner ring-4 ring-slate-50/50 scale-110"><svg viewBox="0 0 24 24" className="w-10 h-10 font-sans"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg></div>

                                <h4 className="text-2xl font-black text-slate-800 tracking-tighter uppercase font-sans">登入 Google 帳號</h4>

                                <p className="text-sm text-slate-400 font-black tracking-widest font-sans italic opacity-60">以 Hady Tang 身分繼續執行</p>

                             </div>

                             <div onClick={() => { setAuthState('gemini-logo'); setTimeout(() => setAuthState('success'), 1200); }} className="flex items-center p-5 border-2 border-slate-100 rounded-3xl hover:bg-slate-50 cursor-pointer transition-all hover:shadow-2xl group ring-2 ring-slate-100/30 shadow-md active:scale-95 bg-white font-sans scale-105">

                                <div className="w-12 h-12 bg-gradient-to-br from-pink-100 to-pink-200 rounded-full flex items-center justify-center text-pink-600 font-black mr-5 group-hover:scale-110 transition-transform shadow-inner border-2 border-white font-sans uppercase italic text-lg shadow-pink-500/10">H</div>

                                <div className="flex-grow text-left font-sans">

                                   <p className="text-base font-black text-slate-800 leading-tight tracking-tight font-sans">Hady Tang</p>

                                   <p className="text-[12px] text-slate-400 font-black font-mono mt-1 tracking-tighter opacity-70 italic shadow-sm">hady.tang@corp.com</p>

                                </div>

                                <ChevronRight className="w-6 h-6 text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />

                             </div>

                             <p className="text-[11px] text-slate-400 text-center leading-relaxed font-black opacity-60 italic font-sans tracking-tight leading-relaxed">Google 會將您的名稱、電郵位址、語言偏好設定和個人資料相片分享給 Gemini Code Assist。</p>

                          </div>

                       )}

                       {authState === 'gemini-logo' && (

                          <div className="flex-grow flex flex-col items-center justify-center animate-in zoom-in duration-500 font-sans">

                             <div className="relative mb-14"><Sparkles className="w-28 h-28 text-blue-600 animate-bounce drop-shadow-2xl filter brightness-110 shadow-blue-500/20 shadow-2xl" /></div>

                             <h4 className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 mb-3 tracking-tighter uppercase italic shadow-sm">GEMINI</h4>

                             <div className="flex items-center space-x-3 text-slate-500 font-black text-xs italic tracking-[0.2em] font-sans uppercase"><Loader2 className="w-5 h-5 animate-spin text-blue-500 font-sans" /><span>正在同步安全登入 ...</span></div>

                          </div>

                       )}

                       {authState === 'success' && (

                          <div className="p-4 text-center space-y-10 animate-in zoom-in duration-500 flex flex-col items-center flex-grow justify-center font-sans">

                             <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center shadow-inner border border-blue-100 shadow-blue-200 shadow-2xl scale-110 ring-8 ring-blue-50/50"><UserCheck className="w-12 h-12 text-blue-600 shadow-sm" /></div>

                             <div className="space-y-4 text-center font-sans">

                                <h4 className="text-3xl font-black text-slate-800 tracking-tighter leading-none font-sans uppercase italic">現已取得帳戶授權</h4>

                                <div className="bg-green-50 text-green-700 px-6 py-2.5 rounded-full text-[12px] font-black inline-flex items-center shadow-sm border border-green-100 ring-2 ring-green-100 shadow-green-100 font-sans shadow-md uppercase italic"><Check className="w-5 h-5 mr-2" /> 驗證成功</div>

                             </div>

                             <button onClick={() => { setShowAuthWindow(false); onStepComplete(4); }} className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4.5 rounded-3xl text-sm transition-all shadow-2xl active:scale-95 ring-8 ring-blue-50 tracking-widest uppercase shadow-blue-200 border-b-4 border-blue-800 font-sans">返回終端機查看大 Logo</button>

                          </div>

                       )}

                    </div>

                  </div>

              </div>

            )}

         </div>

       )}



       {/* 階段 3：虛擬檔案總管 (連動路徑) */}

       {currentStep >= 5 && currentStep < 9 && (

         <div className="space-y-6 animate-in slide-in-from-right-4 duration-500 font-sans font-black">

            <div className="bg-red-50 border-4 border-dashed border-red-300 rounded-[2.5rem] p-7 flex flex-col items-center text-center shadow-2xl transform -rotate-1 relative overflow-hidden ring-8 ring-red-100/50 shadow-red-200/50">

               <div className="absolute top-0 right-0 p-3 opacity-10 animate-pulse"><AlertCircle className="w-16 h-16 text-red-500 font-black shadow-sm" /></div>

               <XCircle className="w-14 h-14 text-red-500 mb-3 drop-shadow-lg shadow-sm" />

               <h4 className="text-2xl font-black text-slate-800 mb-1 leading-none tracking-tighter underline underline-offset-4 decoration-4 decoration-red-200 uppercase tracking-widest italic font-black">此時，請全部關掉</h4>

               <p className="font-black text-red-600 italic text-lg decoration-wavy shadow-sm tracking-tight underline decoration-red-300 uppercase">我們需要放入系統提示詞檔</p>

            </div>

            <div className="bg-white border border-slate-300 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] overflow-hidden flex flex-col h-[380px] shadow-black/10 ring-1 ring-slate-100">

               <div className="bg-slate-50 border-b p-4 px-8 text-[11px] text-slate-600 flex items-center font-black shadow-sm tracking-tight font-sans italic opacity-80 uppercase tracking-widest leading-none">

                 <HardDrive className="w-4 h-4 mr-2 text-slate-400 font-sans shadow-sm" />

                 本機 &gt; OS (C:) &gt; 使用者 &gt; {currentStep === 5 ? '' : <span className="text-blue-600 mx-1 font-bold underline decoration-indigo-200 decoration-2 font-sans tracking-tight italic">Hady_Tang</span>} {currentStep >= 6 ? <> &gt; <span className="text-indigo-600 mx-1 font-mono font-bold underline decoration-indigo-200 decoration-2 font-mono tracking-tighter italic">.gemini</span></> : ''}

               </div>

               <div className="p-8 text-xs flex-grow overflow-y-auto font-sans tracking-tight font-black uppercase">

                  {currentStep === 5 && <div onClick={() => onStepComplete(6)} className="flex items-center p-6 hover:bg-blue-50 border-2 border-dashed border-blue-400 rounded-3xl animate-pulse cursor-pointer transition-all font-black text-blue-700 bg-blue-50/20 shadow-md shadow-blue-100 tracking-tight font-sans uppercase italic active:scale-95"><Folder className="w-10 h-10 text-yellow-500 fill-yellow-500/20 mr-5 shadow-sm" />Hady_Tang (點擊進入資料夾)</div>}

                  {currentStep === 6 && <div onClick={() => onStepComplete(7)} className="flex items-center p-6 hover:bg-indigo-50 border-2 border-dashed border-indigo-400 rounded-3xl animate-pulse cursor-pointer transition-all font-black text-indigo-800 bg-indigo-50/20 shadow-md font-mono shadow-indigo-100 tracking-tighter uppercase italic active:scale-95"><Folder className="w-10 h-10 text-indigo-500 fill-indigo-500/20 mr-5 shadow-sm shadow-indigo-100" />.gemini (點擊進入資料夾)</div>}

                  {currentStep >= 7 && (

                    <div className="space-y-6 text-center font-sans tracking-tight animate-in fade-in duration-700 font-black uppercase">

                       <div className="grid grid-cols-2 gap-8 text-center font-sans font-black">

                          <div className={`p-7 border-2 rounded-[2.5rem] flex flex-col items-center transition-all duration-700 shadow-sm font-sans font-black ${currentStep >= 8 ? 'bg-green-50 border-green-400 scale-105 shadow-xl ring-4 ring-green-100 font-sans shadow-green-100 border-green-600' : 'bg-slate-50 border-slate-200 opacity-60 font-sans grayscale'}`}>

                             <CheckSquare className="w-16 h-16 text-green-500 mb-3 shadow-sm font-sans" />

                             <span className="font-black text-slate-700 text-sm leading-tight text-center font-sans uppercase tracking-tighter italic">skills夾</span>

                          </div>

                          <div className={`p-7 border-2 rounded-[2.5rem] flex flex-col items-center transition-all duration-700 shadow-sm font-sans font-black ${currentStep >= 8 ? 'bg-green-50 border-green-400 scale-105 shadow-xl ring-4 ring-green-100 font-sans shadow-green-100 border-green-600' : 'bg-slate-50 border-slate-200 opacity-60 font-sans grayscale'}`}>

                             <CheckSquare className="w-16 h-16 text-green-500 mb-3 shadow-sm font-sans shadow-green-100" />

                             <span className="font-black text-slate-700 text-sm uppercase tracking-tighter font-sans uppercase italic">GEMINI.md</span>

                          </div>

                       </div>

                       {currentStep >= 8 && (

                        <div className="bg-indigo-600 text-white p-8 rounded-[2.5rem] text-center shadow-2xl animate-in zoom-in duration-500 border-b-8 border-indigo-800 ring-8 ring-indigo-200/50 shadow-indigo-200/50 relative overflow-hidden">

                           <div className="absolute -inset-10 bg-white/10 rounded-full blur-3xl animate-pulse"></div>

                           <Sparkles className="w-12 h-12 mx-auto mb-4 text-yellow-300 drop-shadow-md animate-spin-slow font-sans shadow-sm shadow-yellow-200" />

                           <p className="font-black text-2xl tracking-tighter leading-none mb-2 font-sans uppercase italic">配置成功！</p>

                           <p className="text-[12px] opacity-90 font-bold italic tracking-tighter italic leading-relaxed font-sans shadow-sm font-sans tracking-tight uppercase">提示詞環境已完全就緒，<br/>請點擊左側第四階段開始 Vibe Coding。</p>

                        </div>

                       )}

                    </div>

                  )}

               </div>

            </div>

         </div>

       )}

    </div>

  );

}



// -------------------- 步驟按鈕元件 --------------------

function StepButton({ step, currentStep, title, desc, onClick, buttonText, disabled }) {

  const isActive = currentStep === step && !disabled;

  const isPast = currentStep > step;

  return (

    <div className={`p-4 rounded-[1.5rem] border-2 transition-all duration-300 flex flex-col h-full shadow-sm active:scale-95 relative overflow-hidden ${isActive ? 'border-purple-400 bg-purple-50 shadow-xl scale-105 ring-4 ring-purple-100/50 z-10' : isPast ? 'border-green-200 bg-green-50/50 opacity-90 shadow-none' : 'border-slate-100 bg-slate-50 opacity-40 grayscale pointer-events-none'}`}>

      {isActive && <div className="absolute top-0 right-0 p-1.5"><Sparkles className="w-3 h-3 text-purple-400 animate-pulse" /></div>}

      <div className="flex-grow font-sans font-black tracking-tight">

        <h4 className={`font-black text-[12px] md:text-[13px] mb-1.5 leading-tight tracking-tight uppercase italic ${isActive ? 'text-purple-900 drop-shadow-sm' : 'text-slate-800'}`}>{title}{isPast && <Check className="w-4 h-4 inline ml-1.5 text-green-600 font-black shadow-sm shadow-green-500/20" />}</h4>

        <p className="text-[10px] text-slate-500 mb-4 h-10 overflow-hidden font-black leading-relaxed italic opacity-95 tracking-tighter font-sans">{desc}</p>

      </div>

      <button onClick={onClick} disabled={!isActive} className={`w-full py-2.5 rounded-xl text-[11px] font-black transition-all shadow-sm active:scale-95 font-sans uppercase tracking-widest ${isActive ? 'bg-purple-600 text-white hover:bg-purple-700 shadow-xl shadow-purple-500/20' : isPast ? 'bg-green-100 text-green-700 cursor-default shadow-inner' : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'}`}>{isPast ? '已完成' : buttonText}</button>

    </div>

  );

}
