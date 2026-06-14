'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function SideNavBar() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Operations Overview', path: '/', icon: 'dashboard' },
    { name: 'Procurement Requests', path: '/procurement-workflow', icon: 'shopping_cart' },
    { name: 'Logistics Tracking', path: '/logistics-tracking', icon: 'local_shipping' },
    { name: 'Financial Reports', path: '/financial-reports', icon: 'payments' },
  ];

  return (
    <aside className="w-sidebar-width h-screen fixed left-0 top-0 bg-primary-container dark:bg-surface-container-lowest border-r border-outline-variant shadow-sm flex-col z-40 hidden md:flex">
      <div className="p-unit-lg border-b border-outline-variant/30 flex items-center gap-unit-md">
        <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center overflow-hidden flex-shrink-0">
          <img alt="User profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDda_Uvd9ckQskqytvTKdr5AwGkN4AmTaxcWYVENOykd_jB5SoC8OjfLt_qXHfv_310yiSaVQU8WNvyFPKpal8p9l3J7L_6DhsrP5wqInImWcWuCILZOlbwp7pYjs82NihBcKRQLbKfUWVRSFmvPB8rSfFS8TwRETrbUM8hGLLgGho2scgEUxdB55Tb0urH6leT8uFUWKJPJiddN_lDMX0MQxrYowlVVdnW8HUJp6tU6pRISylpD5sZLe_JRu5CUUIpovMeUeJmxAc"/>
        </div>
        <div>
          <h1 className="font-headline-md text-headline-md font-bold text-on-primary dark:text-on-surface">Logistics OS</h1>
          <p className="font-label-md text-label-md text-on-primary-container">Global Command</p>
        </div>
      </div>
      <div className="p-4">
        <button className="w-full bg-secondary text-on-secondary font-label-md text-label-md py-3 rounded-lg flex justify-center items-center gap-2 hover:bg-secondary-container transition-colors shadow-sm">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>add</span>
          New Request
        </button>
      </div>
      <nav className="flex-1 overflow-y-auto py-2">
        <ul className="flex flex-col gap-1 px-2">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  href={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive 
                      ? 'border-l-4 border-secondary-container bg-secondary/10 text-on-secondary-container font-bold hover:bg-secondary/5'
                      : 'text-on-primary-container/70 hover:text-on-primary-container hover:bg-secondary/5'
                  }`}
                >
                  <span className="material-symbols-outlined">{item.icon}</span>
                  <span className="font-body-md text-body-md">{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="mt-auto border-t border-outline-variant/30 p-2">
        <ul className="flex flex-col gap-1">
          <li>
            <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg text-on-primary-container/70 hover:text-on-primary-container hover:bg-secondary/5 transition-colors">
              <span className="material-symbols-outlined">settings</span>
              <span className="font-body-md text-body-md">Settings</span>
            </Link>
          </li>
          <li>
            <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg text-on-primary-container/70 hover:text-on-primary-container hover:bg-secondary/5 transition-colors">
              <span className="material-symbols-outlined">help</span>
              <span className="font-body-md text-body-md">Support</span>
            </Link>
          </li>
        </ul>
      </div>
    </aside>
  );
}
