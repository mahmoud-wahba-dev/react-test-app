import React from 'react';
import { Card, CardHeader, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Checkbox } from '../components/Checkbox';
import { Search, Plus, Filter, MoreHorizontal } from 'lucide-react';
const products = [
{
  id: 1,
  name: 'فستان صيفي مزهر',
  sku: 'SKU-10293',
  price: '120 ﷼',
  stock: 45,
  image:
  'https://images.unsplash.com/photo-1515347619252-60a6bf4fffce?w=100&h=100&fit=crop',
  status: 'active'
},
{
  id: 2,
  name: 'حقيبة يد جلدية',
  sku: 'SKU-20394',
  price: '250 ﷼',
  stock: 12,
  image:
  'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=100&h=100&fit=crop',
  status: 'active'
},
{
  id: 3,
  name: 'حذاء رياضي مريح',
  sku: 'SKU-30485',
  price: '180 ﷼',
  stock: 0,
  image:
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop',
  status: 'out_of_stock'
},
{
  id: 4,
  name: 'نظارة شمسية كلاسيكية',
  sku: 'SKU-40596',
  price: '85 ﷼',
  stock: 100,
  image:
  'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=100&h=100&fit=crop',
  status: 'active'
},
{
  id: 5,
  name: 'ساعة يد رجالية',
  sku: 'SKU-50607',
  price: '450 ﷼',
  stock: 8,
  image:
  'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=100&h=100&fit=crop',
  status: 'low_stock'
}];

export function ProductsPage() {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
            منتجاتي
          </h1>
          <p className="text-[var(--color-text-secondary)]">
            إدارة جميع المنتجات في متجرك
          </p>
        </div>
        <Button leftIcon={<Plus size={16} />}>إضافة منتج جديد</Button>
      </div>

      <Card className="border-none shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1">
              <Input
                placeholder="البحث عن منتج..."
                startAdornment={
                <Search
                  size={16}
                  className="text-[var(--color-text-muted)]" />

                } />

            </div>
            <Button variant="secondary" leftIcon={<Filter size={16} />}>
              تصفية
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead className="bg-[var(--color-bg-hover)] border-y border-[var(--color-border)]">
                <tr>
                  <th className="p-4 w-10">
                    <Checkbox />
                  </th>
                  <th className="p-4 text-sm font-semibold text-[var(--color-text-secondary)]">
                    المنتج
                  </th>
                  <th className="p-4 text-sm font-semibold text-[var(--color-text-secondary)]">
                    رمز SKU
                  </th>
                  <th className="p-4 text-sm font-semibold text-[var(--color-text-secondary)]">
                    السعر
                  </th>
                  <th className="p-4 text-sm font-semibold text-[var(--color-text-secondary)]">
                    المخزون
                  </th>
                  <th className="p-4 text-sm font-semibold text-[var(--color-text-secondary)]">
                    الحالة
                  </th>
                  <th className="p-4 text-sm font-semibold text-[var(--color-text-secondary)]">
                    إجراءات
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border-light)]">
                {products.map((product) =>
                <tr
                  key={product.id}
                  className="hover:bg-[var(--color-bg-hover)] transition-colors">

                    <td className="p-4">
                      <Checkbox />
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                        src={product.image}
                        alt={product.name}
                        className="w-10 h-10 rounded-lg object-cover border border-[var(--color-border)]" />

                        <span className="font-medium text-[var(--color-text-primary)]">
                          {product.name}
                        </span>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-[var(--color-text-muted)]">
                      {product.sku}
                    </td>
                    <td className="p-4 font-bold text-[var(--color-text-primary)]">
                      {product.price}
                    </td>
                    <td className="p-4 text-sm">{product.stock} قطعة</td>
                    <td className="p-4">
                      <span
                      className={`px-2 py-1 text-xs font-medium rounded-full ${product.status === 'active' ? 'bg-green-100 text-green-700' : product.status === 'out_of_stock' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>

                        {product.status === 'active' ?
                      'نشط' :
                      product.status === 'out_of_stock' ?
                      'نفذت الكمية' :
                      'منخفض'}
                      </span>
                    </td>
                    <td className="p-4">
                      <button className="p-1 hover:bg-gray-100 rounded text-[var(--color-text-muted)]">
                        <MoreHorizontal size={16} />
                      </button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>);

}