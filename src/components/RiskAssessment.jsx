import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw, ShieldCheck } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const questions = [
  {
    text: "是否使用了第三方图片、音乐、代码、字体或数据？",
    options: [["没有使用或均有明确授权", 4], ["使用了一部分，但授权记录不完整", 14], ["大量使用且未核查授权", 22]]
  },
  {
    text: "是否明确团队成员之间的成果归属？",
    options: [["已签署协议并保留贡献记录", 4], ["只有口头约定，未形成书面文件", 14], ["完全没有约定", 20]]
  },
  {
    text: "是否已经公开发布作品或技术方案？",
    options: [["未公开或已先做权利布局", 4], ["部分公开，尚未评估影响", 13], ["已广泛公开，未申请保护", 20]]
  },
  {
    text: "是否申请了商标、专利或软件著作权？",
    options: [["已完成核心权利布局", 4], ["正在准备申请", 11], ["尚未申请也未检索", 18]]
  },
  {
    text: "是否签署了保密协议或合作协议？",
    options: [["已签署并设置访问权限", 4], ["只签了简单协议", 12], ["没有协议和权限控制", 20]]
  }
];

function levelOf(score) {
  if (score <= 30) return ["低风险", "text-emerald-700", "当前知识产权风险较低，建议继续完善权利登记、材料归档和授权记录。"];
  if (score <= 70) return ["中风险", "text-amber-700", "当前存在一定合规隐患，建议尽快明确团队权利归属，并检查第三方素材、代码和数据授权情况。"];
  return ["高风险", "text-rose-700", "当前知识产权风险较高，建议立即进行系统性审查，必要时咨询专业律师或学校成果转化部门。"];
}

export default function RiskAssessment() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const score = useMemo(() => Math.min(100, Object.values(answers).reduce((sum, value) => sum + value, 0)), [answers]);
  const finished = Object.keys(answers).length === questions.length;
  const [level, color, advice] = levelOf(score);
  const progress = ((step + 1) / questions.length) * 100;
  const chartData = [{ name: "风险分数", value: score }, { name: "剩余", value: 100 - score }];
  const current = questions[step];

  return (
    <section id="assessment" className="bg-gradient-to-br from-slate-950 via-slate-900 to-[#111827] text-white">
      <div className="section-shell">
        <p className="section-kicker text-[#D7B56D]">Risk Assessment</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">动态知识产权风险评估器</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300">多步问卷实时计算风险分数，帮助创新团队快速识别第三方素材、权利归属、公开发布与保密管理等常见风险。</p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl md:p-8">
            <div className="flex items-center justify-between gap-4">
              <p className="font-bold text-slate-100">第 {step + 1} / {questions.length} 题</p>
              <button onClick={() => { setStep(0); setAnswers({}); }} className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-sm font-bold text-white hover:bg-white/20">
                <RotateCcw size={16} />
                重置
              </button>
            </div>
            <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-[#C8A45D] transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>

            <h3 className="mt-8 text-2xl font-black leading-10">{current.text}</h3>
            <div className="mt-6 grid gap-3">
              {current.options.map(([label, value]) => (
                <button key={label} onClick={() => setAnswers((prev) => ({ ...prev, [step]: value }))} className={`rounded-2xl border p-4 text-left transition ${answers[step] === value ? "border-[#D7B56D] bg-[#C8A45D] text-slate-950 shadow-lg shadow-amber-400/20" : "border-white/10 bg-white/6 text-slate-100 hover:bg-white/12"}`}>
                  <span className="font-bold">{label}</span>
                  <span className="ml-2 text-sm opacity-70">+{value} 分</span>
                </button>
              ))}
            </div>

            <div className="mt-7 flex justify-between">
              <button disabled={step === 0} onClick={() => setStep((value) => value - 1)} className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">
                <ArrowLeft size={18} />
                上一题
              </button>
              <button disabled={step === questions.length - 1} onClick={() => setStep((value) => value + 1)} className="inline-flex items-center gap-2 rounded-xl bg-[#C8A45D] px-4 py-3 font-bold text-slate-950 disabled:cursor-not-allowed disabled:opacity-45">
                下一题
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 text-slate-950 shadow-glow md:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950 text-[#D7B56D]">
                <ShieldCheck />
              </span>
              <div>
                <p className="text-sm font-bold text-slate-500">实时评估结果</p>
                <h3 className={`text-2xl font-black ${color}`}>{level}</h3>
              </div>
            </div>
            <div className="relative mt-5 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={chartData} innerRadius={72} outerRadius={96} dataKey="value" startAngle={90} endAngle={-270} stroke="none">
                    <Cell fill={score > 70 ? "#E11D48" : score > 30 ? "#D97706" : "#059669"} />
                    <Cell fill="#E2E8F0" />
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-black">{score}</span>
                <span className="text-sm font-bold text-slate-500">/ 100</span>
              </div>
            </div>
            <p className="rounded-2xl bg-slate-50 p-5 leading-8 text-slate-700">{finished ? advice : "请完成全部问题，系统将生成更完整的风险提示和处理建议。"}</p>
            <div className="mt-4 grid gap-2 text-sm text-slate-600">
              <p>已回答：{Object.keys(answers).length} 项</p>
              <p>本模块内容仅供法律学习与风险初筛参考，不构成正式法律意见。</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
