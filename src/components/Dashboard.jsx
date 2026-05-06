import { BarChart3, FileWarning, TrendingUp, Users } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const distribution = [
  { name: "著作权风险", value: 35, color: "#2563EB" },
  { name: "专利权风险", value: 25, color: "#4F46E5" },
  { name: "商标权风险", value: 20, color: "#C8A45D" },
  { name: "商业秘密风险", value: 20, color: "#059669" }
];

const trend = [
  { month: "1月", cases: 12 },
  { month: "2月", cases: 18 },
  { month: "3月", cases: 16 },
  { month: "4月", cases: 24 },
  { month: "5月", cases: 28 },
  { month: "6月", cases: 35 }
];

const topRisks = [
  { name: "第三方素材未授权使用", value: 88 },
  { name: "团队成员权利归属不清", value: 78 },
  { name: "技术方案提前公开", value: 70 },
  { name: "开源代码协议不合规", value: 64 },
  { name: "商标名称未提前检索", value: 56 }
];

export default function Dashboard() {
  return (
    <section id="dashboard" className="bg-[linear-gradient(180deg,#F8FAFC_0%,#EEF2F7_100%)]">
      <div className="section-shell">
        <p className="section-kicker">IP Risk Dashboard</p>
        <h2 className="section-title">数据风险看板</h2>
        <p className="section-subtitle">基于样例数据呈现创新项目的风险分布、案例趋势和高频风险 Top 5，辅助用户快速理解知识产权风险结构。</p>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {[
            ["总风险项", "20+", FileWarning, "从素材、权属、公开、申请、保密五类维度识别"],
            ["案例样本", "128+", BarChart3, "覆盖 AI 内容、软件开发、科研转化等场景"],
            ["月度峰值", "35", TrendingUp, "近期案例趋势达到六月峰值"],
            ["适用人群", "4类", Users, "学生、创业团队、科研团队和法学学习者"]
          ].map(([label, value, Icon, text]) => (
            <div key={label} className="interactive-card rounded-2xl bg-white p-5">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-800">
                  <Icon />
                </div>
                <p className="text-3xl font-black text-slate-950">{value}</p>
              </div>
              <p className="mt-4 font-black text-slate-900">{label}</p>
              <p className="mt-2 text-sm leading-6 text-slate-500">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_20px_44px_rgba(15,23,42,0.08)] md:p-6">
            <h3 className="text-lg font-black text-slate-950">风险类型分布</h3>
            <div className="mt-4 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={distribution} dataKey="value" nameKey="name" outerRadius={105} innerRadius={58} paddingAngle={4} label>
                    {distribution.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_20px_44px_rgba(15,23,42,0.08)] md:p-6">
            <h3 className="text-lg font-black text-slate-950">近期案例趋势</h3>
            <div className="mt-4 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="month" stroke="#64748B" />
                  <YAxis stroke="#64748B" />
                  <Tooltip />
                  <Line type="monotone" dataKey="cases" stroke="#2563EB" strokeWidth={4} dot={{ r: 5, fill: "#C8A45D", strokeWidth: 0 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-white/10 bg-[linear-gradient(145deg,#111827,#1F2937)] p-5 text-white shadow-[0_30px_70px_rgba(15,23,42,0.20)] md:p-6">
          <h3 className="text-lg font-black">创新项目常见风险 Top 5</h3>
          <div className="mt-5 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topRisks} layout="vertical" margin={{ left: 18, right: 24 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#293449" />
                <XAxis type="number" stroke="#CBD5E1" />
                <YAxis type="category" dataKey="name" width={150} stroke="#CBD5E1" tick={{ fontSize: 12 }} />
                <Tooltip cursor={{ fill: "rgba(255,255,255,0.06)" }} />
                <Bar dataKey="value" radius={[0, 12, 12, 0]} fill="#C8A45D" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
