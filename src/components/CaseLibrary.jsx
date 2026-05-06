import { useMemo, useState } from "react";
import { AlertTriangle, Search, ShieldAlert, X } from "lucide-react";

const cases = [
  {
    title: "AI 生成内容著作权归属争议",
    type: "著作权",
    risk: "中",
    summary: "学生团队使用生成式 AI 制作品牌视觉，后续希望将图片用于产品包装和线上宣传。",
    point: "关键在于人类是否形成具有独创性的表达贡献，以及训练素材、输出内容是否存在第三方权利风险。",
    suggestion: "保留提示词、筛选、修改和后期加工记录，并对商用素材进行授权核查。",
    background: "创新团队使用 AI 图片生成平台产出品牌视觉，并在公众号、路演海报和产品介绍中持续使用。团队未记录生成过程，也未确认平台商用授权条款。",
    focus: "AI 输出是否构成作品、权利归属如何认定、商用授权是否充分。",
    scene: "生成式 AI 海报、课程作品、产品包装和自媒体推广。"
  },
  {
    title: "软件代码复制与开源协议风险",
    type: "著作权",
    risk: "高",
    summary: "项目核心模块复制 GitHub 代码，但未遵守许可证的署名、开源或版权声明要求。",
    point: "软件代码可受著作权保护，开源不等于无条件免费使用。",
    suggestion: "建立依赖清单，核查 MIT、Apache、GPL 等许可证义务，必要时替换模块。",
    background: "学生团队为提升开发效率直接复制开源项目中的算法模块，并将其打包进闭源商业原型系统。",
    focus: "复制比例、实质性相似、开源许可证义务和商业发布边界。",
    scene: "课程设计、创业原型、SaaS 系统和移动应用开发。"
  },
  {
    title: "商标近似导致品牌侵权",
    type: "商标权",
    risk: "中",
    summary: "团队产品名称与同类已注册商标读音近似，Logo 也使用相近配色和图形结构。",
    point: "商标近似判断关注相关公众的一般注意力、商品服务类别和混淆可能性。",
    suggestion: "上线前完成商标检索，调整名称与视觉识别，并规划核心类别注册。",
    background: "创业团队在校园市集中推广新品牌，投入物料后才发现同类服务已有近似商标。",
    focus: "近似商标、相同或类似服务、混淆可能性和善意使用抗辩空间。",
    scene: "学生创业品牌、校园服务平台、电商店铺和 App 名称。"
  },
  {
    title: "外观设计专利侵权",
    type: "专利权",
    risk: "中",
    summary: "硬件团队参考竞品外壳设计制作样机，整体视觉效果高度接近。",
    point: "外观设计专利关注产品整体视觉效果，不能只看局部差异。",
    suggestion: "进行外观专利检索，保留独立设计草图，调整易造成整体相似的设计元素。",
    background: "团队开发智能桌面设备，为降低模具成本参考竞品公开图片完成外壳设计。",
    focus: "普通消费者视角下的整体观察、综合判断和设计空间大小。",
    scene: "硬件样机、3D 打印外壳、包装容器和文创产品。"
  },
  {
    title: "商业秘密泄露",
    type: "商业秘密",
    risk: "高",
    summary: "成员离队后带走未公开客户名单与算法参数，另起项目并使用相同销售策略。",
    point: "商业秘密保护要求信息不为公众知悉、具有商业价值，并采取合理保密措施。",
    suggestion: "设置分级权限、签署保密协议、留存访问日志并明确离队交接义务。",
    background: "科研转化团队在共享网盘保存核心实验参数和潜在客户清单，未设置下载权限和水印。",
    focus: "信息秘密性、价值性、保密措施以及不正当获取或使用行为。",
    scene: "实验数据、客户资源、算法模型、报价表和商业计划书。"
  },
  {
    title: "科研成果转化中的专利归属",
    type: "专利权",
    risk: "低",
    summary: "师生共同完成技术方案并计划设立公司转化，但申请主体和收益分配尚未明确。",
    point: "需要判断是否属于职务发明，并结合学校科研项目和成果转化管理规定。",
    suggestion: "在申请前明确发明人、申请人、学校权益和团队收益分配。",
    background: "实验室项目获得竞赛奖项后，学生希望成立公司继续开发，导师建议先完成专利布局。",
    focus: "职务发明、学校资源使用、发明人署名、申请主体和转化收益。",
    scene: "科研项目、竞赛成果、校企合作和技术入股。"
  }
];

const typeFilters = ["全部", "著作权", "专利权", "商标权", "商业秘密"];
const riskFilters = ["全部", "低", "中", "高"];
const riskStyle = {
  低: "bg-emerald-50 text-emerald-700 border-emerald-200",
  中: "bg-amber-50 text-amber-700 border-amber-200",
  高: "bg-rose-50 text-rose-700 border-rose-200"
};

export default function CaseLibrary() {
  const [type, setType] = useState("全部");
  const [risk, setRisk] = useState("全部");
  const [keyword, setKeyword] = useState("");
  const [active, setActive] = useState(null);

  const filtered = useMemo(() => {
    const text = keyword.trim().toLowerCase();
    return cases.filter((item) => {
      const matchType = type === "全部" || item.type === type;
      const matchRisk = risk === "全部" || item.risk === risk;
      const matchText = !text || `${item.title}${item.summary}${item.point}${item.scene}`.toLowerCase().includes(text);
      return matchType && matchRisk && matchText;
    });
  }, [type, risk, keyword]);

  return (
    <section id="cases" className="section-shell">
      <p className="section-kicker">Case Library</p>
      <h2 className="section-title">案例库与详情弹窗</h2>
      <p className="section-subtitle">支持类型筛选、风险等级筛选和关键词检索，帮助用户把知识产权问题转化为可分析、可处理的风险线索。</p>

      <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto_auto]">
          <label className="relative block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input value={keyword} onChange={(event) => setKeyword(event.target.value)} placeholder="搜索 AI、开源、商标、科研成果..." className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-11 pr-4 outline-none transition focus:border-slate-500 focus:bg-white focus:ring-4 focus:ring-slate-100" />
          </label>
          <div className="flex flex-wrap gap-2">
            {typeFilters.map((item) => (
              <button key={item} onClick={() => setType(item)} className={`rounded-xl px-4 py-2 text-sm font-bold transition ${type === item ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>{item}</button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {riskFilters.map((item) => (
              <button key={item} onClick={() => setRisk(item)} className={`rounded-xl px-4 py-2 text-sm font-bold transition ${risk === item ? "bg-[#C8A45D] text-slate-950" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>{item}</button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item) => (
            <button key={item.title} onClick={() => setActive(item)} className="interactive-card flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 text-left">
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-700">{item.type}</span>
                <span className={`rounded-full border px-3 py-1 text-xs font-black ${riskStyle[item.risk]}`}>{item.risk}风险</span>
              </div>
              <h3 className="mt-4 text-lg font-black leading-7 text-slate-950">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.summary}</p>
              <p className="mt-4 text-sm leading-7 text-slate-700"><b>法律要点：</b>{item.point}</p>
              <p className="mt-auto pt-4 text-sm font-bold text-slate-950">点击查看详情</p>
            </button>
          ))}
        </div>

        {filtered.length === 0 && <div className="mt-6 rounded-2xl bg-slate-50 p-8 text-center text-slate-500">没有匹配案例，请更换关键词或筛选条件。</div>}
      </div>

      {active && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm" onClick={() => setActive(null)}>
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl md:p-8" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-700">{active.type}</span>
                <h3 className="mt-4 text-2xl font-black text-slate-950">{active.title}</h3>
              </div>
              <button onClick={() => setActive(null)} className="rounded-xl bg-slate-100 p-2 text-slate-600 hover:bg-slate-200" aria-label="关闭弹窗">
                <X size={20} />
              </button>
            </div>
            <div className={`mt-5 inline-flex items-center gap-2 rounded-2xl border px-4 py-2 text-sm font-black ${riskStyle[active.risk]}`}>
              <ShieldAlert size={17} />
              风险等级：{active.risk}
            </div>
            <div className="mt-6 grid gap-4">
              {[["案例背景", active.background], ["争议焦点", active.focus], ["涉及法律制度", active.type], ["法律要点", active.point], ["处理建议", active.suggestion], ["类似场景提醒", active.scene]].map(([label, text]) => (
                <div key={label} className="rounded-2xl bg-slate-50 p-5">
                  <p className="font-black text-slate-950">{label}</p>
                  <p className="mt-2 leading-8 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex gap-3 rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">
              <AlertTriangle className="mt-0.5 shrink-0" size={18} />
              本案例为虚构学习场景，仅供法律学习与风险初筛参考，不构成正式法律意见。
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
