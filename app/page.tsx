'use client';

import React, { useState, Dispatch, SetStateAction } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, Gift, Image as ImageIcon, Music, 
  ChevronRight, Check, ArrowLeft, 
  Smartphone, Upload, Sparkles, X, LogOut, 
  LayoutDashboard
} from 'lucide-react';

// --- Type Definitions (แก้ Error: Unexpected any) ---
interface Quiz {
  question: string;
  options: string[];
  correctIndex: number;
}

interface ProjectData {
  partnerName: string;
  message: string;
  hasImage: boolean;
  quiz: Quiz;
}

interface EditorProps {
  projectData: ProjectData;
  setProjectData: Dispatch<SetStateAction<ProjectData>>;
  onPreview: () => void;
  onBack: () => void;
}

interface PreviewProps {
  data: ProjectData;
  onClose: () => void;
}

// --- Configuration ---
const THEME = {
  primary: 'bg-pink-500',
  text: 'text-pink-600',
  gradient: 'from-pink-100 via-white to-pink-50'
};

const DEFAULT_QUIZ: Quiz = {
  question: "เดทแรกของเราคือที่ไหน?",
  options: ["ร้านกาแฟ", "โรงเรียน", "สวนสาธารณะ", "ห้างสรรพสินค้า"],
  correctIndex: 0
};

// --- Animations ---
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } }
};

const heartBeat = {
  scale: [1, 1.2, 1],
  transition: { duration: 0.8, repeat: Infinity, repeatType: "reverse" as const }
};

// --- Components ---

// 1. Login Screen
const LoginScreen = ({ onLogin }: { onLogin: () => void }) => (
  <motion.div 
    className="flex flex-col h-screen bg-[#00C300] items-center justify-center p-6 relative overflow-hidden"
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
  >
    <motion.div 
      className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-sm text-center relative z-10"
      initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
    >
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <Smartphone className="text-[#06C755]" size={40} />
      </div>
      <h1 className="text-3xl font-extrabold text-gray-800 mb-2">LoveSurprise</h1>
      <p className="text-gray-500 text-sm mb-8">เข้าสู่ระบบผ่าน Line เพื่อเริ่มสร้างความประทับใจ</p>
      <button 
        onClick={onLogin}
        className="w-full bg-[#06C755] text-white font-bold py-3.5 px-4 rounded-xl shadow-lg flex items-center justify-center gap-3 hover:scale-105 transition-transform"
      >
        Login with LINE
      </button>
    </motion.div>
  </motion.div>
);

// 2. Dashboard
const Dashboard = ({ onNewProject, onLogout }: { onNewProject: () => void, onLogout: () => void }) => (
  <motion.div 
    className="flex flex-col h-screen bg-gray-50"
    variants={pageVariants} initial="initial" animate="animate" exit="exit"
  >
    <header className="bg-white px-6 py-5 shadow-sm flex justify-between items-center sticky top-0 z-10">
      <div className="flex items-center gap-2">
        <LayoutDashboard className="text-pink-500" size={24} />
        <h2 className="text-xl font-bold text-gray-800">My Projects</h2>
      </div>
      <button onClick={onLogout} className="p-2 bg-gray-100 rounded-full hover:bg-red-50 hover:text-red-500">
        <LogOut size={20} />
      </button>
    </header>
    <div className="flex-1 p-6 overflow-y-auto">
      <div 
        onClick={onNewProject}
        className="border-2 border-dashed border-pink-300 bg-pink-50/50 rounded-2xl h-40 flex flex-col items-center justify-center cursor-pointer hover:bg-pink-50 transition-colors shadow-sm"
      >
        <div className="bg-white p-4 rounded-full shadow-md mb-3">
          <Sparkles className="text-pink-500" size={28} />
        </div>
        <span className="text-pink-600 font-bold text-lg">สร้างโปรเจกต์ใหม่</span>
      </div>
    </div>
  </motion.div>
);

// 3. Editor (แก้ Type ให้ถูกต้องตาม Strict Mode)
const Editor = ({ projectData, setProjectData, onPreview, onBack }: EditorProps) => {
  const [activeTab, setActiveTab] = useState('content');
  const [isCompressing, setIsCompressing] = useState(false);

  const handleImageUpload = () => {
    setIsCompressing(true);
    setTimeout(() => { setIsCompressing(false); setProjectData({ ...projectData, hasImage: true }); }, 1500);
  };

  return (
    <motion.div className="flex flex-col h-screen bg-gray-50" variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <div className="bg-white px-4 py-3 shadow-sm flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-2">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full"><ArrowLeft size={20}/></button>
          <span className="font-bold text-gray-800 text-lg">Editor</span>
        </div>
        <button onClick={onPreview} className="bg-gray-900 text-white px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2">
          <Smartphone size={14} /> Preview
        </button>
      </div>

      <div className="flex p-1.5 mx-4 mt-4 bg-white rounded-xl border border-gray-100 shadow-sm">
        {['content', 'quiz'].map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 py-2.5 text-sm font-bold rounded-lg ${activeTab === tab ? 'bg-pink-100 text-pink-600' : 'text-gray-400'}`}>
            {tab === 'content' ? 'เนื้อหา' : 'เกมทายใจ'}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-24 space-y-4">
        {activeTab === 'content' ? (
          <>
            <div className="bg-white p-5 rounded-2xl border border-gray-100 space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase mb-1 block">ชื่อแฟน</label>
                <input type="text" value={projectData.partnerName} onChange={(e) => setProjectData({...projectData, partnerName: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none"/>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase mb-1 block">ข้อความ</label>
                <textarea rows={4} value={projectData.message} onChange={(e) => setProjectData({...projectData, message: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none"/>
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-gray-100">
              <label className="text-xs font-bold text-gray-400 uppercase mb-3 block">รูปภาพ</label>
              {!projectData.hasImage ? (
                <div onClick={handleImageUpload} className="border-2 border-dashed border-gray-300 rounded-xl h-36 flex flex-col items-center justify-center text-gray-400 cursor-pointer">
                  {isCompressing ? <span className="text-pink-500 animate-pulse">Optimizing...</span> : <><Upload size={24} className="mb-2"/><span>Upload Image</span></>}
                </div>
              ) : (
                <div className="h-36 bg-gray-100 rounded-xl flex items-center justify-center relative">
                  <span className="text-green-600 font-bold flex gap-2"><Check/> Uploaded</span>
                  <button onClick={() => setProjectData({...projectData, hasImage: false})} className="absolute top-2 right-2 bg-white p-1 rounded-full text-red-500"><X size={14}/></button>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="bg-white p-5 rounded-2xl border-l-4 border-yellow-400 space-y-5">
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase mb-2 block">คำถาม</label>
              <input type="text" value={projectData.quiz.question} onChange={(e) => setProjectData({...projectData, quiz: {...projectData.quiz, question: e.target.value}})} className="w-full bg-yellow-50 border border-yellow-100 rounded-xl px-4 py-3"/>
            </div>
            <div className="space-y-3">
              {projectData.quiz.options.map((opt, idx) => (
                <div key={idx} className={`flex items-center gap-3 p-1 rounded-xl border ${projectData.quiz.correctIndex === idx ? 'bg-green-50 border-green-200' : 'bg-white border-gray-100'}`}>
                  <button onClick={() => setProjectData({...projectData, quiz: {...projectData.quiz, correctIndex: idx}})} className={`w-10 h-10 rounded-full border-2 flex items-center justify-center ${projectData.quiz.correctIndex === idx ? 'bg-green-500 border-green-500 text-white' : 'border-gray-200'}`}><Check size={16}/></button>
                  <input type="text" value={opt} onChange={(e) => { const newOpts = [...projectData.quiz.options]; newOpts[idx] = e.target.value; setProjectData({...projectData, quiz: {...projectData.quiz, options: newOpts}}); }} className="flex-1 bg-transparent p-2 outline-none"/>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

// 4. Preview (แก้ Type และ Unescaped Quotes)
const Preview = ({ data, onClose }: PreviewProps) => {
  const [hasStarted, setHasStarted] = useState(false);
  const [step, setStep] = useState('welcome');
  
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-50 bg-black flex items-center justify-center">
      <div className="relative w-full h-full md:max-w-md md:h-[90vh] bg-white md:rounded-[2rem] overflow-hidden shadow-2xl">
        <div className="h-12 bg-[#2a2a2a] text-white flex items-center justify-between px-4 text-xs z-50 relative">
          <button onClick={onClose}>✕ Close</button>
          <span>lovesurprise.io</span>
          <span>●●●</span>
        </div>
        <div className={`w-full h-full relative overflow-y-auto bg-gradient-to-br ${THEME.gradient}`}>
          <AnimatePresence mode="wait">
            {!hasStarted ? (
              <motion.div key="overlay" onClick={() => setHasStarted(true)} className="absolute inset-0 z-40 bg-black/40 backdrop-blur-md flex flex-col items-center justify-center text-white cursor-pointer">
                <motion.div animate={heartBeat} className="bg-white/20 p-8 rounded-full mb-6 border border-white/30"><Gift size={64}/></motion.div>
                <h2 className="text-2xl font-bold">Tap to Open</h2>
              </motion.div>
            ) : (
              <div className="p-8 min-h-full flex flex-col items-center justify-center text-center">
                {step === 'welcome' && (
                  <motion.div key="welcome" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-full">
                    <div className="w-48 h-48 mx-auto bg-white shadow-xl rounded-full flex items-center justify-center mb-8 relative border-4 border-white">
                       {data.hasImage ? <div className="text-gray-400 font-bold">Image</div> : <Heart size={80} className="text-pink-400" fill="#f472b6" fillOpacity={0.2}/>}
                       <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-white p-3 rounded-full shadow-lg"><Sparkles size={24}/></div>
                    </div>
                    <h1 className="text-4xl font-extrabold text-gray-800 mb-3">For You</h1>
                    <h2 className="text-2xl text-pink-500 font-bold mb-8">{data.partnerName}</h2>
                    <button onClick={() => setStep('quiz')} className="bg-pink-500 text-white w-full py-4 rounded-2xl font-bold shadow-xl flex items-center justify-center gap-2 text-lg">เปิดของขวัญ <ChevronRight/></button>
                  </motion.div>
                )}
                {step === 'quiz' && (
                  <motion.div key="quiz" initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="w-full">
                    <div className="bg-white/80 backdrop-blur-lg p-8 rounded-[2rem] shadow-xl border border-white/50">
                      <span className="text-xs font-bold text-pink-500 bg-pink-100 px-3 py-1 rounded-full">SECURITY CHECK</span>
                      <h2 className="text-2xl font-bold text-gray-800 mt-4 mb-8">{data.quiz.question}</h2>
                      <div className="space-y-4">
                        {data.quiz.options.map((opt, idx) => (
                          <button key={idx} onClick={() => idx === data.quiz.correctIndex ? setStep('success') : alert('Wrong!')} className="w-full py-4 px-6 rounded-2xl bg-white shadow-sm text-gray-700 font-bold hover:bg-pink-50 text-left border border-transparent hover:border-pink-200 transition-all">{opt}</button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
                {step === 'success' && (
                  <motion.div key="success" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-full">
                     <div className="bg-white/90 backdrop-blur-xl p-8 rounded-[2.5rem] shadow-2xl border border-white relative overflow-hidden">
                        <motion.div animate={heartBeat}><Heart size={72} className="text-red-500 mx-auto mb-6" fill="#ef4444"/></motion.div>
                        <h2 className="text-3xl font-extrabold text-gray-800 mb-6">Surprise! 🎉</h2>
                        <div className="bg-pink-50/80 p-6 rounded-2xl text-gray-700 text-lg italic border border-pink-100 mb-8">&quot;{data.message}&quot;</div>
                        <div className="flex gap-3 justify-center">
                           <button className="p-4 bg-gray-100 rounded-2xl text-pink-500"><ImageIcon/></button>
                           <button className="p-4 bg-gray-100 rounded-2xl text-blue-500"><Music/></button>
                        </div>
                     </div>
                  </motion.div>
                )}
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

// --- Main App ---
export default function Home() {
  const [view, setView] = useState('login');
  const [projectData, setProjectData] = useState<ProjectData>({
    partnerName: 'ที่รัก',
    message: 'ขอบคุณที่อยู่ข้างกันนะ รักมากๆ ❤️',
    hasImage: false,
    quiz: DEFAULT_QUIZ
  });

  return (
    <main className="font-sans text-gray-900 min-h-screen bg-gray-100">
      <AnimatePresence mode="wait">
        {view === 'login' && <LoginScreen key="login" onLogin={() => setView('dashboard')} />}
        {view === 'dashboard' && <Dashboard key="dashboard" onNewProject={() => setView('editor')} onLogout={() => setView('login')} />}
        {view === 'editor' && <Editor key="editor" projectData={projectData} setProjectData={setProjectData} onPreview={() => setView('preview')} onBack={() => setView('dashboard')} />}
        {view === 'preview' && <Preview key="preview" data={projectData} onClose={() => setView('editor')} />}
      </AnimatePresence>
    </main>
  );
}