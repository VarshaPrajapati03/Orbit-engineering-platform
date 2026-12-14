import { NavLink } from "react-router-dom";
import {
  Activity,
  Bot,
  ClipboardCheck,
  GraduationCap,
  LayoutDashboard,
  PanelLeftClose,
  Sparkles,
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigationItems = [
  { label: "Dashboard", path: "/", icon: LayoutDashboard, end: true },
  { label: "Learners", path: "/learners", icon: GraduationCap },
  { label: "Assessments", path: "/assessments", icon: ClipboardCheck },
  { label: "AI Assistant", path: "/ai-assistant", icon: Bot },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
    >
      {/* Brand */}
      <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orbit-primary text-white">
            <Activity size={22} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              ORBIT
            </h1>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              Engineering Enablement
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
          aria-label="Close sidebar"
        >
          <PanelLeftClose size={20} />
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-4 py-6">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Workspace
        </p>

        <nav className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-violet-50 text-orbit-primary"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`
                }
              >
                <Icon size={19} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom card */}
      <div className="m-4 rounded-2xl bg-slate-900 p-4 text-white">
        <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
          <Sparkles size={18} />
        </div>
        <p className="text-sm font-semibold">Powered by ORBIT AI</p>
        <p className="mt-1 text-xs leading-relaxed text-slate-400">
          Your intelligent engineering enablement workspace.
        </p>
      </div>

      <div className="border-t border-slate-100 px-6 py-4">
        <p className="text-xs text-slate-400">ORBIT Platform · v1.0</p>
      </div>
    </aside>
  );
}
