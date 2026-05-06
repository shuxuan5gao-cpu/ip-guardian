import { useState } from "react";
import { BadgeCheck, Copyright, KeyRound, Landmark, Lightbulb, Tags } from "lucide-react";

const categories = [
  {
    title: "著作权",
    en: "Copyright",
    icon: Copyright,
    color: "bg-blue-50 text-blue-700",
    object: "文字作品、软件代码、图片、音乐、视频、课程资料与数据库表达。",
    risk: "未经授权复制、传播、改编或使用素材，未保留开源许可与署名信息。",
    detail: "著作权强调作品的独创性表达，通常自作品完成时产生。软件开发、AI 辅助创作和课程作品中，应重点保存创作过程、授权链条和版本记录。"
  },
  {
    title: "专利权",
    en: "Patent",
    icon: Lightbulb,
    color: "bg-indigo-50 text-indigo-700",
    object: "发明、实用新型、外观设计，以及具有新颖性、创造性和实用性的技术方案。",
    risk: "技术方案提前公开、权利归属不清、未经许可实施他人专利技术。",
    detail: "专利权以申请授权为核心。创新项目在论文发表、路演发布或产品上线前，应评估是否需要先提交专利申请，避免新颖性被破坏。"
  },
  {
    title: "商标权",
    en: "Trademark",
    icon: Tags,
    color: "bg-amber-50 text-amber-700",
    object: "品牌名称、Logo、图形标识、服务标志、产品包装识别元素。",
    risk: "商标近似、恶意抢注、品牌混淆，或未检索即投入宣传物料。",
    detail: "商标保护关注识别来源与避免混淆。团队确定品牌前，应进行近似检索，并尽早布局核心类别和关联服务类别。"
  },
  {
    title: "商业秘密",
    en: "Trade Secret",
    icon: KeyRound,
    color: "bg-emerald-50 text-emerald-700",
    object: "技术秘密、算法方案、经营信息、客户名单、实验数据和未公开商业计划。",
    risk: "未签保密协议、权限控制松散、合作方滥用或成员离队带走资料。",
    detail: "商业秘密要求不为公众知悉、具有商业价值并采取保密措施。仅声明保密并不足够，访问权限、NDA、日志留存和分级管理都很关键。"
  }
];

export default function IPCategories() {
  const [active, setActive] = useState("著作权");
  const current = categories.find((item) => item.title === active);

  return (
    <section id="categories" className="section-shell">
      <p className="section-kicker">IP Knowledge Map</p>
      <h2 className="section-title">知识产权分类模块</h2>
      <p className="section-subtitle">将复杂制度拆解成四类高频保护对象，适合大学生项目、科研团队和创业团队进行结构化学习与风险识别。</p>

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {categories.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.title} className="interactive-card rounded-2xl border border-slate-200 bg-white p-6">
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}>
                <Icon size={24} />
              </div>
              <h3 className="mt-5 text-xl font-black text-slate-950">{item.title} <span className="text-sm font-bold text-slate-400">{item.en}</span></h3>
              <p className="mt-4 text-sm leading-7 text-slate-600"><b className="text-slate-900">保护对象：</b>{item.object}</p>
              <p className="mt-3 text-sm leading-7 text-slate-600"><b className="text-slate-900">常见风险：</b>{item.risk}</p>
              <button onClick={() => setActive(item.title)} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-slate-800">
                <BadgeCheck size={16} />
                查看详情
              </button>
            </article>
          );
        })}
      </div>

      <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_44px_rgba(15,23,42,0.08)] md:p-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-[#C8A45D] shadow">
            <Landmark />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-500">当前模块：{current.title} · {current.en}</p>
            <p className="mt-2 leading-8 text-slate-700">{current.detail}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
