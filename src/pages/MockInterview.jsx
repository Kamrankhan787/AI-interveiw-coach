import { useState } from 'react';
import { Mic, Send, StopCircle, User, Bot, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function MockInterview() {
  const navigate = useNavigate();
  const [isRecording, setIsRecording] = useState(false);
  const [answer, setAnswer] = useState('');
  
  // Mock questions generated based on resume analysis
  const questions = [
    "Tell me about a time you had to optimize a slow-performing API endpoint in a production environment.",
    "Can you explain your experience using React to build scalable frontends?",
    "Describe a complex system architecture you designed. What were the trade-offs?",
    "Tell me about a time you had to learn a new technology quickly to meet a deadline.",
    "How do you handle disagreements within your engineering team regarding architectural decisions?"
  ];
  
  const [selectedQuestionIdx, setSelectedQuestionIdx] = useState(0);
  const currentQuestion = questions[selectedQuestionIdx];

  const handleSubmit = () => {
    navigate('/results');
  };

  return (
    <div className="max-w-4xl mx-auto h-[80vh] flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Technical Interview</h2>
          <p className="text-slate-400 text-sm">Select a question tailored to your resume</p>
        </div>
        
        {/* Question Selector */}
        <div className="relative min-w-[200px]">
          <select 
            value={selectedQuestionIdx}
            onChange={(e) => {
              setSelectedQuestionIdx(Number(e.target.value));
              setAnswer(''); // Reset answer when question changes
            }}
            className="appearance-none w-full bg-slate-800 border border-slate-700 text-white rounded-lg pl-4 pr-10 py-2 focus:outline-none focus:border-primary cursor-pointer text-sm font-medium"
          >
            {questions.map((q, idx) => (
              <option key={idx} value={idx}>Question {idx + 1}: {q.substring(0, 30)}...</option>
            ))}
          </select>
          <ChevronDown size={16} className="absolute right-3 top-3 text-slate-400 pointer-events-none" />
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 glass-panel p-6 flex flex-col gap-6 overflow-y-auto mb-6">
        
        {/* Agent Question */}
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
            <Bot size={20} className="text-primary" />
          </div>
          <div className="bg-slate-800 rounded-2xl rounded-tl-sm p-4 text-slate-200">
            <p>{currentQuestion}</p>
          </div>
        </div>

        {/* User Answer (if typed) */}
        {answer && (
          <div className="flex gap-4 flex-row-reverse">
            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center shrink-0">
              <User size={20} className="text-white" />
            </div>
            <div className="bg-primary/20 border border-primary/30 rounded-2xl rounded-tr-sm p-4 text-slate-200 max-w-[80%]">
              <p>{answer}</p>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="glass-panel p-4 flex items-end gap-3">
        <button 
          onClick={() => setIsRecording(!isRecording)}
          className={`p-4 rounded-xl shrink-0 transition-all ${
            isRecording 
              ? 'bg-red-500/20 text-red-500 hover:bg-red-500/30 animate-pulse' 
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
          }`}
          title={isRecording ? "Stop Recording" : "Start Recording"}
        >
          {isRecording ? <StopCircle size={24} /> : <Mic size={24} />}
        </button>
        
        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Type your answer or use the microphone..."
          className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 text-white placeholder:text-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none h-[58px]"
        />
        
        <button 
          onClick={handleSubmit}
          disabled={!answer.trim()}
          className="bg-primary disabled:opacity-50 hover:bg-primary/90 text-white p-4 rounded-xl shrink-0 transition-all"
          title="Submit Answer"
        >
          <Send size={24} />
        </button>
      </div>
    </div>
  );
}