import React, { useState } from 'react';
import {
  LayoutDashboard,
  Package,
  FileDigit,
  PlusCircle,
  ShoppingCart,
  MapPin,
  Link2,
  Sparkles,
  HelpCircle,
  BookOpen,
  CreditCard,
  LogOut,
  ChevronDown,
  ChevronRight,
  ChevronLeft } from
'lucide-react';
import { useTheme } from './ThemeProvider';
interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  isActive?: boolean;
  isCollapsed?: boolean;
  hasNewBadge?: boolean;
  onClick?: () => void;
}
function SidebarItem({
  icon: Icon,
  label,
  isActive,
  isCollapsed,
  hasNewBadge,
  onClick
}: SidebarItemProps) {
  return (
    <button
      onClick={onClick}
      className={`
        w-full flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-200 group
        ${isActive ? 'bg-[var(--color-accent-primary)] text-white' : 'text-[var(--color-text-sidebar)] hover:bg-[var(--color-bg-hover)] hover:bg-opacity-10 hover:text-white'}
        ${isCollapsed ? 'justify-center' : ''}
      `}
      title={isCollapsed ? label : undefined}>

      <Icon
        size={20}
        className={`flex-shrink-0 ${isActive ? 'text-white' : 'text-current'}`} />


      {!isCollapsed &&
      <span className="flex-1 text-start text-sm font-medium truncate">
          {label}
        </span>
      }

      {!isCollapsed && hasNewBadge &&
      <span className="px-1.5 py-0.5 text-[10px] font-bold bg-[var(--color-error)] text-white rounded-full">
          NEW
        </span>
      }
    </button>);

}
interface SidebarGroupProps {
  title: string;
  children: React.ReactNode;
  isCollapsed: boolean;
}
function SidebarGroup({ title, children, isCollapsed }: SidebarGroupProps) {
  const [isOpen, setIsOpen] = useState(true);
  const { direction } = useTheme();
  const ChevronIcon = isOpen ?
  ChevronDown :
  direction === 'rtl' ?
  ChevronLeft :
  ChevronRight;
  if (isCollapsed) {
    return <div className="space-y-1 mb-4">{children}</div>;
  }
  return (
    <div className="mb-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-3 mb-2 text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider hover:text-white transition-colors">

        <span>{title}</span>
        <ChevronIcon size={14} />
      </button>

      <div
        className={`space-y-1 overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>

        {children}
      </div>
    </div>);

}
interface SidebarProps {
  activePage: string;
  onPageChange: (page: string) => void;
}
export function Sidebar({ activePage, onPageChange }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { direction } = useTheme();
  const toggleSidebar = () => setIsCollapsed(!isCollapsed);
  return (
    <aside
      className={`
        fixed top-0 bottom-0 z-40 flex flex-col
        bg-[var(--color-bg-sidebar)] border-r border-[var(--color-border)]
        transition-all duration-300 ease-in-out
        ${direction === 'rtl' ? 'right-0 border-l border-r-0' : 'left-0 border-r'}
        ${isCollapsed ? 'w-20' : 'w-64'}
      `}>

      {/* Logo Area */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-white/10">
        {!isCollapsed &&
        <div className="flex items-center gap-3">
            <img
            src="/mahlak-shein-logo.png"
            alt="Mahlak Shein"
            className="h-8 w-auto object-contain" />

          </div>
        }
        {isCollapsed &&
        <img
          src="/mahlak-shein-logo.png"
          alt="Logo"
          className="h-8 w-8 object-contain mx-auto" />

        }

        <button
          onClick={toggleSidebar}
          className="p-1.5 rounded-md text-[var(--color-text-muted)] hover:text-white hover:bg-white/10 transition-colors absolute top-4 ltr:right-[-12px] rtl:left-[-12px] bg-[var(--color-bg-sidebar)] border border-white/10 shadow-sm z-50 hidden md:flex">

          {direction === 'rtl' ?
          isCollapsed ?
          <ChevronLeft size={14} /> :

          <ChevronRight size={14} /> :

          isCollapsed ?
          <ChevronRight size={14} /> :

          <ChevronLeft size={14} />
          }
        </button>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 overflow-y-auto py-6 px-3 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
        <SidebarGroup title="عام" isCollapsed={isCollapsed}>
          <SidebarItem
            icon={LayoutDashboard}
            label="اللوحة الرئيسية"
            isActive={activePage === 'dashboard'}
            onClick={() => onPageChange('dashboard')}
            isCollapsed={isCollapsed} />

          <SidebarItem
            icon={Package}
            label="منتجاتي"
            isActive={activePage === 'products'}
            onClick={() => onPageChange('products')}
            isCollapsed={isCollapsed} />

        </SidebarGroup>

        <SidebarGroup title="المنتجات" isCollapsed={isCollapsed}>
          <SidebarItem
            icon={FileDigit}
            label="منتجات رقمية"
            isActive={activePage === 'digital'}
            onClick={() => onPageChange('digital')}
            isCollapsed={isCollapsed} />

          <SidebarItem
            icon={PlusCircle}
            label="إضافة منتج تريندبول"
            isActive={activePage === 'add-trendibol'}
            onClick={() => onPageChange('add-trendibol')}
            isCollapsed={isCollapsed} />

          <SidebarItem
            icon={PlusCircle}
            label="إضافة منتج شي إن"
            isActive={activePage === 'add-shein'}
            onClick={() => onPageChange('add-shein')}
            isCollapsed={isCollapsed} />

          <SidebarItem
            icon={PlusCircle}
            label="إضافة منتج نمشي"
            isActive={activePage === 'add-namshi'}
            onClick={() => onPageChange('add-namshi')}
            isCollapsed={isCollapsed} />

        </SidebarGroup>

        <SidebarGroup title="الطلبات" isCollapsed={isCollapsed}>
          <SidebarItem
            icon={ShoppingCart}
            label="الطلبات"
            isActive={activePage === 'orders'}
            onClick={() => onPageChange('orders')}
            isCollapsed={isCollapsed} />

          <SidebarItem
            icon={MapPin}
            label="تتبع الطلبات"
            isActive={activePage === 'tracking'}
            onClick={() => onPageChange('tracking')}
            isCollapsed={isCollapsed}
            hasNewBadge />

        </SidebarGroup>

        <SidebarGroup title="أدوات المستخدم" isCollapsed={isCollapsed}>
          <SidebarItem
            icon={Link2}
            label="قنوات التكامل"
            isActive={activePage === 'integrations'}
            onClick={() => onPageChange('integrations')}
            isCollapsed={isCollapsed}
            hasNewBadge />

          <SidebarItem
            icon={Sparkles}
            label="خدمات مصغرة"
            isActive={activePage === 'micro-services'}
            onClick={() => onPageChange('micro-services')}
            isCollapsed={isCollapsed} />

        </SidebarGroup>

        <SidebarGroup title="المساعدة" isCollapsed={isCollapsed}>
          <SidebarItem
            icon={HelpCircle}
            label="المساعدة والدعم"
            isActive={activePage === 'help'}
            onClick={() => onPageChange('help')}
            isCollapsed={isCollapsed} />

          <SidebarItem
            icon={BookOpen}
            label="شروحات المنصة"
            isActive={activePage === 'tutorials'}
            onClick={() => onPageChange('tutorials')}
            isCollapsed={isCollapsed} />

        </SidebarGroup>

        <SidebarGroup title="الإعدادات" isCollapsed={isCollapsed}>
          <SidebarItem
            icon={CreditCard}
            label="الاشتراك"
            isActive={activePage === 'subscription'}
            onClick={() => onPageChange('subscription')}
            isCollapsed={isCollapsed} />

        </SidebarGroup>
      </div>

      {/* User / Logout Area */}
      <div className="p-4 border-t border-white/10 bg-[var(--color-bg-sidebar)]">
        {!isCollapsed ?
        <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
              MS
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium text-white truncate">
                متجر شي إن
              </p>
              <p className="text-xs text-[var(--color-text-muted)] truncate">
                store@example.com
              </p>
            </div>
          </div> :

        <div className="flex justify-center mb-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
              MS
            </div>
          </div>
        }

        <button
          className={`
            w-full flex items-center gap-3 px-3 py-2 rounded-md text-[var(--color-error-light)] hover:bg-[var(--color-error)] hover:bg-opacity-10 hover:text-[var(--color-error)] transition-colors
            ${isCollapsed ? 'justify-center' : ''}
          `}>

          <LogOut size={20} />
          {!isCollapsed &&
          <span className="text-sm font-medium">تسجيل الخروج</span>
          }
        </button>
      </div>
    </aside>);

}