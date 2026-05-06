import { useEffect, useState } from "react";
import { Menu, Scale, X } from "lucide-react";

const navItems = [
  ["首页", "hero"],
  ["知识分类", "categories"],
  ["学习路径", "learning"],
  ["案例库", "cases"],
  ["风险评估", "assessment"],
  ["AI 助手", "assistant"],
  ["数据看板", "dashboard"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const jumpTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition duration-300 ${scrolled ? "border-slate-200/80 bg-white/92 shadow-[0_14px_40px_rgba(15,23,42,0.08)] backdrop-blur-xl" : "border-white/10 bg-[#0b1020]/70 backdrop-blur-xl"}`}>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button onClick={() => jumpTo("hero")} className="flex items-center gap-3" aria-label="回到首页">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#111827] text-[#C8A45D] shadow-[0_12px_30px_rgba(15,23,42,0.25)] ring-1 ring-white/10">
            <Scale size={20} />
          </span>
          <span className="text-left">
            <span className={`block text-sm font-black leading-tight ${scrolled ? "text-slate-950" : "text-white"}`}>IP Guardian</span>
            <span className={`block text-xs font-bold leading-tight ${scrolled ? "text-slate-500" : "text-slate-300"}`}>智权护航</span>
          </span>
        </button>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map(([label, id]) => (
            <button key={id} onClick={() => jumpTo(id)} className={`rounded-full px-3.5 py-2 text-sm font-bold transition ${scrolled ? "text-slate-700 hover:bg-slate-100 hover:text-slate-950" : "text-slate-100 hover:bg-white/12 hover:text-white"}`}>
              {label}
            </button>
          ))}
        </div>

        <button onClick={() => setOpen((value) => !value)} className={`rounded-xl border p-2 shadow-sm lg:hidden ${scrolled ? "border-slate-200 bg-white text-slate-900" : "border-white/20 bg-white/10 text-white"}`} aria-label="切换导航">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-200/80 bg-white/96 px-4 py-3 shadow-xl backdrop-blur-xl lg:hidden">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2">
            {navItems.map(([label, id]) => (
              <button key={id} onClick={() => jumpTo(id)} className="rounded-xl bg-slate-50 px-3 py-3 text-left text-sm font-bold text-slate-800 transition hover:bg-slate-100">
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
