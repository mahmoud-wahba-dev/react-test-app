import React from 'react';
import { Card, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { CheckCircle } from 'lucide-react';
const platforms = [
{
  name: 'Salla',
  logo: 'https://cdn.assets.salla.sa/public/assets/logo/logo-dark.svg',
  status: 'connected',
  description: 'منصة سلة للتجارة الإلكترونية'
},
{
  name: 'Zid',
  logo: 'https://zid.sa/wp-content/themes/zid/assets/images/zid-logo.png',
  status: 'disconnected',
  description: 'منصة زد للتجارة الإلكترونية'
},
{
  name: 'Shopify',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/0/0e/Shopify_logo_2018.svg',
  status: 'disconnected',
  description: 'منصة شوبيفاي العالمية'
},
{
  name: 'WooCommerce',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/WooCommerce_logo.svg',
  status: 'disconnected',
  description: 'إضافة ووكومرس للوردبريس'
}];

export function IntegrationsPage() {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
          قنوات التكامل
        </h1>
        <p className="text-[var(--color-text-secondary)]">
          اربط متجرك مع منصات التجارة الإلكترونية المفضلة لديك
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {platforms.map((platform, index) =>
        <Card
          key={index}
          className="border-none shadow-sm hover:shadow-md transition-shadow">

            <CardContent className="p-6 flex flex-col items-center text-center h-full">
              <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center mb-4 p-4 border border-[var(--color-border-light)]">
                {/* Fallback for logos if URLs break, using text first letter */}
                <img
                src={platform.logo}
                alt={platform.name}
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement!.innerText = platform.name[0];
                }} />

              </div>

              <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-1">
                {platform.name}
              </h3>
              <p className="text-sm text-[var(--color-text-secondary)] mb-6 flex-1">
                {platform.description}
              </p>

              {platform.status === 'connected' ?
            <div className="w-full">
                  <div className="flex items-center justify-center gap-2 text-green-600 font-medium mb-3">
                    <CheckCircle size={18} />
                    <span>تم الربط بنجاح</span>
                  </div>
                  <Button
                variant="secondary"
                className="w-full text-red-600 hover:text-red-700 hover:bg-red-50 border-red-100">

                    إلغاء الربط
                  </Button>
                </div> :

            <Button className="w-full">ربط المنصة</Button>
            }
            </CardContent>
          </Card>
        )}
      </div>
    </div>);

}