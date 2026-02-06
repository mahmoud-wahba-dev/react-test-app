import React from 'react';
import { Card, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Checkbox } from '../components/Checkbox';
import { Search, Filter, Download, Eye, Truck } from 'lucide-react';
const orders = [
{
  id: '#ORD-9384',
  customer: 'محمد العتيبي',
  date: '2024-02-04',
  total: '450.00 ﷼',
  status: 'pending',
  items: 3
},
{
  id: '#ORD-9383',
  customer: 'سارة الشمري',
  date: '2024-02-04',
  total: '120.00 ﷼',
  status: 'processing',
  items: 1
},
{
  id: '#ORD-9382',
  customer: 'عبدالله القحطاني',
  date: '2024-02-03',
  total: '890.00 ﷼',
  status: 'shipped',
  items: 5
},
{
  id: '#ORD-9381',
  customer: 'نورة الدوسري',
  date: '2024-02-03',
  total: '230.00 ﷼',
  status: 'delivered',
  items: 2
},
{
  id: '#ORD-9380',
  customer: 'فهد المطيري',
  date: '2024-02-02',
  total: '65.00 ﷼',
  status: 'cancelled',
  items: 1
}];

export function OrdersPage() {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
            الطلبات
          </h1>
          <p className="text-[var(--color-text-secondary)]">
            تتبع وإدارة طلبات العملاء
          </p>
        </div>
        <Button variant="secondary" leftIcon={<Download size={16} />}>
          تصدير CSV
        </Button>
      </div>

      <Card className="border-none shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1">
              <Input
                placeholder="بحث برقم الطلب أو اسم العميل..."
                startAdornment={
                <Search
                  size={16}
                  className="text-[var(--color-text-muted)]" />

                } />

            </div>
            <Button variant="secondary" leftIcon={<Filter size={16} />}>
              تصفية متقدمة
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
                    رقم الطلب
                  </th>
                  <th className="p-4 text-sm font-semibold text-[var(--color-text-secondary)]">
                    العميل
                  </th>
                  <th className="p-4 text-sm font-semibold text-[var(--color-text-secondary)]">
                    التاريخ
                  </th>
                  <th className="p-4 text-sm font-semibold text-[var(--color-text-secondary)]">
                    عدد العناصر
                  </th>
                  <th className="p-4 text-sm font-semibold text-[var(--color-text-secondary)]">
                    الإجمالي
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
                {orders.map((order) =>
                <tr
                  key={order.id}
                  className="hover:bg-[var(--color-bg-hover)] transition-colors">

                    <td className="p-4">
                      <Checkbox />
                    </td>
                    <td className="p-4 font-medium text-[var(--color-text-primary)]">
                      {order.id}
                    </td>
                    <td className="p-4 text-[var(--color-text-secondary)]">
                      {order.customer}
                    </td>
                    <td className="p-4 text-sm text-[var(--color-text-muted)]">
                      {order.date}
                    </td>
                    <td className="p-4 text-sm">{order.items}</td>
                    <td className="p-4 font-bold text-[var(--color-text-primary)]">
                      {order.total}
                    </td>
                    <td className="p-4">
                      <span
                      className={`px-2 py-1 text-xs font-medium rounded-full ${order.status === 'delivered' ? 'bg-green-100 text-green-700' : order.status === 'shipped' ? 'bg-blue-100 text-blue-700' : order.status === 'processing' ? 'bg-purple-100 text-purple-700' : order.status === 'cancelled' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>

                        {order.status === 'delivered' ?
                      'تم التوصيل' :
                      order.status === 'shipped' ?
                      'تم الشحن' :
                      order.status === 'processing' ?
                      'جاري التجهيز' :
                      order.status === 'cancelled' ?
                      'ملغي' :
                      'قيد الانتظار'}
                      </span>
                    </td>
                    <td className="p-4 flex gap-2">
                      <button
                      className="p-1.5 hover:bg-blue-50 text-blue-600 rounded"
                      title="عرض التفاصيل">

                        <Eye size={16} />
                      </button>
                      <button
                      className="p-1.5 hover:bg-green-50 text-green-600 rounded"
                      title="تتبع الشحنة">

                        <Truck size={16} />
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