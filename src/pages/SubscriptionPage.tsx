import React from 'react';
import { Card, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { Check } from 'lucide-react';
const plans = [
{
  name: 'البداية',
  price: '49',
  period: 'شهر',
  description: 'مناسبة للمتاجر الناشئة',
  features: [
  '50 منتج',
  '100 طلب شهرياً',
  'دعم فني عبر البريد',
  'تحديث يومي للمخزون'],

  color: 'bg-gray-50',
  btnVariant: 'secondary' as const
},
{
  name: 'النمو',
  price: '99',
  period: 'شهر',
  description: 'للمتاجر متوسطة الحجم',
  features: [
  '500 منتج',
  '500 طلب شهرياً',
  'دعم فني عبر الشات',
  'تحديث كل 12 ساعة',
  'ربط مع منصات متعددة'],

  color: 'bg-blue-50 border-blue-200',
  popular: true,
  btnVariant: 'primary' as const
},
{
  name: 'الازدهار',
  price: '199',
  period: 'شهر',
  description: 'مناسبة للمتاجر النشطة',
  features: [
  'منتجات غير محدودة',
  'طلبات غير محدودة',
  'دعم فني ذو أولوية',
  'تحديث كل 6 ساعات',
  'مدير حساب خاص'],

  color: 'bg-purple-50 border-purple-200',
  btnVariant: 'secondary' as const
}];

export function SubscriptionPage() {
  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-[var(--color-text-primary)]">
          اختر خطتك
        </h1>
        <p className="text-[var(--color-text-secondary)] mt-2">
          باقات مرنة تناسب حجم تجارتك وتساعدك على النمو
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan, index) =>
        <Card
          key={index}
          className={`relative border-none shadow-md hover:shadow-xl transition-shadow ${plan.popular ? 'ring-2 ring-blue-500' : ''}`}>

            {plan.popular &&
          <div className="absolute top-0 right-0 left-0 bg-blue-500 text-white text-xs font-bold text-center py-1 rounded-t-lg">
                الأكثر طلباً
              </div>
          }
            <CardContent className={`p-6 ${plan.popular ? 'pt-8' : ''}`}>
              <h3 className="text-xl font-bold text-[var(--color-text-primary)] text-center mb-2">
                {plan.name}
              </h3>
              <div className="flex justify-center items-baseline mb-4">
                <span className="text-4xl font-extrabold text-[var(--color-text-primary)]">
                  {plan.price}
                </span>
                <span className="text-[var(--color-text-muted)] mr-1">
                  ﷼ / {plan.period}
                </span>
              </div>
              <p className="text-center text-sm text-[var(--color-text-secondary)] mb-6">
                {plan.description}
              </p>

              <Button variant={plan.btnVariant} className="w-full mb-6">
                اشترك الآن
              </Button>

              <div className="space-y-3">
                {plan.features.map((feature, i) =>
              <div
                key={i}
                className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">

                    <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                      <Check size={12} className="text-green-600" />
                    </div>
                    {feature}
                  </div>
              )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>);

}