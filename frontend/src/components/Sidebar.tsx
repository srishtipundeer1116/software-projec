'use client';
import { Users, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
// import Image from 'next/image';  // ❌ Logo import removed
import { usePathname } from 'next/navigation';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const navItems = [
  { icon: Users, label: 'Study Groups', href: '/study-groups' },
];

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`${collapsed ? 'sidebar-collapsed w-16' : 'w-56'} transition-all duration-300 flex flex-col h-screen sticky top-0`}
      style={{ background: 'var(--surface)', borderRight: '1px solid var(--border)' }}
    >
      {/* Logo removed */}
      <div className="flex items-center justify-between px-3 py-4">
        {collapsed ? (
          <div className="mx-auto">
            {/* <Image
              src="/logo.png"
              alt="Emple"
              width={36}
              height={36}
              className="rounded-lg object-contain"
              style={{ mixBlendMode: 'lighten' }}
            /> */}
          </div>
        ) : (
          <>
            {/* <div className="flex items-center gap-0.5">
              <Image
                src="/logo.png"
                alt="Emple"
                width={52}
                height={52}
                className="object-contain"
                style={{ mixBlendMode: 'lighten' }}
              />  
             
              <span
                className="font-display font-extrabold tracking-tight"
                style={{ color: 'var(--orange)', fontSize: '28px', lineHeight: 1 }}
              >
                mple
              </span>
            </div> */}
            <button
              onClick={onToggle}
              className="p-1.5 rounded-lg hover:bg-[var(--surface2)] transition-colors"
              style={{ color: 'var(--muted2)' }}
            >
              <ChevronLeft size={16} />
            </button>
          </>
        )}
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 px-2 flex-1">
        {navItems.map(({ icon: Icon, label, href }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              data-tip={label}
              className="has-tip relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 font-medium text-sm"
              style={{
                background: active ? 'var(--orange-dim)' : undefined,
                color: active ? 'var(--orange)' : 'var(--muted2)',
              }}
            >
              <Icon size={18} strokeWidth={active ? 2.5 : 2} />
              {!collapsed && <span>{label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Expand button when collapsed */}
      {collapsed && (
        <button
          onClick={onToggle}
          className="mx-auto mb-5 p-2 rounded-lg hover:bg-[var(--surface2)] transition-colors"
          style={{ color: 'var(--muted2)' }}
        >
          <ChevronRight size={16} />
        </button>
      )}
    </aside>
  );
}