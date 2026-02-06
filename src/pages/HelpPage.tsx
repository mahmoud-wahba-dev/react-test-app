import React from 'react';
import { Card, CardHeader, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Search, Plus, MessageSquare } from 'lucide-react';
export function HelpPage() {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
          التذاكر والدعم
        </h1>
        <Button leftIcon={<Plus size={16} />}>إنشاء تذكرة جديدة</Button>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader title="تصفية التذاكر" />
        <CardContent>
          <div className="flex gap-4 mb-6">
            <div className="flex-1">
              <Input
                placeholder="ابحث برقم التذكرة..."
                startAdornment={<Search size={16} />} />

            </div>
            <Button>بحث</Button>
          </div>

          <div className="text-center py-16 bg-[var(--color-bg-primary)] rounded-lg border border-dashed border-[var(--color-border)]">
            <MessageSquare
              size={48}
              className="mx-auto text-[var(--color-text-muted)] mb-4 opacity-50" />

            <h3 className="text-lg font-medium text-[var(--color-text-primary)]">
              لا توجد تذاكر حالياً
            </h3>
            <p className="text-[var(--color-text-secondary)] mt-1">
              لم تقم بإنشاء أي تذاكر دعم فني حتى الآن.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>);

}