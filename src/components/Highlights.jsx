import { BookMarked, GraduationCap, LineChart, WandSparkles } from "lucide-react";

const highlights = [
  ["法律知识结构化", "将零散的知识产权法概念转化为清晰的学习路径，降低理解门槛。", BookMarked],
  ["案例驱动学习", "通过 AI、软件开发、科研成果转化等高频场景案例，增强实际应用价值。", WandSparkles],
  ["风险自测工具", "通过交互式问卷帮助用户快速识别知识产权合规风险。", LineChart],
  ["创新项目支持", "面向学生项目、科研团队和创业团队，贴近真实实践中的权利保护与合规需求。", GraduationCap]
];

export default function Highlights() {
  return (
    <section className="section-shell">
      <p className="section-kicker">Core Capabilities</p>
      <h2 className="section-title">核心能力</h2>
      <p className="section-subtitle">围绕学习、检索、测评、问答和可视化能力，形成面向创新团队的知识产权风险辅助服务体系。</p>

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {highlights.map(([title, text, Icon]) => (
          <div key={title} className="interactive-card rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/70">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950 text-[#D7B56D]">
              <Icon />
            </div>
            <h3 className="mt-5 text-xl font-black text-slate-950">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
