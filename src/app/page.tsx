import React from 'react';

const GlobeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const FilterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </svg>
);

const WalletIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4" />
    <path d="M4 6v12c0 1.1.9 2 2 2h14v-4" />
    <path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z" />
  </svg>
);

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const ClockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const InfoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

export default function Dashboard() {
  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-white">
      {/* Header */}
      <header className="bg-[#0a0f1e] text-white px-6 py-4 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full border border-blue-500/50 flex items-center justify-center text-blue-400">
            <GlobeIcon />
          </div>
          <h1 className="text-lg font-bold tracking-wide">资金调度指挥中心</h1>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 bg-[#ff4d4f] text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-[#ff7875] transition-all shadow-lg shadow-red-500/20">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
            <span>异常报表 (3)</span>
          </button>
          <button className="flex items-center gap-2 bg-white/10 border border-white/20 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-white/20 transition-all">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>每日报表</span>
          </button>
          <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center text-sm font-bold border border-white/20">
            A1
          </div>
        </div>
      </header>

      {/* Top Stats Bar */}
      <section className="bg-[#0a0f1e] text-white py-8 border-b border-white/5">
        <div className="container mx-auto grid grid-cols-3">
          <div className="flex flex-col items-center border-r border-white/10">
            <span className="text-gray-400 text-sm mb-3">上线渠道可用总资金</span>
            <span className="text-5xl font-bold tabular-nums">$32,500,000</span>
          </div>
          <div className="flex flex-col items-center border-r border-white/10">
            <span className="text-gray-400 text-sm mb-3">今日商户预计调度总额</span>
            <span className="text-5xl font-bold tabular-nums">$28,000,000</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-gray-400 text-sm mb-5">大盘供需健康度</span>
            <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 px-4 py-2 rounded-full">
              <div className="bg-emerald-500 text-white p-0.5 rounded-full">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <span className="font-bold text-sm">资金水位充足</span>
            </div>
          </div>
        </div>
      </section>

      {/* Sub-Nav / Merchant Section */}
      <section className="bg-[#f8faff] border-b border-slate-100 flex h-40">
        <div className="w-48 flex flex-col justify-center px-8 border-r border-slate-100">
          <div className="flex items-center gap-2 text-indigo-600 mb-4">
            <div className="w-6 h-6 bg-indigo-100 rounded flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
            </div>
            <span className="font-bold">商户看板</span>
          </div>
          <button className="border border-indigo-200 text-indigo-600 text-sm font-bold py-2 rounded-full hover:bg-indigo-50 transition-colors">
            + 新增商户
          </button>
        </div>
        
        <div className="flex-1 flex items-center px-8 gap-6">
          {/* Summary Card */}
          <div className="bg-[#5c5ce6] w-56 h-32 rounded-2xl p-5 text-white flex flex-col justify-between shadow-xl shadow-indigo-100 relative overflow-hidden group cursor-pointer hover:scale-105 transition-transform">
            <div className="flex flex-col items-center justify-center flex-1">
              <div className="mb-1 opacity-90">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18" />
                  <path d="M5 21V7l8-4v18" />
                  <path d="M13 21v-4h3v4" />
                  <path d="M13 7h3l2 2v12" />
                  <path d="M9 11h2" />
                  <path d="M9 15h2" />
                </svg>
              </div>
              <span className="text-xl font-black tracking-tight">全视角</span>
            </div>
            <div className="text-center text-[10px] font-black bg-white/20 py-1.5 rounded-full uppercase tracking-wider">
              待处理 8 笔
            </div>
          </div>

          {/* Alpha Card */}
          <div className="bg-white w-96 h-32 rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between relative">
            <div className="absolute top-4 right-4 text-slate-300">
              <InfoIcon />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">Alpha 游戏</h3>
              <p className="text-xs text-slate-400 mt-0.5">预计调度 $8,000,000</p>
            </div>
            
            <div className="space-y-2">
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="bg-indigo-500 h-full w-[31%] rounded-full"></div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-slate-500">已派发 $2,500,000</span>
                <span className="text-sm font-bold text-slate-800 tabular-nums">31%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden">
        {/* Left: Dispatch Pool */}
        <section className="flex-1 bg-[#fffaf5] flex flex-col p-8 border-r border-orange-100">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="text-[#f97316] font-bold text-xl">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="1" x2="12" y2="23" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-slate-800">订单派发池</h2>
              <span className="bg-[#ffedd5] text-[#f97316] px-2.5 py-0.5 rounded-full text-xs font-black">8 笔</span>
            </div>
            <div className="text-[#f97316] cursor-pointer opacity-70 hover:opacity-100 transition-opacity">
              <FilterIcon />
            </div>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
              <SearchIcon />
            </div>
            <input 
              type="text" 
              placeholder="搜索订单号、姓名、银行卡..." 
              className="w-full bg-white border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-orange-100 focus:border-orange-200 transition-all text-sm shadow-sm"
            />
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-all cursor-pointer group">
              <div className="flex justify-between items-start mb-5">
                <span className="text-xs font-black text-slate-400 tracking-wider">MO-A88310</span>
                <div className="flex items-center gap-1.5 bg-slate-50 text-slate-400 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-tight">
                  <ClockIcon />
                  <span>25m</span>
                </div>
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-4xl font-black text-slate-900 mb-3 tabular-nums tracking-tight">$50,000</div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-700">王大明</span>
                    <span className="text-blue-500 text-xs font-medium bg-blue-50 px-2 py-0.5 rounded">中国信托 | 822-***890</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-slate-50 rounded-xl border border-slate-100 group-hover:bg-slate-100 transition-colors"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Right: Resource Pool */}
        <section className="flex-[1.2] bg-[#f0f9ff] flex flex-col p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="text-blue-500">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <line x1="2" y1="10" x2="22" y2="10" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-slate-800">代理渠道资源池</h2>
            </div>
            <div className="relative w-72">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
                <SearchIcon />
              </div>
              <input 
                type="text" 
                placeholder="搜索代理..." 
                className="w-full bg-white border border-slate-200 rounded-full py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-200 transition-all text-sm shadow-sm"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 border border-slate-100 shadow-sm">
              <div className="flex items-center gap-6 mb-10">
                <div className="relative">
                  <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center border-4 border-white shadow-inner">
                  </div>
                  <div className="absolute bottom-1 right-1 w-5 h-5 bg-emerald-500 rounded-full border-4 border-white"></div>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl font-black text-slate-900 tracking-tight">张三</h3>
                      <div className="flex items-center gap-2 text-emerald-600 text-[10px] font-black uppercase tracking-widest mt-1.5">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                          <circle cx="12" cy="12" r="10" />
                        </svg>
                        <span>营业中</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1.5">代理可用总额</div>
                      <div className="text-5xl font-black text-blue-600 tabular-nums tracking-tighter">$5,500,000</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-100 flex items-center justify-between shadow-sm hover:border-blue-200 transition-colors cursor-pointer group">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100 group-hover:bg-blue-50 transition-colors">
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">A银行网银</h4>
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">网银</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1.5">可用余额</div>
                  <div className="text-3xl font-black text-slate-900 tabular-nums tracking-tight">$3,000,000</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

    </div>
  );
}
