import React from 'react';
import { Card, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Search, MapPin, Package, Clock, CheckCircle } from 'lucide-react';
export function TrackingPage() {
  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
          تتبع الطلبات
        </h1>
        <p className="text-[var(--color-text-secondary)]">
          أدخل رقم التتبع لمعرفة حالة شحنتك
        </p>
      </div>

      <Card className="border-none shadow-md mb-8">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="أدخل رقم التتبع (مثال: TRK-839201)"
                startAdornment={
                <Search
                  size={16}
                  className="text-[var(--color-text-muted)]" />

                }
                className="h-12 text-lg" />

            </div>
            <Button size="large" className="h-12 px-8">
              تتبع
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tracking Result Example */}
      <Card className="border-none shadow-sm overflow-hidden">
        <div className="bg-[var(--color-bg-hover)] p-4 border-b border-[var(--color-border)] flex justify-between items-center">
          <div>
            <p className="text-sm text-[var(--color-text-muted)]">رقم الشحنة</p>
            <p className="font-bold text-[var(--color-text-primary)]">
              TRK-839201
            </p>
          </div>
          <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-bold rounded-full">
            جاري التوصيل
          </span>
        </div>
        <CardContent className="p-6">
          <div className="relative border-r-2 border-[var(--color-border)] mr-3 space-y-8 py-2">
            <div className="relative flex items-start gap-4 mr-[-9px]">
              <div className="w-4 h-4 rounded-full bg-green-500 ring-4 ring-green-100 shrink-0 mt-1"></div>
              <div>
                <p className="font-bold text-[var(--color-text-primary)]">
                  تم استلام الطلب من المتجر
                </p>
                <p className="text-sm text-[var(--color-text-muted)]">
                  الرياض، المملكة العربية السعودية
                </p>
                <p className="text-xs text-[var(--color-text-muted)] mt-1">
                  04 فبراير 2024 - 09:30 ص
                </p>
              </div>
            </div>

            <div className="relative flex items-start gap-4 mr-[-9px]">
              <div className="w-4 h-4 rounded-full bg-green-500 ring-4 ring-green-100 shrink-0 mt-1"></div>
              <div>
                <p className="font-bold text-[var(--color-text-primary)]">
                  وصلت إلى مركز التوزيع
                </p>
                <p className="text-sm text-[var(--color-text-muted)]">
                  جدة، المملكة العربية السعودية
                </p>
                <p className="text-xs text-[var(--color-text-muted)] mt-1">
                  05 فبراير 2024 - 02:15 م
                </p>
              </div>
            </div>

            <div className="relative flex items-start gap-4 mr-[-9px]">
              <div className="w-4 h-4 rounded-full bg-blue-500 ring-4 ring-blue-100 shrink-0 mt-1 animate-pulse"></div>
              <div>
                <p className="font-bold text-blue-600">خرجت للتوصيل</p>
                <p className="text-sm text-[var(--color-text-muted)]">
                  المندوب: أحمد (055xxxxxxx)
                </p>
                <p className="text-xs text-[var(--color-text-muted)] mt-1">
                  06 فبراير 2024 - 08:00 ص
                </p>
              </div>
            </div>

            <div className="relative flex items-start gap-4 mr-[-9px]">
              <div className="w-4 h-4 rounded-full bg-[var(--color-border)] shrink-0 mt-1"></div>
              <div>
                <p className="font-medium text-[var(--color-text-muted)]">
                  تم التوصيل
                </p>
                <p className="text-sm text-[var(--color-text-muted)]">
                  المتوقع: 06 فبراير 2024
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>);

}