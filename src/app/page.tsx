import React from 'react';

export default function Dashboard() {
  return (
    <div className="min-h-screen flex flex-col font-sans antialiased text-slate-900 bg-[#F5F7FF]">
      {/* Header */}
      <header className="h-16 bg-[#0A0F1D] flex items-center justify-between px-6 shrink-0 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
              <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
          </div>
          <span className="text-white font-medium text-base">资金调度指挥中心</span>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 bg-[#F05252]/10 text-[#F05252] border border-[#F05252]/20 px-4 py-1.5 rounded-full text-sm font-medium hover:bg-[#F05252]/20 transition-all">
            <span className="w-4 h-4 flex items-center justify-center bg-transparent border border-[#F05252] text-[#F05252] rounded-full text-[10px] font-bold">?</span>
            异常报表 (2)
          </button>
          
          <button className="flex items-center gap-2 border border-gray-600 text-gray-300 px-4 py-1.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-all">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            每日报表
          </button>
          
          <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 font-bold text-xs">
            A1
          </div>
        </div>
      </header>

      {/* Hero Stats */}
      <div className="bg-[#0A0F1D] py-8 flex items-center text-white border-b border-gray-800">
        <div className="flex-1 text-center border-r border-gray-800">
          <p className="text-gray-400 text-[10px] font-medium uppercase tracking-widest mb-2">上线渠道可用总资金</p>
          <h2 className="text-4xl font-bold tracking-tight">$32,500,000</h2>
        </div>
        
        <div className="flex-1 text-center border-r border-gray-800">
          <p className="text-gray-400 text-[10px] font-medium uppercase tracking-widest mb-2">今日商户预计调度总额</p>
          <h2 className="text-4xl font-bold tracking-tight">$28,000,000</h2>
        </div>
        
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="flex items-center gap-4">
            <span className="text-gray-400 text-[10px] font-medium uppercase tracking-widest">大盘供需健康度</span>
            <div className="flex items-center gap-2 bg-[#059669]/10 text-[#10B981] border border-[#059669]/20 px-3 py-1 rounded-full text-xs font-medium">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              资金水位充足
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-44 bg-white border-r border-gray-100 flex flex-col p-4 gap-4">
          <div className="flex items-center gap-2 text-[#5850EC] font-medium px-2 py-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
            </svg>
            <span className="text-sm">商户看板</span>
          </div>
          
          <button className="flex items-center justify-center gap-1 border border-blue-100 text-[#5850EC] py-1.5 rounded-full text-xs font-medium hover:bg-blue-50 transition-all shadow-sm">
            <span className="text-base">+</span>
            新增商户
          </button>
        </aside>

        {/* Content */}
        <main className="flex-1 p-8 bg-[#F5F7FF] overflow-y-auto">
          <div className="flex gap-6">
            {/* View All Card (Purple) */}
            <div className="w-56 h-36 bg-[#5850EC] rounded-2xl p-5 text-white flex flex-col justify-between shadow-lg hover:shadow-indigo-500/20 transition-all cursor-pointer relative overflow-hidden group">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-white/20 rounded-lg">
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
                   </svg>
                </div>
                <h3 className="text-lg font-bold">全视角</h3>
              </div>
              
              <div className="bg-white/20 px-2 py-0.5 rounded text-[10px] font-bold w-fit tracking-tight">
                待处理 8 笔
              </div>
            </div>

            {/* Merchant Card (White) */}
            <div className="w-80 h-36 bg-white rounded-2xl p-5 flex flex-col shadow-sm border border-gray-50 hover:shadow-md transition-all cursor-pointer">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Alpha 遊戲</h3>
                  <p className="text-gray-400 text-[10px] font-medium">预计调度 $8,000,000</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#EBF1FF] flex items-center justify-center">
                   <div className="w-4 h-4 rounded-full bg-[#D6E4FF]"></div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
