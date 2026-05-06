import { useEffect, useMemo, useState } from "react";
import { ArrowRight, BookOpen, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

function CountUp({ value, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 1100;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.round(value * progress));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [value]);

  return <span>{count}{suffix}</span>;
}

export default function Hero() {
  const risks = [
    ["著作权", 35, "bg-[#2563EB]"],
    ["专利权", 28, "bg-[#4F46E5]"],
    ["商标权", 22, "bg-[#C8A45D]"],
    ["商业秘密", 18, "bg-[#059669]"]
  ];
  const pieData = useMemo(() => [{ value: 76 }, { value: 24 }], []);
  const jumpTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden bg-[#0b1020] pt-24 text-white">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(15,23,42,0.96),rgba(30,41,59,0.84)),url('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=2200&q=80')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,16,32,0.92),rgba(11,16,32,0.72),rgba(11,16,32,0.46))]" />

      <div className="section-shell relative grid min-h-[calc(100vh-6rem)] items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <div className="fade-slide pt-8 lg:pt-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.08] px-4 py-2 text-sm font-bold text-slate-100 shadow-[0_12px_34px_rgba(15,23,42,0.22)] backdrop-blur-xl">
            <Sparkles size={16} className="text-[#D7B56D]" />
            IP Risk Intelligence
          </div>

          <h1 className="mt-8 text-5xl font-black tracking-tight text-slate-50 drop-shadow-[0_10px_26px_rgba(0,0,0,0.25)] md:text-7xl">
            智权护航
            <span className="hero-title-gold block">IP Guardian</span>
          </h1>

          <p className="mt-6 max-w-2xl text-xl font-bold leading-9 text-slate-100 md:text-2xl">
            面向创新团队的知识产权学习、风险识别与决策辅助平台
          </p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
            围绕著作权、专利权、商标权与商业秘密等核心制度，提供结构化学习、案例检索、风险自测和智能问答能力，帮助团队更早识别知识产权风险。
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => jumpTo("learning")} className="primary-action">
              <BookOpen size={18} />
              开始学习
            </button>
            <button onClick={() => jumpTo("cases")} className="secondary-action">
              浏览案例库
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
            {["知识图谱", "案例检索", "风险测评"].map((item) => (
              <div key={item} className="rounded-xl border border-white/12 bg-white/[0.07] px-4 py-3 text-center text-sm font-bold text-slate-200 backdrop-blur">
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="fade-slide rounded-3xl border border-white/25 bg-[rgba(248,250,252,0.96)] p-5 text-slate-900 shadow-[0_30px_90px_rgba(15,23,42,0.34)] backdrop-blur-2xl md:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.22em] text-[#9A7536]">Protection Console</p>
              <h2 className="mt-2 text-2xl font-black text-slate-950">知识产权风险驾驶舱</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">以可视化方式巡检创新项目的关键风险点</p>
            </div>
            <div className="rounded-xl bg-slate-950 p-3 text-[#D7B56D] shadow-[0_14px_34px_rgba(15,23,42,0.24)]">
              <ShieldCheck />
            </div>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-[0.82fr_1fr]">
            <div className="rounded-2xl bg-[linear-gradient(145deg,#111827,#1F2937)] p-5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_18px_44px_rgba(15,23,42,0.20)]">
              <p className="text-sm font-bold text-slate-300">综合风险指数</p>
              <div className="relative mt-2 h-44">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} innerRadius={58} outerRadius={76} startAngle={90} endAngle={-270} dataKey="value" stroke="none">
                      <Cell fill="#C8A45D" />
                      <Cell fill="#334155" />
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-black text-[#D7B56D]"><CountUp value={76} /></span>
                  <span className="text-xs font-semibold text-slate-300">整体可控</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-white/76 p-5">
              {risks.map(([name, value, color]) => (
                <div key={name}>
                  <div className="mb-2 flex justify-between text-sm font-bold text-slate-700">
                    <span>{name}风险</span>
                    <span>{value}%</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-200/80">
                    <div className={`h-full rounded-full ${color} shadow-sm`} style={{ width: `${value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[["案例样本", 128, "+"], ["制度覆盖", 4, "类"], ["风险识别项", 20, "+"], ["服务模块", 8, "个"]].map(([label, value, suffix]) => (
              <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_12px_28px_rgba(15,23,42,0.05)]">
                <p className="text-2xl font-black text-slate-950"><CountUp value={value} suffix={suffix} /></p>
                <p className="mt-1 text-xs font-bold text-slate-500">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-blue-100 bg-slate-50 p-4 text-sm font-medium leading-6 text-slate-700">
            <CheckCircle2 className="mt-0.5 shrink-0 text-[#2563EB]" size={18} />
            <span>系统支持案例筛选、动态测评、智能问答与风险图表联动，帮助用户完成知识产权风险初筛。</span>
          </div>
        </div>
      </div>
    </section>
  );
}
