import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Users, Shuffle, Trash2 } from 'lucide-react';

interface TeamSplitterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TeamSplitterModal({ isOpen, onClose }: TeamSplitterModalProps) {
  const [namesText, setNamesText] = useState("");
  const [numTeams, setNumTeams] = useState(2);
  const [teams, setTeams] = useState<string[][]>([]);

  const splitTeams = () => {
    const names = namesText
      .split("\n")
      .map(n => n.trim())
      .filter(n => n !== "");
    
    if (names.length === 0) return;

    // Shuffle names
    const shuffled = [...names].sort(() => Math.random() - 0.5);
    
    // Create empty teams
    const newTeams: string[][] = Array.from({ length: numTeams }, () => []);
    
    // Distribute names
    shuffled.forEach((name, index) => {
      newTeams[index % numTeams].push(name);
    });
    
    setTeams(newTeams);
  };

  const clearAll = () => {
    setNamesText("");
    setTeams([]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#535353]/50 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="relative w-full max-w-2xl bg-[#efefee] border-2 border-[#535353] shadow-[8px_8px_0_0_#535353] overflow-hidden flex flex-col max-h-[90dvh]"
          >
            {/* Header */}
            <div className="p-4 sm:p-5 border-b-2 border-[#535353] flex justify-between items-center bg-white">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#535353] text-white">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl md:text-2xl font-bold uppercase text-[#535353] tracking-tight">
                    Team Splitter
                  </h2>
                  <p className="text-[10px] sm:text-xs text-[#757575] uppercase tracking-widest">
                    Randomize players into teams
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 border-2 border-[#535353] bg-[#efefee] hover:bg-[#535353] hover:text-white transition-colors text-[#535353] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1 bg-[#efefee]">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-[#535353] mb-2">
                    Enter Names (one per line)
                  </label>
                  <textarea
                    value={namesText}
                    onChange={(e) => setNamesText(e.target.value)}
                    placeholder="Player 1&#10;Player 2&#10;Player 3..."
                    className="w-full h-32 bg-white border-2 border-[#535353] p-3 text-[#535353] placeholder:text-[#a3a3a3] focus:outline-none focus:bg-[#f7f7f6] transition-all resize-none font-mono text-sm shadow-[3px_3px_0_0_#535353]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-end gap-3 sm:gap-4">
                  <div className="flex-1">
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#535353] mb-2">
                      Number of Teams
                    </label>
                    <input
                      type="number"
                      min="2"
                      max="10"
                      value={numTeams}
                      onChange={(e) => setNumTeams(parseInt(e.target.value) || 2)}
                      className="w-full bg-white border-2 border-[#535353] px-4 py-2.5 text-[#535353] font-bold focus:outline-none shadow-[3px_3px_0_0_#535353]"
                    />
                  </div>
                  <button
                    onClick={splitTeams}
                    disabled={!namesText.trim()}
                    className="flex-1 bg-[#535353] text-white font-bold uppercase tracking-widest px-6 py-2.5 border-2 border-[#535353] shadow-[3px_3px_0_0_#2b2b2b] hover:bg-[#3f3f3f] active:translate-y-0.5 active:shadow-none transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Shuffle className="w-4 h-4" />
                    Split Teams
                  </button>
                </div>
              </div>

              {teams.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {teams.map((team, idx) => (
                    <div key={idx} className="bg-white border-2 border-[#535353] shadow-[4px_4px_0_0_#535353] p-4">
                      <h4 className="bg-[#535353] text-white font-bold uppercase tracking-wider px-2.5 py-1 mb-3 inline-block text-xs">
                        Team {idx + 1}
                      </h4>
                      <ul className="space-y-1.5">
                        {team.map((name, nIdx) => (
                          <li key={nIdx} className="text-sm text-[#535353] font-bold flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-[#535353]" />
                            {name}
                          </li>
                        ))}
                        {team.length === 0 && (
                          <li className="text-xs text-[#888888] italic">No players</li>
                        )}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 border-t-2 border-[#535353] bg-white flex justify-between items-center">
              <button
                onClick={clearAll}
                className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#535353] hover:bg-[#535353] hover:text-white border-2 border-[#535353] bg-[#efefee] px-3 py-1.5 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                Clear All
              </button>
              <button
                onClick={onClose}
                className="px-6 py-2 bg-[#535353] hover:bg-[#3f3f3f] text-white font-bold uppercase tracking-widest border-2 border-[#535353] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
