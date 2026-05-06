import { useState } from "react";
import { ArrowRight, ClipboardCheck } from "lucide-react";

const steps = [
  {
    title: "认识知识产权",
    concept: "理解知识产权是对智力成果和商业标识依法享有的专有权益。",
    question: "项目中的代码、海报、算法模型和品牌名称分别可能受到什么制度保护？",
    advice: "先按作品、技术方案、商业标识和未公开信息分类，再匹配著作权、专利、商标和商业秘密制度。"
  },
  {
    title: "确认保护对象",
    concept: "识别成果是否具备作品独创性、专利新颖性或商标显著性。",
    question: "路演材料、源代码、训练数据和产品 Logo 哪些需要保留原始文件？",
    advice: "建立关键素材清单，记录来源、作者、授权方式、版本和使用范围。"
  },
  {
    title: "判断权利归属",
    concept: "明确作品、技术成果或品牌标识的权利主体。",
    question: "团队共同开发的软件，著作权属于个人、团队还是学校？",
    advice: "提前通过书面协议明确成员贡献、署名方式、收益分配和后续转化规则。"
  },
  {
    title: "完成登记或申请",
    concept: "通过软件著作权登记、商标注册、专利申请等方式强化权利证明。",
    question: "创新项目准备公开发布前，是否需要先提交专利申请？",
    advice: "涉及可专利技术时，尽量在论文、比赛、路演公开前完成申请或保密评估。"
  },
  {
    title: "识别侵权风险",
    concept: "从授权链条、相似性、实施范围和保密措施四个维度排查风险。",
    question: "使用 GitHub 代码、网络字体、图片素材和竞品品牌名时会产生哪些风险？",
    advice: "核查开源协议、商用授权、商标近似和第三方专利，必要时替换或取得许可。"
  },
  {
    title: "选择维权路径",
    concept: "根据证据、成本和紧急程度选择协商、投诉、行政保护、诉讼或仲裁。",
    question: "发现他人抄袭项目成果或抢注品牌名后，应先做什么？",
    advice: "先固定证据，再评估权利基础和目标，避免情绪化公开争议影响后续处理。"
  }
];

export default function LearningPath() {
  const [active, setActive] = useState(2);
  const item = steps[active];

  return (
    <section id="learning" className="bg-white">
      <div className="section-shell">
        <p className="section-kicker">Learning Path</p>
        <h2 className="section-title">知识产权学习路径</h2>
        <p className="section-subtitle">按节点梳理从认识制度到风险识别和维权路径的完整闭环，帮助用户建立可执行的保护思路。</p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-3">
            {steps.map((step, index) => (
              <button key={step.title} onClick={() => setActive(index)} className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${active === index ? "border-slate-900 bg-slate-950 text-white shadow-lg shadow-slate-200" : "border-slate-200 bg-white text-slate-900 hover:border-slate-300 hover:bg-slate-50"}`}>
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-black ${active === index ? "bg-[#C8A45D] text-slate-950" : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"}`}>{index + 1}</span>
                <span className="flex-1 font-bold">{step.title}</span>
                <ArrowRight size={18} className={active === index ? "text-[#D7B56D]" : "text-slate-300"} />
              </button>
            ))}
          </div>

          <div className="rounded-3xl bg-slate-950 p-6 text-white shadow-glow md:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C8A45D] text-slate-950">
                <ClipboardCheck />
              </span>
              <div>
                <p className="text-sm font-bold text-[#D7B56D]">当前节点</p>
                <h3 className="text-2xl font-black">{item.title}</h3>
              </div>
            </div>
            {[["核心概念", item.concept], ["典型问题", item.question], ["实践建议", item.advice]].map(([label, text]) => (
              <div key={label} className="mt-6 rounded-2xl border border-white/10 bg-white/6 p-5">
                <p className="text-sm font-bold text-[#D7B56D]">{label}</p>
                <p className="mt-2 leading-8 text-slate-100">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
