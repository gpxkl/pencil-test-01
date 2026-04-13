import React from 'react';
import Link from 'next/link';

export default function Dashboard() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#1E293B]">
      {/* Integrated Command Header */}
      <header className="bg-[#050B18] text-white pt-6 pb-12 px-8 relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/4 w-1/4 h-1/2 bg-indigo-600/10 blur-[100px] rounded-full pointer-events-none"></div>

        {/* Top Navbar */}
        <nav className="flex items-center justify-between mb-10 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">资金调度指挥中心</h1>
              <p className="text-[10px] text-gray-400 font-medium uppercase tracking-[0.2em]">Financial Dispatch Center</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center bg-white/5 backdrop-blur-md rounded-full border border-white/10 p-1">
              <button className="px-4 py-1.5 rounded-full text-xs font-semibold bg-white/10 text-white transition-all">实时监控</button>
              <button className="px-4 py-1.5 rounded-full text-xs font-semibold text-gray-400 hover:text-white transition-all">历史回顾</button>
            </div>
            <div className="h-8 w-[1px] bg-white/10 mx-2"></div>
            <div className="flex items-center gap-3">
              <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-[#050B18]"></span>
              </button>
              <Link href="/">
                <button className="w-8 h-8 bg-gradient-to-tr from-gray-700 to-gray-600 rounded-full border border-white/20 flex items-center justify-center text-[10px] font-bold hover:border-white/40 transition-all">JD</button>
              </Link>
            </div>
          </div>
        </nav>

        {/* Global Key Metrics */}
        <div className="grid grid-cols-3 gap-8 relative z-10 max-w-7xl mx-auto">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm">
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">可用总资金</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black tabular-nums">$32,500,000</span>
              <span className="text-emerald-400 text-xs font-bold">+2.4%</span>
            </div>
            <div className="mt-4 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 w-3/4 shadow-[0_0_12px_rgba(59,130,246,0.5)]"></div>
            </div>
          </div>
          
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm">
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">预计调度总额</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black tabular-nums">$28,000,000</span>
              <span className="text-blue-400 text-xs font-bold">Target</span>
            </div>
            <div className="mt-4 flex gap-1">
              {[...Array(12)].map((_, i) => (
                <div key={i} className={`h-1.5 flex-1 rounded-full ${i < 8 ? 'bg-indigo-500' : 'bg-white/10'}`}></div>
              ))}
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm flex flex-col justify-between">
            <div>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">供需健康度</p>
              <div className="flex items-center gap-3">
                <span className="text-emerald-400 font-bold">资金水位充足</span>
                <div className="flex gap-1">
                  <div className="w-1.5 h-4 bg-emerald-500 rounded-full"></div>
                  <div className="w-1.5 h-4 bg-emerald-500 rounded-full"></div>
                  <div className="w-1.5 h-4 bg-emerald-500 rounded-full"></div>
                  <div className="w-1.5 h-4 bg-emerald-500/30 rounded-full"></div>
                </div>
              </div>
            </div>
            <button className="w-full mt-4 bg-white/10 hover:bg-white/20 border border-white/10 py-2 rounded-xl text-xs font-bold transition-all">查看健康详情</button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-[1600px] mx-auto w-full px-8 -mt-8 pb-8 flex flex-col gap-6 relative z-20">
        
        {/* Merchant Board Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-gray-800">商户实时看板</h2>
              <span className="bg-blue-100 text-blue-600 px-2.5 py-0.5 rounded-full text-[10px] font-bold">4 ACTIVE</span>
            </div>
            <button className="flex items-center gap-1.5 text-blue-600 hover:text-blue-700 font-bold text-sm transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              新增商户
            </button>
          </div>
          
          <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide">
            {/* Summary Card */}
            <div className="min-w-[240px] bg-gradient-to-br from-indigo-600 to-blue-700 rounded-3xl p-6 text-white shadow-lg shadow-indigo-500/20 flex flex-col justify-between cursor-pointer hover:scale-[1.02] transition-transform">
              <div className="flex justify-between items-start">
                <div className="p-2 bg-white/20 rounded-xl">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </div>
                <span className="text-[10px] font-black bg-white/20 px-2 py-0.5 rounded-full uppercase">全视角</span>
              </div>
              <div>
                <p className="text-3xl font-black mb-1">8</p>
                <p className="text-xs text-blue-100 font-medium">待处理订单</p>
              </div>
            </div>

            {/* Merchant Detail Card 1 */}
            <div className="min-w-[360px] bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between group">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-black text-gray-900">Alpha 游戏</h3>
                  <p className="text-[10px] text-gray-400 font-bold uppercase mt-1 tracking-wider">调度完成度</p>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-indigo-600 font-black text-lg">31%</span>
                  <span className="text-[10px] text-gray-400 font-medium italic">Active now</span>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-indigo-500 h-full w-[31%] rounded-full group-hover:bg-indigo-600 transition-colors shadow-[0_0_8px_rgba(99,102,241,0.3)]"></div>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-gray-400 text-[10px] font-bold uppercase mb-0.5">已派发</p>
                    <p className="text-lg font-black text-gray-900 tabular-nums">$2,500,000</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-400 text-[10px] font-bold uppercase mb-0.5">目标</p>
                    <p className="text-sm font-bold text-gray-600 tabular-nums">$8,000,000</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Merchant Detail Card 2 */}
            <div className="min-w-[360px] bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between group opacity-60 hover:opacity-100">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-black text-gray-900">Beta 电商</h3>
                  <p className="text-[10px] text-gray-400 font-bold uppercase mt-1 tracking-wider">调度完成度</p>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-emerald-600 font-black text-lg">85%</span>
                  <span className="text-[10px] text-gray-400 font-medium italic">Closing</span>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[85%] rounded-full group-hover:bg-emerald-600 transition-colors shadow-[0_0_8px_rgba(16,185,129,0.3)]"></div>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-gray-400 text-[10px] font-bold uppercase mb-0.5">已派发</p>
                    <p className="text-lg font-black text-gray-900 tabular-nums">$4,250,000</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-400 text-[10px] font-bold uppercase mb-0.5">目标</p>
                    <p className="text-sm font-bold text-gray-600 tabular-nums">$5,000,000</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dispatch & Resources Grid */}
        <div className="grid grid-cols-12 gap-8 flex-1 min-h-0">
          
          {/* Dispatch Pool - Left (5/12) */}
          <section className="col-span-5 flex flex-col bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h2 className="font-black text-gray-900 uppercase tracking-tight">订单派发池</h2>
                  <p className="text-[10px] text-orange-600 font-bold uppercase">8 Pending Orders</p>
                </div>
              </div>
              <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-lg transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
              </button>
            </div>

            <div className="p-4 bg-white">
              <div className="relative group">
                <input 
                  type="text" 
                  placeholder="搜索订单、姓名、卡号..." 
                  className="w-full bg-slate-100 border-2 border-transparent rounded-2xl py-3 pl-12 pr-4 text-sm font-medium focus:outline-none focus:border-orange-200 focus:bg-white transition-all"
                />
                <svg className="w-5 h-5 text-slate-400 absolute left-4 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* Order Card 1 */}
              <div className="group bg-white rounded-3xl border border-slate-100 hover:border-orange-200 hover:shadow-lg hover:shadow-orange-500/5 transition-all cursor-pointer overflow-hidden">
                <div className="flex justify-between items-center px-6 py-3 bg-slate-50/50 border-b border-slate-100 group-hover:bg-orange-50/50 transition-colors">
                  <span className="text-[10px] font-black text-gray-500 tracking-widest">MO-A88310</span>
                  <span className="text-[10px] font-black text-orange-600 bg-orange-100 px-2 py-0.5 rounded-full">25M REMAINING</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-3xl font-black text-gray-900 tabular-nums mb-2">$50,000</p>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        <span className="text-sm font-bold text-gray-700">王大明</span>
                        <span className="text-xs text-gray-400 font-medium">| 822-***890</span>
                      </div>
                    </div>
                    <div className="w-12 h-12 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                      <div className="w-7 h-7 bg-indigo-100 rounded-lg"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Card 2 */}
              <div className="group bg-white rounded-3xl border border-slate-100 hover:border-orange-200 hover:shadow-lg hover:shadow-orange-500/5 transition-all cursor-pointer overflow-hidden opacity-70">
                <div className="flex justify-between items-center px-6 py-3 bg-slate-50/50 border-b border-slate-100 group-hover:bg-orange-50/50 transition-colors">
                  <span className="text-[10px] font-black text-gray-500 tracking-widest">MO-B99201</span>
                  <span className="text-[10px] font-black text-orange-600 bg-orange-100 px-2 py-0.5 rounded-full">12M REMAINING</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-3xl font-black text-gray-900 tabular-nums mb-2">$120,000</p>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                        <span className="text-sm font-bold text-gray-700">李思诚</span>
                        <span className="text-xs text-gray-400 font-medium">| 700-***441</span>
                      </div>
                    </div>
                    <div className="w-12 h-12 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-center">
                      <div className="w-7 h-7 bg-emerald-100 rounded-lg"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Resource Pool - Right (7/12) */}
          <section className="col-span-7 flex flex-col bg-slate-50/50 rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V5a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h2 className="font-black text-gray-900 uppercase tracking-tight">代理渠道资源池</h2>
              </div>
              <div className="relative w-64 group">
                <input 
                  type="text" 
                  placeholder="搜索代理..." 
                  className="w-full bg-white border border-slate-200 rounded-full py-2.5 pl-10 pr-4 text-xs font-medium focus:outline-none focus:border-blue-400 transition-all shadow-sm"
                />
                <svg className="w-4 h-4 text-slate-400 absolute left-4 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-6">
              {/* Primary Resource Card */}
              <div className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all">
                <div className="flex justify-between items-start mb-8">
                  <div className="flex items-center gap-5">
                    <div className="relative">
                      <div className="w-16 h-16 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-center shadow-inner overflow-hidden">
                        <div className="w-10 h-10 bg-gradient-to-tr from-blue-100 to-indigo-100 rounded-lg"></div>
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-4 border-white shadow-sm"></div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-gray-900 tracking-tight">张三 (资深代理)</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full uppercase tracking-widest">In Operation</span>
                        <span className="text-[10px] text-gray-400 font-bold">VIP-LEVEL 5</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.2em] mb-1">可用总额</p>
                    <p className="text-4xl font-black text-blue-600 tabular-nums tracking-tighter">$5,500,000</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 hover:bg-blue-50/50 hover:border-blue-200 transition-all cursor-pointer group">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-2 bg-white rounded-lg border border-slate-100 group-hover:scale-110 transition-transform">
                        <div className="w-6 h-6 bg-blue-100 rounded"></div>
                      </div>
                      <span className="text-[10px] font-black text-blue-600">PRIMARY</span>
                    </div>
                    <p className="font-bold text-gray-900">A 银行网银</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase mt-1 mb-3">Balance</p>
                    <p className="text-xl font-black text-gray-900 tabular-nums">$3,000,000</p>
                  </div>
                  
                  <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 hover:bg-indigo-50/50 hover:border-indigo-200 transition-all cursor-pointer group">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-2 bg-white rounded-lg border border-slate-100 group-hover:scale-110 transition-transform">
                        <div className="w-6 h-6 bg-indigo-100 rounded"></div>
                      </div>
                      <span className="text-[10px] font-black text-indigo-600">SECONDARY</span>
                    </div>
                    <p className="font-bold text-gray-900">B 银行代付</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase mt-1 mb-3">Balance</p>
                    <p className="text-xl font-black text-gray-900 tabular-nums">$2,500,000</p>
                  </div>
                </div>
              </div>

              {/* Secondary Resource Card */}
              <div className="bg-white rounded-[2rem] p-6 border border-slate-200 shadow-sm opacity-60 hover:opacity-100 transition-all flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center border border-slate-100">
                    <div className="w-6 h-6 bg-gray-200 rounded"></div>
                  </div>
                  <div>
                    <h4 className="font-black text-gray-900">王五 (新晋代理)</h4>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Level 1 • Off-line</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-gray-600 tabular-nums">$800,000</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Available</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Action Bar / Status Footer */}
      <footer className="bg-white border-t border-slate-200 px-8 py-3 flex items-center justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest relative z-30">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
            SYSTEM NORMAL
          </div>
          <div>LAST SYNC: 2026-04-08 14:32:01</div>
        </div>
        <div className="flex items-center gap-4">
          <button className="hover:text-blue-600 transition-colors">API Status</button>
          <button className="hover:text-blue-600 transition-colors">Support</button>
          <div className="text-gray-300">V2.4.0-STABLE</div>
        </div>
      </footer>
    </div>
  );
}
