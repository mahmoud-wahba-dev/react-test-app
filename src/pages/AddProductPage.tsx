import React from 'react';
import { Card, CardHeader, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Link2, AlertCircle } from 'lucide-react';
interface AddProductPageProps {
  platform: 'Shein' | 'Namshi' | 'Trendibol';
}
export function AddProductPage({ platform }: AddProductPageProps) {
  return (
    <div className="p-6 space-y-6 max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
          إضافة منتج من {platform}
        </h1>
        <p className="text-[var(--color-text-secondary)] mt-2">
          قم بنسخ رابط المنتج من موقع {platform} ولصقه هنا لاستيراد البيانات
          تلقائياً
        </p>
      </div>

      <Card className="border-none shadow-md">
        <CardHeader title="رابط المنتج" />
        <CardContent className="space-y-6">
          <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex items-start gap-3">
            <AlertCircle className="text-blue-500 shrink-0 mt-0.5" size={20} />
            <p className="text-sm text-blue-700">
              تأكد من أن المنتج متاح للشحن إلى المملكة العربية السعودية وأن
              العملة محددة بالريال السعودي للحصول على أسعار دقيقة.
            </p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-[var(--color-text-primary)]">
              رابط المنتج (URL)
            </label>
            <div className="flex gap-2">
              <div className="flex-1">
                <Input
                  placeholder={`https://www.${platform.toLowerCase()}.com/product...`}
                  startAdornment={
                  <Link2
                    size={16}
                    className="text-[var(--color-text-muted)]" />

                  } />

              </div>
              <Button>استيراد</Button>
            </div>
            <p className="text-xs text-[var(--color-text-muted)]">
              سيتم جلب الصور والعنوان والوصف والسعر تلقائياً.
            </p>
          </div>

          <div className="pt-4 border-t border-[var(--color-border-light)]">
            <h3 className="text-sm font-medium text-[var(--color-text-primary)] mb-4">
              أحدث المنتجات المستوردة
            </h3>
            <div className="text-center py-8 text-[var(--color-text-muted)] bg-[var(--color-bg-primary)] rounded-lg border border-dashed border-[var(--color-border)]">
              لا توجد عمليات استيراد حديثة
            </div>
          </div>
        </CardContent>
      </Card>
    </div>);

}