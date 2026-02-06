import React from 'react';
import {
  TrendingUp,
  ShoppingBag,
  DollarSign,
  Package,
  MoreHorizontal,
  Filter,
  Download } from
'lucide-react';
import { Card, CardContent, CardHeader } from '../components/Card';
import { Button } from '../components/Button';
import { Checkbox } from '../components/Checkbox';
// Mock Data
const stats = [
{
  label: 'إجمالي المبيعات',
  value: '﷼ 201,022.85',
  trend: '+12%',
  trendUp: true,
  icon: DollarSign,
  color: 'text-blue-600',
  bg: 'bg-blue-50'
},
{
  label: 'إجمالي الطلبات',
  value: '1,572',
  trend: '+8%',
  trendUp: true,
  icon: ShoppingBag,
  color: 'text-purple-600',
  bg: 'bg-purple-50'
},
{
  label: 'نسبة الربح',
  value: '40% - 70%',
  trend: 'مستقر',
  trendUp: true,
  icon: TrendingUp,
  color: 'text-green-600',
  bg: 'bg-green-50'
},
{
  label: 'المنتجات المباعة',
  value: '2,555',
  trend: '+15%',
  trendUp: true,
  icon: Package,
  color: 'text-orange-600',
  bg: 'bg-orange-50'
}];

const recentOrders = [
{
  id: '#ORD-001',
  customer: 'أحمد محمد',
  amount: '﷼ 450.00',
  status: 'completed',
  date: '2023-10-25',
  source: 'SHEIN'
},
{
  id: '#ORD-002',
  customer: 'سارة علي',
  amount: '﷼ 120.50',
  status: 'pending',
  date: '2023-10-24',
  source: 'Namshi'
},
{
  id: '#ORD-003',
  customer: 'خالد عبدالله',
  amount: '﷼ 890.00',
  status: 'processing',
  date: '2023-10-24',
  source: 'Trendibol'
},
{
  id: '#ORD-004',
  customer: 'نورة سعد',
  amount: '﷼ 230.00',
  status: 'completed',
  date: '2023-10-23',
  source: 'SHEIN'
},
{
  id: '#ORD-005',
  customer: 'فهد العنزي',
  amount: '﷼ 65.00',
  status: 'cancelled',
  date: '2023-10-22',
  source: 'Namshi'
}];

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'completed':
      return (
        <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
          مكتمل
        </span>);

    case 'pending':
      return (
        <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-700 rounded-full">
          قيد الانتظار
        </span>);

    case 'processing':
      return (
        <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-full">
          جاري التجهيز
        </span>);

    case 'cancelled':
      return (
        <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-700 rounded-full">
          ملغي
        </span>);

    default:
      return (
        <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">
          {status}
        </span>);

  }
};
export function DashboardPage() {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
            مرحباً، متجر شي إن 👋
          </h1>
          <p className="text-[var(--color-text-secondary)] mt-1">
            إليك ملخص ما يحدث في متجرك اليوم.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Filter size={16} />}>
            تصفية
          </Button>
          <Button leftIcon={<Download size={16} />}>تصدير التقرير</Button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) =>
        <Card
          key={index}
          className="border-none shadow-sm hover:shadow-md transition-shadow">

            <CardContent className="p-5">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
                <span
                className={`text-xs font-medium px-2 py-1 rounded-full ${stat.trendUp ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>

                  {stat.trend}
                </span>
              </div>
              <div>
                <p className="text-sm text-[var(--color-text-muted)] font-medium mb-1">
                  {stat.label}
                </p>
                <h3 className="text-2xl font-bold text-[var(--color-text-primary)]">
                  {stat.value}
                </h3>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Charts & Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart Placeholder */}
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader
            title="تحليل المبيعات"
            subtitle="مقارنة المبيعات خلال الشهر الحالي" />

          <CardContent>
            <div className="h-64 w-full bg-[var(--color-bg-primary)] rounded-lg flex items-center justify-center border border-dashed border-[var(--color-border)]">
              <div className="text-center">
                <TrendingUp
                  size={48}
                  className="mx-auto text-[var(--color-text-muted)] mb-2 opacity-50" />

                <p className="text-[var(--color-text-muted)]">
                  مساحة الرسم البياني
                </p>
                <p className="text-xs text-[var(--color-text-secondary)] mt-1">
                  (سيتم ربطه لاحقاً بمكتبة الرسوم البيانية)
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Connected Platforms / Quick Actions */}
        <Card className="border-none shadow-sm">
          <CardHeader title="المنصات المتصلة" />
          <CardContent>
            <div className="space-y-4">
              {['SHEIN', 'Namshi', 'Trendibol'].map((platform, i) =>
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-lg border border-[var(--color-border-light)] hover:bg-[var(--color-bg-hover)] transition-colors">

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-500">
                      {platform[0]}
                    </div>
                    <div>
                      <p className="font-medium text-[var(--color-text-primary)]">
                        {platform}
                      </p>
                      <p className="text-xs text-[var(--color-text-muted)]">
                        متصل
                      </p>
                    </div>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                </div>
              )}

              <Button
                variant="secondary"
                className="w-full mt-4"
                leftIcon={<PlusCircle size={16} />}>

                ربط منصة جديدة
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders Table */}
      <Card className="border-none shadow-sm overflow-hidden">
        <CardHeader
          title="أحدث الطلبات"
          subtitle="قائمة بآخر 5 طلبات تم استلامها" />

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
                  المبلغ
                </th>
                <th className="p-4 text-sm font-semibold text-[var(--color-text-secondary)]">
                  الحالة
                </th>
                <th className="p-4 text-sm font-semibold text-[var(--color-text-secondary)]">
                  المصدر
                </th>
                <th className="p-4 text-sm font-semibold text-[var(--color-text-secondary)]">
                  التاريخ
                </th>
                <th className="p-4 text-sm font-semibold text-[var(--color-text-secondary)]">
                  إجراءات
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border-light)]">
              {recentOrders.map((order, i) =>
              <tr
                key={i}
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
                  <td className="p-4 font-bold text-[var(--color-text-primary)]">
                    {order.amount}
                  </td>
                  <td className="p-4">{getStatusBadge(order.status)}</td>
                  <td className="p-4 text-sm text-[var(--color-text-muted)]">
                    {order.source}
                  </td>
                  <td className="p-4 text-sm text-[var(--color-text-muted)]">
                    {order.date}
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
      </Card>
    </div>);

}
function PlusCircle({ size }: {size: number;}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round">

      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="16" />
      <line x1="8" y1="12" x2="16" y2="12" />
    </svg>);

}