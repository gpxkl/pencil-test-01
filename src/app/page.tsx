import React from 'react';

// --- Icons ---
const GlobeIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const FilterIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </svg>
);

const SearchIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const ClockIcon = ({ className = "w-3 h-3" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const BellIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const PlusIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

export default function FinancialDashboard() {
  return (
    <div className="flex flex-col h-screen bg-slate-50 text-slate-900 overflow-hidden">
      {/* Top Header */}
      <header className="h-16 bg-slate-900 text-white flex items-center justify-between px-6 shrink-0 z-20 shadow-lg">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-blue-600 rounded-lg">
            <GlobeIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">资金调度指挥中心</h1>
            <p className="text-[10px] text-slate-400 font-medium tracking-widest uppercase">Financial Dispatch Command Center</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
              <BellIcon />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-900"></span>
            </button>
            <div className="h-6 w-[1px] bg-slate-700"></div>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-red-500/10 text-red-400 border border-red-500/20 rounded-md text-sm font-semibold hover:bg-red-500/20 transition-all">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              异常报表 (3)
            </button>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold">Admin Manager</p>
              <p className="text-[10px] text-slate-400">A1 Section</p>
            </div>
            <div className="w-10 h-10 bg-gradient-to-br from-slate-700 to-slate-800 rounded-full border border-slate-600 flex items-center justify-center font-bold text-slate-200">
              AM
            </div>
          </div>
        </div>
      </header>

      {/* Stats Summary Bar */}
      <section className="bg-slate-900 border-t border-slate-800 px-6 py-6 shrink-0 shadow-inner">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">上线渠道可用总资金</span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-white tabular-nums">$32,500,000</span>
              <span className="text-xs font-bold text-emerald-400">+2.4%</span>
            </div>
          </div>
          <div className="flex flex-col gap-1 md:border-x md:border-slate-800 md:px-8">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">今日商户预计调度总额</span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-white tabular-nums">$28,000,000</span>
              <span className="text-xs font-bold text-slate-500">Fixed</span>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">大盘供需健康度</span>
            <div className="flex items-center gap-3 mt-1">
              <div className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-xs font-bold flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                资金水位充足
              </div>
              <div className="text-[10px] text-slate-500 font-medium">Updated 2m ago</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Layout Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Merchant Carousel / Sub-nav */}
        <section className="h-44 bg-white border-b border-slate-200 flex shrink-0 shadow-sm z-10">
          <div className="w-48 border-r border-slate-100 p-6 flex flex-col justify-between shrink-0">
            <div>
              <div className="flex items-center gap-2 text-slate-900 mb-1">
                <span className="text-blue-600 font-black text-lg">■</span>
                <span className="font-bold text-sm tracking-tight">商户看板</span>
              </div>
              <p className="text-[10px] text-slate-400 font-bold tracking-wide">MERCHANT VIEW</p>
            </div>
            <button className="flex items-center justify-center gap-2 w-full py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors">
              <PlusIcon className="w-3.5 h-3.5" />
              新增商户
            </button>
          </div>

          <div className="flex-1 overflow-x-auto scrollbar-thin flex items-center p-6 gap-6">
            {/* Active Merchant Card */}
            <div className="flex-none w-64 h-full bg-blue-600 rounded-xl p-5 text-white flex flex-col justify-between shadow-lg shadow-blue-500/20 relative overflow-hidden group cursor-pointer transition-transform hover:-translate-y-1">
              <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform">
                <GlobeIcon className="w-24 h-24" />
              </div>
              <div className="flex items-center justify-between">
                <div className="bg-white/20 p-2 rounded-lg">
                  <GlobeIcon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-black bg-emerald-400 text-emerald-950 px-2 py-0.5 rounded-full uppercase">Current</span>
              </div>
              <div>
                <h3 className="text-xl font-black tracking-tight mb-1">全视角</h3>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold opacity-80 uppercase tracking-widest">待处理 8 笔</span>
                </div>
              </div>
            </div>

            {/* Other Merchant Card */}
            <div className="flex-none w-72 h-full bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between card-hover cursor-pointer relative">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-base font-bold text-slate-900 tracking-tight">Alpha 游戏</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Expected: $8,000,000</p>
                </div>
                <button className="p-1 text-slate-300 hover:text-slate-500">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="1" /><circle cx="12" cy="5" r="1" /><circle cx="12" cy="19" r="1" /></svg>
                </button>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-end mb-1">
                  <span className="text-xs font-bold text-slate-600">已派发 $2,500,000</span>
                  <span className="text-sm font-black text-slate-900 tabular-nums">31%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="bg-blue-600 h-full w-[31%] rounded-full shadow-inner"></div>
                </div>
              </div>
            </div>
            
            {/* Another Merchant Card Placeholder */}
            <div className="flex-none w-72 h-full bg-slate-50 border border-dashed border-slate-300 rounded-xl p-5 flex flex-col items-center justify-center text-slate-400 hover:text-slate-500 hover:border-slate-400 transition-all cursor-pointer">
              <PlusIcon className="w-6 h-6 mb-2" />
              <span className="text-xs font-bold uppercase tracking-widest">Add Merchant</span>
            </div>
          </div>
        </section>

        {/* Content Columns */}
        <main className="flex-1 flex overflow-hidden">
          {/* Left Column: Order Pool */}
          <section className="w-[420px] border-r border-slate-200 flex flex-col shrink-0">
            <div className="p-6 pb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-orange-500/10 text-orange-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
                </div>
                <h2 className="text-lg font-bold tracking-tight">订单派发池</h2>
                <span className="bg-orange-500 text-white text-[10px] font-black px-1.5 py-0.5 rounded ml-1">8</span>
              </div>
              <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all">
                <FilterIcon />
              </button>
            </div>

            <div className="px-6 mb-4">
              <div className="relative">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="搜索订单、姓名、银行卡..." 
                  className="w-full bg-slate-100 border-none rounded-lg py-2 pl-9 pr-4 text-xs font-medium focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 space-y-3 pb-6 scrollbar-thin">
              {/* Order Card */}
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className={`p-4 rounded-xl border bg-white card-hover cursor-pointer ${i === 1 ? 'border-blue-500 ring-1 ring-blue-500/10 shadow-md' : 'border-slate-200'}`}>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-bold text-slate-400 tracking-tighter uppercase">Order ID: MO-A8831{i}</span>
                    <div className="flex items-center gap-1 text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded">
                      <ClockIcon />
                      <span>{15 + i*5}m</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="text-2xl font-black text-slate-900 tracking-tight mb-1">$50,000</div>
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-bold text-slate-700">王大明</span>
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 bg-blue-600 rounded-sm"></span>
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">中国信托 | 822-***890</span>
                        </div>
                      </div>
                    </div>
                    <button className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${i === 1 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}>
                      <PlusIcon className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Right Column: Resource Pool */}
          <section className="flex-1 bg-white flex flex-col">
            <div className="p-6 pb-4 flex items-center justify-between border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-600/10 text-blue-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /></svg>
                </div>
                <h2 className="text-lg font-bold tracking-tight">代理渠道资源池</h2>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative w-64">
                  <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="搜索代理、银行..." 
                    className="w-full bg-slate-50 border border-slate-200 rounded-full py-1.5 pl-9 pr-4 text-xs font-medium focus:ring-2 focus:ring-blue-500/20 transition-all"
                  />
                </div>
                <button className="p-2 text-slate-400 hover:text-slate-600">
                  <FilterIcon />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-thin">
              {/* Agent Group */}
              {[1, 2].map((group) => (
                <div key={group} className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="w-14 h-14 bg-gradient-to-tr from-slate-100 to-slate-200 rounded-full flex items-center justify-center border-2 border-white shadow-md font-black text-slate-400">
                        {group === 1 ? 'ZS' : 'LS'}
                      </div>
                      <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white"></div>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-black text-slate-900 tracking-tight">{group === 1 ? '张三' : '李四'}</h3>
                          <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Active • 营业中</span>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">代理可用总额</p>
                          <p className="text-2xl font-black text-blue-600 tabular-nums tracking-tighter">${group === 1 ? '5,500,000' : '2,100,000'}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 ml-4">
                    {/* Bank Card */}
                    {[1, 2].map((card) => (
                      <div key={card} className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-center justify-between card-hover cursor-pointer group">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center border border-slate-100 group-hover:border-blue-200 transition-colors shadow-sm font-bold text-blue-600">
                            {card === 1 ? 'A' : 'B'}
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-slate-900 tracking-tight">{card === 1 ? 'A 银行网银' : 'B 银行网银'}</h4>
                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Online Banking</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] text-slate-400 font-bold tracking-wider mb-0.5">可用余额</p>
                          <p className="text-lg font-black text-slate-900 tabular-nums tracking-tight">${card === 1 ? '3,000,000' : '2,500,000'}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
