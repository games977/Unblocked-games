import React, { useEffect, useState } from 'react';
import { Search, Folder, FileText, File, HardDrive, ShieldAlert, X } from 'lucide-react';

export const PanicOverlay = ({
  isActive,
  onDeactivate
}) => {
  const [escapePressCount, setEscapePressCount] = useState(0);

  useEffect(() => {
    let timer = null;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setEscapePressCount((prev) => {
          const next = prev + 1;
          if (next >= 2) {
            onDeactivate();
            return 0;
          }
          return next;
        });

        clearTimeout(timer);
        timer = setTimeout(() => {
          setEscapePressCount(0);
        }, 1000);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(timer);
    };
  }, [onDeactivate]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#f8f9fa] text-slate-800 font-sans flex flex-col select-none overflow-hidden animate-in fade-in duration-100">
      
      {/* Fake Google Drive Header */}
      <header className="h-16 border-b border-gray-200 px-4 flex items-center justify-between bg-white shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <HardDrive className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-normal text-gray-700">Drive</span>
          </div>

          <div className="hidden md:flex items-center ml-8 bg-gray-100 px-4 py-2 rounded-lg w-96 border border-transparent focus-within:bg-white focus-within:border-blue-500 focus-within:shadow-md transition-all">
            <Search className="w-5 h-5 text-gray-500 mr-3" />
            <input
              type="text"
              placeholder="Search in Drive"
              className="bg-transparent border-none outline-none text-sm text-gray-800 w-full"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-xs text-gray-500 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
            <span>Disguise Active • Press Esc twice to exit</span>
          </div>

          <button
            onClick={onDeactivate}
            className="p-1.5 hover:bg-gray-100 rounded-full text-gray-500"
            title="Exit Disguise"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Drive Interface Layout */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Sidebar */}
        <aside className="w-64 border-r border-gray-200 p-3 space-y-1 hidden sm:block bg-white text-sm">
          <button className="flex items-center gap-3 px-6 py-3 bg-white hover:shadow-md border border-gray-200 rounded-full text-gray-700 font-medium mb-4 shadow-sm transition-all">
            <span className="text-xl font-light text-blue-600">+</span>
            <span>New</span>
          </button>

          <div className="flex items-center gap-3 px-4 py-2 bg-blue-50 text-blue-700 rounded-r-full font-medium">
            <HardDrive className="w-4 h-4" />
            <span>My Drive</span>
          </div>

          <div className="flex items-center gap-3 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-r-full">
            <Folder className="w-4 h-4" />
            <span>Computers</span>
          </div>

          <div className="flex items-center gap-3 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-r-full">
            <FileText className="w-4 h-4" />
            <span>Shared with me</span>
          </div>
        </aside>

        {/* Drive File Grid Content */}
        <main className="flex-1 p-6 overflow-y-auto bg-white">
          <h2 className="text-lg font-medium text-gray-700 mb-4">My Drive &gt; School Projects</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            
            {/* Fake Document 1 */}
            <div className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all cursor-pointer flex flex-col gap-3 shadow-xs">
              <div className="flex items-center justify-between">
                <FileText className="w-6 h-6 text-blue-500" />
                <span className="text-xs text-gray-400">Edited 2h ago</span>
              </div>
              <span className="text-sm font-medium text-gray-800 truncate">AP History Research Essay.docx</span>
              <div className="h-16 bg-gray-100 rounded p-2 text-[10px] text-gray-400 overflow-hidden">
                The industrial revolution fundamentally altered demographic distribution across urban centers...
              </div>
            </div>

            {/* Fake Document 2 */}
            <div className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all cursor-pointer flex flex-col gap-3 shadow-xs">
              <div className="flex items-center justify-between">
                <File className="w-6 h-6 text-green-500" />
                <span className="text-xs text-gray-400">Edited Yesterday</span>
              </div>
              <span className="text-sm font-medium text-gray-800 truncate">Biology Lab Report Notes.xlsx</span>
              <div className="h-16 bg-gray-100 rounded p-2 text-[10px] text-gray-400 overflow-hidden">
                Sample A: 98.4% viability. Cellular respiration rate increased under ambient temperature variance...
              </div>
            </div>

            {/* Fake Document 3 */}
            <div className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all cursor-pointer flex flex-col gap-3 shadow-xs">
              <div className="flex items-center justify-between">
                <Folder className="w-6 h-6 text-amber-500 fill-amber-500/20" />
                <span className="text-xs text-gray-400">4 items</span>
              </div>
              <span className="text-sm font-medium text-gray-800 truncate">Math Homework - Calculus</span>
              <div className="h-16 bg-gray-100 rounded p-2 text-[10px] text-gray-400 overflow-hidden">
                Folder containing derivatives worksheets and practice problem answer keys.
              </div>
            </div>

            {/* Fake Document 4 */}
            <div className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all cursor-pointer flex flex-col gap-3 shadow-xs">
              <div className="flex items-center justify-between">
                <FileText className="w-6 h-6 text-yellow-500" />
                <span className="text-xs text-gray-400">Edited 3 days ago</span>
              </div>
              <span className="text-sm font-medium text-gray-800 truncate">English Literature Bibliography.pdf</span>
              <div className="h-16 bg-gray-100 rounded p-2 text-[10px] text-gray-400 overflow-hidden">
                Citations and annotated references for 19th-century American poetry analysis...
              </div>
            </div>

          </div>
        </main>

      </div>

    </div>
  );
};
