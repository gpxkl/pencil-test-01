import React from 'react';

export default function Dashboard() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A1D23] selection:bg-blue-100">
      {/* Navbar */}
      <nav className="bg-[#050B18] text-white px-8 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-[#3B82F6] rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9h18" />
            </svg>
          </div>
          <h1 className="text-xl font-bold tracking-tight">资金调度指挥中心</h1>
        </div>
        <div className="flex items-center gap-5">
          <button className="flex items-center gap-2 bg-[#1A1F2D] border border-red-500/40 text-red-400 px-4 py-2 rounded-full text-sm font-semibold hover:bg-red-500/10 transition-all active:scale-95">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0118 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            异常报表 (3)
          </button>
          <button className="flex items-center gap-2 bg-[#1A1F2D] text-gray-300 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-[#252B3A] transition-all active:scale-95">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            每日报表
          </button>
          <div className="w-10 h-10 bg-[#334155] rounded-full flex items-center justify-center text-sm font-bold border-2 border-[#475569] shadow-inner">
            A1
          </div>
        </div>
      </nav>

      {/* Top Stats Section */}
      <div className="bg-[#050B18] text-white px-8 pb-10 pt-4 flex border-t border-white/5 shadow-2xl">
        <div className="flex-1 text-center border-r border-white/10 px-4">
          <p className="text-gray-400 text-xs mb-3 font-semibold uppercase tracking-wider">上线渠道可用总资金</p>
          <h2 className="text-5xl font-black tracking-tighter text-white tabular-nums">$32,500,000</h2>
        </div>
        <div className="flex-1 text-center border-r border-white/10 px-4">
          <p className="text-gray-400 text-xs mb-3 font-semibold uppercase tracking-wider">今日商户预计调度总额</p>
          <h2 className="text-5xl font-black tracking-tighter text-white tabular-nums">$28,000,000</h2>
        </div>
        <div className="flex-1 text-center flex flex-col items-center justify-center px-4">
          <p className="text-gray-400 text-xs mb-3 font-semibold uppercase tracking-wider">大盘供需健康度</p>
          <div className="bg-[#064E3B]/40 text-[#4ADE80] px-5 py-2 rounded-full text-sm font-bold flex items-center gap-2 border border-[#059669]/30 backdrop-blur-sm">
            <div className="w-2 h-2 bg-[#4ADE80] rounded-full animate-pulse"></div>
            资金水位充足
          </div>
        </div>
      </div>

      {/* Merchant Section */}
      <div className="bg-[#F8FAFF] px-8 py-8 border-b border-gray-200">
        <div className="flex items-start gap-10">
          <div className="w-36 flex flex-col items-center shrink-0">
            <div className="flex items-center gap-3 text-[#1E3A8A] font-extrabold mb-5">
              <svg className="w-6 h-6 text-[#3B82F6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <span className="text-lg">商户看板</span>
            </div>
            <button className="text-[#3B82F6] text-sm font-bold flex items-center justify-center gap-2 border-2 border-blue-100 bg-white w-full py-2.5 rounded-full shadow-sm hover:shadow-md hover:border-blue-200 transition-all active:scale-95 group">
              <span className="text-xl leading-none group-hover:scale-125 transition-transform">+</span> 新增商户
            </button>
          </div>

          <div className="flex-1 flex gap-6 overflow-x-auto pb-2 scrollbar-hide">
            {/* View All Card */}
            <div className="w-60 h-40 bg-gradient-to-br from-[#5D59E6] to-[#4844D1] rounded-[2rem] flex flex-col items-center justify-center text-white cursor-pointer hover:scale-[1.02] transition-all shadow-xl shadow-blue-500/20 shrink-0 group">
              <div className="bg-white/10 p-3 rounded-2xl mb-2 group-hover:bg-white/20 transition-colors">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </div>
              <span className="font-black text-xl tracking-tight">全视角</span>
              <span className="bg-white/20 px-4 py-1 rounded-full text-[10px] font-bold mt-2 backdrop-blur-sm uppercase tracking-widest">待处理 8 笔</span>
            </div>

            {/* Merchant Detail Card */}
            <div className="w-[28rem] bg-white rounded-[2rem] p-7 border border-blue-50 shadow-sm hover:shadow-lg transition-all shrink-0 relative flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-black text-[#1E293B] text-2xl tracking-tight">Alpha 游戏</h3>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-gray-400 text-xs font-bold uppercase tracking-wider">预计调度</span>
                    <span className="text-gray-600 text-sm font-black">$8,000,000</span>
                  </div>
                </div>
                <button className="text-gray-300 hover:text-blue-500 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0118 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
              
              <div className="mt-6">
                <div className="w-full bg-blue-50 h-3 rounded-full overflow-hidden mb-5">
                  <div className="bg-gradient-to-r from-[#5D59E6] to-[#4844D1] h-full w-[31%] rounded-full shadow-inner"></div>
                </div>
                <div className="flex justify-between items-end">
                  <div className="flex flex-col">
                    <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-1">已派发</span>
                    <span className="text-[#1E3A8A] font-black text-xl tabular-nums">$2,500,000</span>
                  </div>
                  <div className="text-[#5D59E6] font-black text-xl tabular-nums italic">31%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Column - Dispatch Pool */}
        <div className="w-[30%] min-w-[400px] bg-[#FFF9F2] p-8 border-r border-orange-100 flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-[#92400E] text-2xl font-black tracking-tight">订单派发池</span>
                <span className="text-orange-500 font-bold">8 笔</span>
              </div>
            </div>
            <button className="text-orange-300 hover:text-orange-500 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
            </button>
          </div>

          <div className="relative mb-8 group">
            <input 
              type="text" 
              placeholder="搜索单号、姓名、银行卡..." 
              className="w-full bg-white border-2 border-transparent rounded-2xl py-4 px-12 text-sm font-medium focus:outline-none focus:border-orange-200 shadow-sm transition-all group-hover:shadow-md"
            />
            <svg className="w-5 h-5 text-gray-400 absolute left-4 top-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {/* Dispatch Card */}
          <div className="bg-white rounded-3xl shadow-sm border border-orange-50/50 overflow-hidden hover:shadow-xl transition-all cursor-pointer group">
            <div className="flex justify-between items-center px-6 py-4 border-b border-orange-50">
              <span className="font-black text-[#1E293B] text-sm tracking-wider">MO-A88310</span>
              <div className="bg-orange-50 text-orange-600 px-3 py-1.5 rounded-xl text-[10px] font-black flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                25M
              </div>
            </div>
            <div className="p-6">
              <div className="bg-[#F8FAFC] rounded-2xl p-5 group-hover:bg-orange-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-3xl font-black text-[#1E293B] tabular-nums">$50,000</span>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[#1E293B] font-bold text-sm">王大明</span>
                      <span className="text-gray-300">|</span>
                      <span className="text-[#3B82F6] font-bold text-sm">中国信托 822-***890</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <div className="w-8 h-8 bg-blue-100 rounded-md"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Resource Pool */}
        <div className="flex-1 bg-[#F5F9FF] p-8 flex flex-col overflow-y-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V5a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-[#1E3A8A] text-2xl font-black tracking-tight">代理渠道资源池</span>
            </div>
            <div className="relative group">
              <input 
                type="text" 
                placeholder="搜索代理..." 
                className="w-72 bg-white border-2 border-transparent rounded-full py-3 px-12 text-sm font-medium focus:outline-none focus:border-blue-200 shadow-sm transition-all group-hover:shadow-md"
              />
              <svg className="w-5 h-5 text-gray-400 absolute left-4 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Large Resource Card */}
          <div className="bg-white rounded-[2.5rem] p-10 shadow-xl shadow-blue-500/5 border border-blue-50/50">
            <div className="flex justify-between items-start mb-10">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-to-tr from-blue-50 to-white rounded-3xl border-2 border-blue-100 flex items-center justify-center shadow-inner">
                    <svg className="w-10 h-10 text-blue-300" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-white"></div>
                </div>
                <div>
                  <h3 className="text-3xl font-black text-[#1E293B] tracking-tight">张三</h3>
                  <div className="flex items-center gap-2 text-green-600 font-black text-sm mt-1 uppercase tracking-widest">
                    营业中
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[#3B82F6] text-xs font-black uppercase tracking-[0.2em] mb-2">代理可用总额</p>
                <h4 className="text-5xl font-black text-[#1E3A8A] tracking-tighter tabular-nums">$5,500,000</h4>
              </div>
            </div>

            {/* Inner Bank Card */}
            <div className="bg-[#F8FAFC] rounded-3xl p-8 flex justify-between items-center border border-gray-100/50 hover:bg-blue-50 transition-colors cursor-pointer group">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center border border-gray-100 group-hover:scale-110 transition-transform">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg"></div>
                </div>
                <div>
                  <h5 className="font-black text-[#1E293B] text-2xl tracking-tight">A 银行网银</h5>
                  <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">网银渠道</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">可用余额</p>
                <h6 className="text-3xl font-black text-[#1E293B] tabular-nums">$3,000,000</h6>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
