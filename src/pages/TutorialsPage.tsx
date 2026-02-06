import React from 'react';
import { Card, CardContent } from '../components/Card';
import { Play } from 'lucide-react';
const videos = [
{
  title: 'طريقة ربط علي اكسبريس بأوتو دروب',
  duration: '05:30',
  thumbnail:
  'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=225&fit=crop'
},
{
  title: 'شرح لوحة تحكم أوتو دروب الجديدة',
  duration: '08:15',
  thumbnail:
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=225&fit=crop'
},
{
  title: 'طريقة إضافة منتجات علي اكسبريس',
  duration: '04:20',
  thumbnail:
  'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?w=400&h=225&fit=crop'
},
{
  title: 'طريقة استرجاع طلبات علي اكسبريس',
  duration: '03:45',
  thumbnail:
  'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=400&h=225&fit=crop'
},
{
  title: 'طريقة إتمام طلبات علي اكسبريس',
  duration: '06:10',
  thumbnail:
  'https://images.unsplash.com/photo-1556742111-a301076d9d18?w=400&h=225&fit=crop'
},
{
  title: 'طريقة الاستفسار أو استرجاع طلب',
  duration: '02:50',
  thumbnail:
  'https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=400&h=225&fit=crop'
}];

export function TutorialsPage() {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
          فيديوهات تعليمية
        </h1>
        <p className="text-[var(--color-text-secondary)]">
          شروحات مفصلة لكيفية استخدام المنصة وتحقيق أقصى استفادة
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((video, index) =>
        <Card
          key={index}
          className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow group cursor-pointer">

            <div className="relative aspect-video bg-black">
              <img
              src={video.thumbnail}
              alt={video.title}
              className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity" />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                  <Play size={20} fill="currentColor" className="ml-1" />
                </div>
              </div>
              <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                {video.duration}
              </div>
            </div>
            <CardContent className="p-4">
              <h3 className="font-bold text-[var(--color-text-primary)] line-clamp-2">
                {video.title}
              </h3>
            </CardContent>
          </Card>
        )}
      </div>
    </div>);

}