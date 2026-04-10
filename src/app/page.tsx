import React from 'react';
import Link from 'next/link';
import { 
  Search, 
  Plus, 
  LayoutGrid, 
  Clock, 
  Wallet, 
  Users, 
  HelpCircle,
  Calendar,
  Filter
} from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#1E293B] font-sans">
      {/* Top Header - Dark Navy */}
      <header className="bg-[#0A101E] text-white px-6 py-4 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600/20 rounded-lg flex items-center justify-center border border-blue-500/30">
            <div className="w-6 h-6 bg-blue-500 rounded-sm flex items-center justify-center">
              <div className="w-3 h-3 border-2 border-white rounded-full"></div>
            </div>
          </div>
          <h1 className="text-xl font-bold tracking-tight">资金调度指挥中心</h1>
        </div>
        
        <div className="flex items-center gap-6">
          <button className="flex items-center gap-2 bg-[#1A2333] hover:bg-[#252E42] px-4 py-2 rounded-lg text-sm transition-colors border border-white/5">
            <HelpCircle className="w-4 h-4 text-orange-400" />
            <span className="text-red-400 font-bold">异常报表 (3)</span>
          </button>
          <button className="flex items-center gap-2 bg-[#1A2333] hover:bg-[#252E42] px-4 py-2 rounded-lg text-sm transition-colors border border-white/5">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span className="font-semibold">每日报表</span>
          </button>
          <Link href="/login" className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-xs font-bold border border-white/20 hover:bg-gray-600 transition-colors">
            A1
          </Link>
        </div>
      </header>

      {/* Metrics Row - Dark Navy */}
      <section className="bg-[#0A101E] text-white px-8 pt-8 pb-12 grid grid-cols-3 gap-12 border-b border-white/5">
        <div className="flex flex-col items-center text-center">
          <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-4">上线渠道可用总资金</p>
          <div className="text-5xl font-black tabular-nums tracking-tighter">$32,500,000</div>
        </div>
        <div className="flex flex-col items-center text-center border-x border-white/10 px-12">
          <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-4">今日商户预计调度总额</p>
          <div className="text-5xl font-black tabular-nums tracking-tighter">$28,000,000</div>
        </div>
        <div className="flex flex-col items-center text-center">
          <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-4">大盘供需健康度</p>
          <div className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-full">
            <HelpCircle className="w-4 h-4 text-emerald-400" />
            <span className="text-emerald-400 font-bold text-sm uppercase tracking-wider">资金水位充足</span>
          </div>
        </div>
      </section>

      {/* Merchant Board Section - Light Purple/Blue Gradient Bg */}
      <section className="bg-gradient-to-b from-[#EEF2FF] to-[#F8FAFC] px-8 py-8 -mt-6 rounded-t-[2.5rem] relative z-10">
        <div className="flex gap-6">
          {/* Left Panel - Merchant Nav */}
          <div className="w-48 shrink-0 flex flex-col gap-4">
            <div className="flex items-center gap-2 text-[#4F46E5] font-black uppercase text-sm mb-2">
              <LayoutGrid className="w-5 h-5" />
              商户看板
            </div>
            <button className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-[#4F46E5] font-bold text-xs py-2.5 rounded-full border border-[#4F46E5]/20 shadow-sm transition-all">
              <Plus className="w-3.5 h-3.5" />
              新增商户
            </button>
          </div>

          {/* Cards Scroll */}
          <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide flex-1">
            {/* Summary Card */}
            <div className="min-w-[280px] bg-[#5350F6] rounded-3xl p-6 text-white shadow-xl shadow-blue-500/20 flex flex-col justify-between cursor-pointer hover:scale-[1.02] transition-transform group">
              <div className="flex flex-col items-center justify-center py-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-3">
                  <LayoutGrid className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-black mb-1">全视角</h3>
                <span className="text-[10px] font-black bg-white/20 px-2.5 py-1 rounded-full uppercase tracking-widest">待处理 8 笔</span>
              </div>
            </div>

            {/* Merchant Detail Card 1 */}
            <div className="min-w-[480px] bg-white rounded-3xl p-6 border border-indigo-100 shadow-sm hover:shadow-md transition-shadow relative">
              <div className="absolute top-6 right-6 text-gray-300">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div className="flex items-start gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-black text-gray-900">Alpha 游戏</h3>
                  <p className="text-[10px] text-gray-400 font-bold uppercase mt-1 tracking-wider">预计调度 $8,000,000</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-[#5350F6] h-full w-[31%] rounded-full shadow-[0_0_8px_rgba(83,80,246,0.3)]"></div>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-gray-400 text-[10px] font-bold uppercase mb-0.5">已派发 $2,500,000</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-black text-gray-900 tabular-nums">31%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Grid */}
      <main className="flex-1 px-8 py-4 grid grid-cols-12 gap-8">
        
        {/* Left Pool - Dispatch (Peach Bg) */}
        <section className="col-span-5 flex flex-col bg-[#FFF7ED] rounded-[2.5rem] border border-orange-100 overflow-hidden shadow-sm">
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Wallet className="w-6 h-6 text-orange-600" />
              <h2 className="font-black text-orange-900 uppercase tracking-tight text-lg">订单派发池</h2>
              <span className="bg-orange-100 text-orange-700 px-2.5 py-0.5 rounded-full text-[10px] font-bold">8 笔</span>
            </div>
            <Filter className="w-5 h-5 text-orange-400 cursor-pointer" />
          </div>

          <div className="px-6 pb-4">
            <div className="relative group">
              <input 
                type="text" 
                placeholder="搜索单号、姓名、银行卡..." 
                className="w-full bg-white border border-orange-200 rounded-2xl py-3 pl-12 pr-4 text-sm font-medium focus:outline-none focus:border-orange-400 transition-all shadow-sm"
              />
              <Search className="w-5 h-5 text-orange-300 absolute left-4 top-3" />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-4">
            <div className="bg-white rounded-[2rem] p-6 border border-orange-100 shadow-sm hover:shadow-md transition-all cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-black text-gray-400 tracking-widest uppercase">MO-A88310</span>
                <div className="flex items-center gap-1.5 bg-orange-50 px-2 py-0.5 rounded-full">
                  <Clock className="w-3.5 h-3.5 text-orange-500" />
                  <span className="text-[10px] font-black text-orange-600 uppercase">25m</span>
                </div>
              </div>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-4xl font-black text-gray-900 tabular-nums">$50,000</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                  <div className="w-4 h-4 border-2 border-blue-500 rounded-full"></div>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">王大明</p>
                  <p className="text-xs text-blue-500 font-medium">中国信托 | 822-***890</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Right Pool - Resources (Light Blue Bg) */}
        <section className="col-span-7 flex flex-col bg-[#EFF6FF] rounded-[2.5rem] border border-blue-100 overflow-hidden shadow-sm">
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Users className="w-6 h-6 text-blue-600" />
              <h2 className="font-black text-blue-900 uppercase tracking-tight text-lg">代理渠道资源池</h2>
            </div>
            <div className="relative w-64">
              <input 
                type="text" 
                placeholder="搜索代理..." 
                className="w-full bg-white border border-blue-200 rounded-full py-2 pl-10 pr-4 text-xs font-medium focus:outline-none focus:border-blue-400 transition-all"
              />
              <Search className="w-4 h-4 text-blue-300 absolute left-3.5 top-2.5" />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-4">
            <div className="bg-white rounded-[2rem] p-8 border border-blue-100 shadow-sm">
              <div className="flex justify-between items-start mb-8">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 bg-blue-50 rounded-3xl flex items-center justify-center border border-blue-100">
                    <div className="w-10 h-10 bg-blue-100 rounded-2xl"></div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-gray-900">张三</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                      <span className="text-xs font-bold text-emerald-600 uppercase">营业中</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-blue-400 font-black uppercase tracking-widest mb-1">代理可用总额</p>
                  <p className="text-4xl font-black text-[#5350F6] tabular-nums tracking-tighter">$5,500,000</p>
                </div>
              </div>

              <div className="bg-blue-50/50 rounded-2xl p-6 border border-blue-100 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-blue-100 flex items-center justify-center">
                    <div className="w-6 h-6 bg-blue-100 rounded"></div>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">A银行网银</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">网银</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-gray-400 font-bold uppercase mb-1 text-right">可用余额</p>
                  <p className="text-2xl font-black text-gray-900 tabular-nums">$3,000,000</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
