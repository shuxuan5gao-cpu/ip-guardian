import { Scale } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C8A45D] text-slate-950">
            <Scale />
          </span>
          <div>
            <p className="font-black">智权护航 IP Guardian</p>
            <p className="text-sm text-slate-300">知识产权保护创新，法律科技赋能实践。</p>
          </div>
        </div>
        <div className="text-sm leading-7 text-slate-300 md:text-right">
          <p>© 2026 IP Guardian. All rights reserved.</p>
          <p>内容仅供学习与风险初筛参考，不构成正式法律意见。</p>
        </div>
      </div>
    </footer>
  );
}
