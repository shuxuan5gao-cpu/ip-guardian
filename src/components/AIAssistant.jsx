import { useEffect, useState } from "react";
import { Bot, Send, UserRound } from "lucide-react";

const qa = [
  {
    q: "AI 生成图片是否享有著作权？",
    a: "争议焦点通常在于是否存在人的独创性表达。如果创作者只是输入简单提示词，权利认定可能存在不确定性；如果进行了复杂提示设计、筛选、修改和后期加工，则更可能体现人的创作贡献。建议保存提示词、生成版本、修改记录和平台授权条款。"
  },
  {
    q: "学生团队项目的专利权归谁？",
    a: "通常要看是否属于职务发明、是否使用学校资源、是否存在项目协议。团队成员之间应提前约定发明人署名、申请主体、费用承担和收益分配；高校科研项目还可能受到学校成果转化规定影响。"
  },
  {
    q: "使用 GitHub 开源代码会侵权吗？",
    a: "开源代码可以使用，但必须遵守许可证。MIT、Apache、GPL 等协议义务不同，可能涉及保留版权声明、公开衍生作品或标明修改内容。建议建立依赖清单，逐项核查协议和商用边界。"
  },
  {
    q: "商标近似怎么判断？",
    a: "一般会结合文字读音、字形、含义、图形构成、商品服务类别和相关公众注意力综合判断。核心问题是是否容易导致混淆。团队在确定名称前应先做商标检索，并避免与同类品牌过度接近。"
  },
  {
    q: "商业计划书泄露算商业秘密侵权吗？",
    a: "不一定。商业秘密需要满足不为公众知悉、具有商业价值，并且权利人采取了合理保密措施。如果计划书包含客户名单、报价策略、技术路线等未公开信息，且设置了 NDA、权限控制或水印，保护基础会更充分。"
  }
];

export default function AIAssistant() {
  const [selected, setSelected] = useState(qa[0]);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    setTyped("");
    let index = 0;
    const timer = setInterval(() => {
      index += 1;
      setTyped(selected.a.slice(0, index));
      if (index >= selected.a.length) clearInterval(timer);
    }, 18);
    return () => clearInterval(timer);
  }, [selected]);

  return (
    <section id="assistant" className="section-shell">
      <p className="section-kicker">AI Legal Assistant</p>
      <h2 className="section-title">AI 法律助手</h2>
      <p className="section-subtitle">点击快捷问题即可生成用户气泡和助手回复，并带有逐字显示效果，适合作为知识产权学习与风险初筛的智能辅助入口。</p>

      <div className="mt-10 grid gap-6 lg:grid-cols-[0.42fr_0.58fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60">
          <p className="px-2 text-sm font-black text-slate-500">快捷问题</p>
          <div className="mt-4 space-y-3">
            {qa.map((item) => (
              <button key={item.q} onClick={() => setSelected(item)} className={`w-full rounded-2xl p-4 text-left text-sm font-bold leading-6 transition ${selected.q === item.q ? "bg-slate-950 text-white shadow-lg shadow-slate-950/20" : "bg-slate-50 text-slate-700 hover:bg-slate-100"}`}>
                {item.q}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 shadow-glow">
          <div className="flex items-center justify-between border-b border-white/10 bg-white/6 px-5 py-4">
            <div className="flex items-center gap-3 text-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C8A45D] text-slate-950"><Bot size={20} /></span>
              <div>
                <p className="font-black">IP Guardian Assistant</p>
                <p className="text-xs text-slate-300">智能问答 · 法律学习辅助</p>
              </div>
            </div>
            <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold text-emerald-200">Online</span>
          </div>

          <div className="min-h-[420px] space-y-5 p-5">
            <div className="flex justify-end gap-3">
              <div className="max-w-[82%] rounded-3xl rounded-tr-md bg-slate-700 px-5 py-4 text-sm leading-7 text-white">{selected.q}</div>
              <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-700 text-white"><UserRound size={17} /></span>
            </div>
            <div className="flex gap-3">
              <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#C8A45D] text-slate-950"><Bot size={17} /></span>
              <div className="max-w-[88%] rounded-3xl rounded-tl-md bg-white px-5 py-4 text-sm leading-7 text-slate-700">
                <span className={typed.length < selected.a.length ? "typing-caret" : ""}>{typed}</span>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 p-4">
            <div className="flex items-center gap-3 rounded-2xl bg-white/8 px-4 py-3 text-slate-300">
              <span className="flex-1 text-sm">本模块内容仅供法律学习与风险初筛参考，不构成正式法律意见。</span>
              <button className="rounded-xl bg-[#C8A45D] p-2 text-slate-950" aria-label="发送"><Send size={17} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
