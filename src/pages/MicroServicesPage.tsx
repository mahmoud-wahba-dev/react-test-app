import React from 'react';
import { Card, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import {
  Search,
  Palette,
  Globe,
  BarChart,
  ShoppingBag,
  Megaphone,
  Code } from
'lucide-react';
const services = [
{
  title: 'باقة تصميم متجر إلكتروني',
  price: '999 ﷼',
  originalPrice: '1499 ﷼',
  image:
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
  icon: Palette,
  category: 'تصميم'
},
{
  title: 'باقة (تهيئة + SEO) لمتجر إلكتروني',
  price: '1799 ﷼',
  originalPrice: '2999 ﷼',
  image:
  'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=400&h=250&fit=crop',
  icon: Globe,
  category: 'تسويق'
},
{
  title: 'إضافة منتجات وتعديل بياناتها',
  price: '250 ﷼',
  originalPrice: '450 ﷼',
  image:
  'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?w=400&h=250&fit=crop',
  icon: ShoppingBag,
  category: 'إدارة'
},
{
  title: 'اقتراح منتجات ترند ومربحة',
  price: '250 ﷼',
  originalPrice: '350 ﷼',
  image:
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
  icon: BarChart,
  category: 'استشارات'
},
{
  title: 'خدمة مدير المتجر',
  price: '1000 ﷼',
  originalPrice: '1499 ﷼',
  image:
  'https://images.unsplash.com/photo-1553877615-216b69d53cea?w=400&h=250&fit=crop',
  icon: User,
  category: 'إدارة'
},
{
  title: 'باقة إعلانات لمتجر على سلة',
  price: '500 ﷼',
  originalPrice: '750 ﷼',
  image:
  'https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=400&h=250&fit=crop',
  icon: Megaphone,
  category: 'تسويق'
}];

function User({ size }: {size: number;}) {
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

      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>);

}
export function MicroServicesPage() {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-[var(--color-text-primary)]">
          حلول التجار
        </h1>
        <p className="text-[var(--color-text-secondary)] mt-2 max-w-2xl mx-auto">
          مجموعة من الخدمات الاحترافية لمساعدتك في تنمية تجارتك وزيادة مبيعاتك،
          نقدمها لك بأفضل الأسعار.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) =>
        <Card
          key={index}
          className="overflow-hidden border-none shadow-md hover:shadow-lg transition-shadow group">

            <div className="relative h-48 overflow-hidden">
              <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />

              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-[var(--color-text-primary)]">
                {service.category}
              </div>
            </div>
            <CardContent className="p-5">
              <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-2 line-clamp-1">
                {service.title}
              </h3>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl font-bold text-[var(--color-accent-primary)]">
                  {service.price}
                </span>
                <span className="text-sm text-[var(--color-text-muted)] line-through">
                  {service.originalPrice}
                </span>
              </div>
              <div className="flex gap-2">
                <Button className="flex-1">اطلب الآن</Button>
                <Button variant="secondary">التفاصيل</Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>);

}