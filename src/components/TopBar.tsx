import React from 'react';
import { Search, Bell, Moon, Sun, Globe, User, Menu } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { Input } from './Input';
import { DropdownMenu } from './DropdownMenu';
interface TopBarProps {
  title: string;
  category: string;
}
export function TopBar({ title, category }: TopBarProps) {
  const { theme, toggleTheme, direction, toggleDirection } = useTheme();
  return (
    <header className="h-16 bg-[var(--color-bg-surface)] border-b border-[var(--color-border)] px-4 flex items-center justify-between sticky top-0 z-30 shadow-sm">
      {/* Left Side (Search & Breadcrumbs) */}
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <button className="md:hidden p-2 text-[var(--color-text-secondary)]">
          <Menu size={24} />
        </button>

        <div className="hidden md:block text-sm font-medium text-[var(--color-text-secondary)]">
          <span className="text-[var(--color-text-muted)]">{category}</span>
          <span className="mx-2">/</span>
          <span className="text-[var(--color-text-primary)]">{title}</span>
        </div>

        <div className="relative flex-1 max-w-xs hidden sm:block">
          <Input
            placeholder="ابحث عن منتج أو رقم الصنف..."
            startAdornment={
            <Search size={16} className="text-[var(--color-text-muted)]" />
            }
            className="bg-[var(--color-bg-primary)] border-transparent focus:bg-[var(--color-bg-surface)]" />

        </div>
      </div>

      {/* Right Side (Actions) */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Direction Toggle (Language) */}
        <button
          onClick={toggleDirection}
          className="p-2 rounded-full hover:bg-[var(--color-bg-hover)] text-[var(--color-text-secondary)] transition-colors"
          title={direction === 'rtl' ? 'Switch to English' : 'التبديل للعربية'}>

          <Globe size={20} />
          <span className="sr-only">Toggle Language</span>
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-[var(--color-bg-hover)] text-[var(--color-text-secondary)] transition-colors"
          title="Toggle Theme">

          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button className="p-2 rounded-full hover:bg-[var(--color-bg-hover)] text-[var(--color-text-secondary)] transition-colors">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[var(--color-error)] rounded-full border-2 border-[var(--color-bg-surface)]"></span>
          </button>
        </div>

        {/* User Profile */}
        <div className="border-l border-[var(--color-border)] pl-4 ml-2 rtl:border-l-0 rtl:border-r rtl:pl-0 rtl:pr-4 rtl:mr-2">
          <DropdownMenu
            trigger={
            <button className="flex items-center gap-2 hover:bg-[var(--color-bg-hover)] p-1.5 rounded-lg transition-colors">
                <div className="w-8 h-8 rounded-full bg-[var(--color-bg-primary)] flex items-center justify-center border border-[var(--color-border)]">
                  <User
                  size={16}
                  className="text-[var(--color-text-secondary)]" />

                </div>
                <div className="hidden md:block text-start">
                  <p className="text-xs font-bold text-[var(--color-text-primary)]">
                    متجر شي إن
                  </p>
                  <p className="text-[10px] text-[var(--color-text-muted)]">
                    مسؤول النظام
                  </p>
                </div>
              </button>
            }>

            <DropdownMenu.Item label="الملف الشخصي" icon={<User size={14} />} />
            <DropdownMenu.Item label="الإعدادات" />
            <DropdownMenu.Divider />
            <DropdownMenu.Item label="تسجيل الخروج" className="text-red-500" />
          </DropdownMenu>
        </div>
      </div>
    </header>);

}