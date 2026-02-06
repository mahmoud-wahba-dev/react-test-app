import React, { useState } from 'react';
import { ThemeProvider, useTheme } from './components/ThemeProvider';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { DashboardPage } from './pages/DashboardPage';
import { ProductsPage } from './pages/ProductsPage';
import { DigitalProductsPage } from './pages/DigitalProductsPage';
import { AddProductPage } from './pages/AddProductPage';
import { OrdersPage } from './pages/OrdersPage';
import { TrackingPage } from './pages/TrackingPage';
import { IntegrationsPage } from './pages/IntegrationsPage';
import { MicroServicesPage } from './pages/MicroServicesPage';
import { HelpPage } from './pages/HelpPage';
import { TutorialsPage } from './pages/TutorialsPage';
import { SubscriptionPage } from './pages/SubscriptionPage';
function AppContent() {
  const { direction } = useTheme();
  const [activePage, setActivePage] = useState('dashboard');
  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'products':
        return <ProductsPage />;
      case 'digital':
        return <DigitalProductsPage />;
      case 'add-trendibol':
        return <AddProductPage platform="Trendibol" />;
      case 'add-shein':
        return <AddProductPage platform="Shein" />;
      case 'add-namshi':
        return <AddProductPage platform="Namshi" />;
      case 'orders':
        return <OrdersPage />;
      case 'tracking':
        return <TrackingPage />;
      case 'integrations':
        return <IntegrationsPage />;
      case 'micro-services':
        return <MicroServicesPage />;
      case 'help':
        return <HelpPage />;
      case 'tutorials':
        return <TutorialsPage />;
      case 'subscription':
        return <SubscriptionPage />;
      default:
        return <DashboardPage />;
    }
  };
  const getPageTitle = () => {
    switch (activePage) {
      case 'dashboard':
        return {
          title: 'اللوحة الرئيسية',
          category: 'عام'
        };
      case 'products':
        return {
          title: 'منتجاتي',
          category: 'عام'
        };
      case 'digital':
        return {
          title: 'منتجات رقمية',
          category: 'المنتجات'
        };
      case 'add-trendibol':
        return {
          title: 'إضافة منتج تريندبول',
          category: 'المنتجات'
        };
      case 'add-shein':
        return {
          title: 'إضافة منتج شي إن',
          category: 'المنتجات'
        };
      case 'add-namshi':
        return {
          title: 'إضافة منتج نمشي',
          category: 'المنتجات'
        };
      case 'orders':
        return {
          title: 'الطلبات',
          category: 'الطلبات'
        };
      case 'tracking':
        return {
          title: 'تتبع الطلبات',
          category: 'الطلبات'
        };
      case 'integrations':
        return {
          title: 'قنوات التكامل',
          category: 'أدوات المستخدم'
        };
      case 'micro-services':
        return {
          title: 'خدمات مصغرة',
          category: 'أدوات المستخدم'
        };
      case 'help':
        return {
          title: 'المساعدة والدعم',
          category: 'المساعدة'
        };
      case 'tutorials':
        return {
          title: 'شروحات المنصة',
          category: 'المساعدة'
        };
      case 'subscription':
        return {
          title: 'الاشتراك',
          category: 'الإعدادات'
        };
      default:
        return {
          title: 'اللوحة الرئيسية',
          category: 'عام'
        };
    }
  };
  const pageInfo = getPageTitle();
  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] flex">
      {/* Sidebar */}
      <Sidebar activePage={activePage} onPageChange={setActivePage} />

      {/* Main Content Area */}
      <div
        className={`
          flex-1 flex flex-col min-h-screen transition-all duration-300
          ${direction === 'rtl' ? 'mr-20 lg:mr-64' : 'ml-20 lg:ml-64'}
        `}>

        <TopBar title={pageInfo.title} category={pageInfo.category} />

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-[var(--color-bg-primary)]">
          {renderPage()}
        </main>
      </div>
    </div>);

}
export function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>);

}