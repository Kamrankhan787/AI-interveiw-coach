import { useState, useRef } from 'react';
import { UploadCloud, File, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ResumeUpload() {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzedSkills, setAnalyzedSkills] = useState(null);
  const navigate = useNavigate();
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      setAnalyzedSkills(null); // reset if new file
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setAnalyzedSkills(null); // reset if new file
    }
  };

  const onButtonClick = () => {
    if (!isAnalyzing && !analyzedSkills) {
      inputRef.current.click();
    }
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    
    // Simulate API call to backend resume parser
    setTimeout(() => {
      setIsAnalyzing(false);
      // Mocking the skills extracted from the resume
      setAnalyzedSkills([
        "React & Modern JavaScript",
        "FastAPI / Backend Development",
        "System Architecture",
        "Agile Problem Solving"
      ]);
    }, 2000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Upload Your Resume</h2>
        <p className="text-slate-400">We'll analyze your background to pick out your strongest skills.</p>
      </div>

      <div 
        className={`glass-panel border-2 border-dashed p-12 text-center transition-all ${
          dragActive ? 'border-primary bg-primary/5' : 'border-slate-700 hover:border-slate-500'
        } ${(!isAnalyzing && !analyzedSkills) ? 'cursor-pointer' : 'cursor-default'}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={onButtonClick}
      >
        <input 
          ref={inputRef}
          type="file" 
          className="hidden" 
          onChange={handleChange}
          accept=".pdf,.docx"
        />

        {!file ? (
          <div className="flex flex-col items-center gap-4 pointer-events-none">
            <div className="bg-slate-800 p-4 rounded-full text-slate-400">
              <UploadCloud size={48} />
            </div>
            <div>
              <p className="text-lg text-white font-medium">Drag & drop your resume here</p>
              <p className="text-slate-500 text-sm mt-1">Or click to browse (Supports PDF, DOCX)</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4" onClick={(e) => e.stopPropagation()}>
            {isAnalyzing ? (
              <div className="flex flex-col items-center gap-4 text-primary">
                <Loader2 size={48} className="animate-spin" />
                <p className="text-white font-medium animate-pulse">Reading resume and extracting skills...</p>
              </div>
            ) : analyzedSkills ? (
              <div className="w-full text-left">
                <div className="flex items-center justify-center gap-2 text-green-400 mb-6">
                  <CheckCircle2 size={32} />
                  <h3 className="text-2xl font-bold text-white">Analysis Complete!</h3>
                </div>
                <p className="text-slate-300 mb-4 text-center">We found the following strong skills in <strong>{file.name}</strong>:</p>
                <div className="flex flex-wrap justify-center gap-3 mb-6">
                  {analyzedSkills.map((skill, idx) => (
                    <span key={idx} className="bg-slate-800 border border-slate-700 text-primary px-4 py-2 rounded-full font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <div className="bg-green-500/20 text-green-400 p-4 rounded-full">
                  <File size={48} />
                </div>
                <div className="flex items-center gap-2 text-white font-medium text-lg">
                  {file.name}
                </div>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setFile(null);
                    if(inputRef.current) inputRef.current.value = "";
                  }}
                  className="text-sm text-slate-400 hover:text-white underline mt-2"
                >
                  Remove and upload another
                </button>
              </>
            )}
          </div>
        )}
      </div>

      <div className="flex justify-end">
        {!analyzedSkills ? (
          <button 
            disabled={!file || isAnalyzing}
            onClick={handleAnalyze}
            className="bg-primary disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 text-white font-semibold py-3 px-8 rounded-xl transition-all flex items-center gap-2"
          >
            {isAnalyzing ? "Analyzing..." : "Analyze Resume"}
          </button>
        ) : (
          <button 
            onClick={() => navigate('/interview')}
            className="bg-green-600 hover:bg-green-500 text-white font-semibold py-3 px-8 rounded-xl transition-all flex items-center gap-2"
          >
            Start Personalized Interview <ArrowRight size={20} />
          </button>
        )}
      </div>
    </div>
  );
}