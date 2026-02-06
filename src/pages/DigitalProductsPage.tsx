import React from 'react';
import { Card, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Search, Plus, FileDigit, Download } from 'lucide-react';
const digitalProducts = [
{
  id: 1,
  name: 'كتاب تعلم التجارة الإلكترونية',
  type: 'PDF',
  price: '49 ﷼',
  sales: 120,
  status: 'active'
},
{
  id: 2,
  name: 'قالب تصميم فوتوشوب',
  type: 'PSD',
  price: '25 ﷼',
  sales: 45,
  status: 'active'
},
{
  id: 3,
  name: 'دورة التسويق الرقمي',
  type: 'Video Course',
  price: '199 ﷼',
  sales: 89,
  status: 'active'
}];

export function DigitalProductsPage() {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
            منتجات رقمية
          </h1>
          <p className="text-[var(--color-text-secondary)]">
            بيع الكتب الإلكترونية، الدورات، والملفات
          </p>
        </div>
        <Button leftIcon={<Plus size={16} />}>إضافة منتج رقمي</Button>
      </div>

      <Card className="border-none shadow-sm">
        <CardContent className="p-4">
          <div className="flex gap-4 mb-6">
            <div className="flex-1">
              <Input
                placeholder="بحث..."
                startAdornment={<Search size={16} />} />

            </div>
          </div>

          <div className="space-y-4">
            {digitalProducts.map((product) =>
            <div
              key={product.id}
              className="flex items-center justify-between p-4 border border-[var(--color-border-light)] rounded-lg hover:bg-[var(--color-bg-hover)] transition-colors">

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                    <FileDigit size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[var(--color-text-primary)]">
                      {product.name}
                    </h3>
                    <div className="flex gap-3 text-xs text-[var(--color-text-muted)]">
                      <span>{product.type}</span>
                      <span>•</span>
                      <span>{product.sales} مبيعات</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-bold text-[var(--color-text-primary)]">
                    {product.price}
                  </span>
                  <Button
                  variant="secondary"
                  size="small"
                  leftIcon={<Download size={14} />}>

                    تحميل
                  </Button>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>);

}