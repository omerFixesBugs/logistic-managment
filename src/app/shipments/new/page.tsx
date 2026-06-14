export default function AddNewShipmentForm() {
  return (
    <>
      
<div className="mb-unit-lg flex justify-between items-end">
<div>
<h2 className="font-headline-lg text-headline-lg text-on-surface">Operations Overview</h2>
<p className="font-body-md text-body-md text-on-surface-variant mt-unit-xs">Real-time telemetry and performance metrics.</p>
</div>
<div className="font-label-md text-label-md text-on-surface-variant flex items-center gap-unit-xs bg-surface-container px-unit-sm py-unit-xs rounded-DEFAULT border border-outline-variant">
<span className="w-2 h-2 rounded-full bg-secondary"></span>
                    Live Updates
                </div>
</div>
{/*  Bento Grid Layout  */}
<div className="grid grid-cols-12 gap-gutter">
{/*  KPI Row (Top)  */}
<div className="col-span-12 grid grid-cols-4 gap-gutter">
{/*  Metric 1  */}
<div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-unit-md shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
<div className="absolute right-0 top-0 w-16 h-16 bg-secondary/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
<div className="flex justify-between items-start mb-unit-sm relative z-10">
<span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Active Sourcing Requests</span>
<span className="material-symbols-outlined text-secondary" data-icon="contract">contract</span>
</div>
<div className="font-display-lg text-display-lg text-on-surface relative z-10">142</div>
<div className="flex items-center gap-unit-xs mt-unit-sm font-label-md text-label-md text-secondary relative z-10">
<span className="material-symbols-outlined text-[16px]" data-icon="trending_up">trending_up</span>
                            +12% vs last week
                        </div>
</div>
{/*  Metric 2  */}
<div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-unit-md shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
<div className="absolute right-0 top-0 w-16 h-16 bg-secondary/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
<div className="flex justify-between items-start mb-unit-sm relative z-10">
<span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Shipments in Transit</span>
<span className="material-symbols-outlined text-secondary" data-icon="directions_boat">directions_boat</span>
</div>
<div className="font-display-lg text-display-lg text-on-surface relative z-10">87</div>
<div className="flex items-center gap-unit-xs mt-unit-sm font-label-md text-label-md text-secondary relative z-10">
<span className="material-symbols-outlined text-[16px]" data-icon="route">route</span>
                            3 critical routes active
                        </div>
</div>
{/*  Metric 3  */}
<div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-unit-md shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
<div className="absolute right-0 top-0 w-16 h-16 bg-secondary/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
<div className="flex justify-between items-start mb-unit-sm relative z-10">
<span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Total Revenue (MTD)</span>
<span className="material-symbols-outlined text-secondary" data-icon="account_balance">account_balance</span>
</div>
<div className="font-display-lg text-display-lg text-on-surface relative z-10 font-data-mono">$2.4M</div>
<div className="flex items-center gap-unit-xs mt-unit-sm font-label-md text-label-md text-secondary relative z-10">
<span className="material-symbols-outlined text-[16px]" data-icon="check_circle">check_circle</span>
                            On target
                        </div>
</div>
{/*  Metric 4  */}
<div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-unit-md shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group border-l-4 border-l-error">
<div className="absolute right-0 top-0 w-16 h-16 bg-error/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
<div className="flex justify-between items-start mb-unit-sm relative z-10">
<span className="font-label-md text-label-md text-error uppercase tracking-wider">Unpaid Invoices</span>
<span className="material-symbols-outlined text-error" data-icon="warning">warning</span>
</div>
<div className="font-display-lg text-display-lg text-on-surface relative z-10 font-data-mono">$342K</div>
<div className="flex items-center gap-unit-xs mt-unit-sm font-label-md text-label-md text-error relative z-10">
<span className="material-symbols-outlined text-[16px]" data-icon="error">error</span>
                            14 pending review
                        </div>
</div>
</div>
{/*  Main Activity Map (Left Column - 8 cols)  */}
<div className="col-span-8 bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm overflow-hidden flex flex-col h-[500px]">
<div className="p-unit-md border-b border-outline-variant bg-surface flex justify-between items-center">
<h3 className="font-headline-md text-headline-md text-on-surface">Global Activity Map</h3>
<div className="flex gap-unit-sm">
<button className="font-label-md text-label-md px-unit-sm py-unit-xs rounded-DEFAULT bg-surface-container-high text-on-surface border border-outline-variant">Routes</button>
<button className="font-label-md text-label-md px-unit-sm py-unit-xs rounded-DEFAULT bg-secondary text-on-secondary">Hubs</button>
</div>
</div>
<div className="flex-1 relative bg-tertiary-container relative overflow-hidden group">
{/*  Simulated Dark Map  */}
<div className="absolute inset-0 opacity-80" style={{ backgroundImage: 'radial-gradient(circle at center, #1e293b 0%, #0b1c30 100%)' }}></div>
{/*  Map Image with proper data-alt for generation  */}
<img alt="Global Map" className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-screen" data-alt="A stylized, high-tech dark mode world map focusing on global trade routes. The landmasses are rendered in a deep navy blue, nearly black, while vibrant, glowing electric blue lines representing cargo routes crisscross the oceans. Soft, diffused cyan pings highlight major logistical hubs like Dubai, Shanghai, and Dhaka. The overall aesthetic is purely functional, authoritative, and reminiscent of a military or corporate global command center." data-location="Global" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAew_1CKV4FCxnTA0nxoIk6WiqvOFctGjBYSL7r_deaKzJQOJQmE9XwX82jJRCFUOfCtCLVIn1ZuDuzWggK2rA2H7gMssmLdKmoCAcd0LBdLH0ULJL0QrzyGVnbG61BrwThhfhzin0b2UWCpX2pURX1dV_6llG30UkVN4ZytY7Fdkh7mBw_DSsolXbyAWqQr7Rdp4B4koBOdNA3D1jIf9rNWDsnQCShY77hyxj1lwy8pOll1Sg9VxpC7IEvcfjB3nTk-FbToQFjPH8"/>
{/*  Dubai Pin  */}
<div className="absolute top-[45%] left-[55%] flex flex-col items-center">
<div className="w-3 h-3 bg-secondary rounded-full animate-ping absolute opacity-75"></div>
<div className="w-2 h-2 bg-secondary rounded-full relative z-10 border border-white"></div>
<div className="mt-1 glass-panel px-2 py-1 rounded-DEFAULT font-label-md text-label-md text-on-surface whitespace-nowrap shadow-sm">DXB Hub - Active</div>
</div>
{/*  China Pin  */}
<div className="absolute top-[35%] left-[75%] flex flex-col items-center">
<div className="w-3 h-3 bg-secondary rounded-full animate-ping absolute opacity-75"></div>
<div className="w-2 h-2 bg-secondary rounded-full relative z-10 border border-white"></div>
<div className="mt-1 glass-panel px-2 py-1 rounded-DEFAULT font-label-md text-label-md text-on-surface whitespace-nowrap shadow-sm">SHA Hub - High Vol</div>
</div>
{/*  Bangladesh Pin  */}
<div className="absolute top-[48%] left-[68%] flex flex-col items-center">
<div className="w-3 h-3 bg-error rounded-full animate-ping absolute opacity-75"></div>
<div className="w-2 h-2 bg-error rounded-full relative z-10 border border-white"></div>
<div className="mt-1 bg-error-container border border-error px-2 py-1 rounded-DEFAULT font-label-md text-label-md text-on-error-container whitespace-nowrap shadow-sm">DAC - Delay Alert</div>
</div>
</div>
</div>
{/*  Right Column (4 cols) - Priority & Notifications  */}
<div className="col-span-4 flex flex-col gap-gutter h-[500px]">
{/*  Priority Tasks  */}
<div className="bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm flex flex-col flex-1">
<div className="p-unit-sm border-b border-outline-variant bg-surface flex justify-between items-center">
<h3 className="font-headline-md text-headline-md text-on-surface text-[16px]">Priority Approvals</h3>
<span className="bg-error-container text-on-error-container font-label-md text-label-md px-2 py-0.5 rounded-full">3 Urgent</span>
</div>
<div className="p-unit-sm overflow-y-auto flex flex-col gap-unit-xs">
{/*  Task Item 1  */}
<div className="p-unit-sm border border-outline-variant rounded-DEFAULT hover:border-secondary transition-colors cursor-pointer group">
<div className="flex justify-between items-start">
<div className="font-body-md text-body-md font-semibold text-on-surface group-hover:text-secondary">PO-99281 Release</div>
<span className="font-data-mono text-data-mono text-on-surface-variant text-[11px]">2h ago</span>
</div>
<div className="font-body-md text-body-md text-on-surface-variant text-[12px] mt-1">Vendor: Shanghai Textiles Ltd. Amount: $145,000.</div>
<div className="mt-unit-sm flex gap-unit-xs">
<button className="bg-secondary text-on-secondary font-label-md text-label-md px-3 py-1 rounded-DEFAULT hover:opacity-90 transition-opacity">Approve</button>
<button className="bg-surface text-on-surface border border-outline-variant font-label-md text-label-md px-3 py-1 rounded-DEFAULT hover:bg-surface-container-high transition-colors">Review</button>
</div>
</div>
{/*  Task Item 2  */}
<div className="p-unit-sm border border-outline-variant rounded-DEFAULT hover:border-secondary transition-colors cursor-pointer group">
<div className="flex justify-between items-start">
<div className="font-body-md text-body-md font-semibold text-on-surface group-hover:text-secondary">Route Change Request</div>
<span className="font-data-mono text-data-mono text-on-surface-variant text-[11px]">4h ago</span>
</div>
<div className="font-body-md text-body-md text-on-surface-variant text-[12px] mt-1">Shipment #SH-442 to avoid Red Sea. Est delay: 4 days.</div>
<div className="mt-unit-sm flex gap-unit-xs">
<button className="bg-surface text-on-surface border border-outline-variant font-label-md text-label-md px-3 py-1 rounded-DEFAULT hover:bg-surface-container-high transition-colors w-full">View Details</button>
</div>
</div>
</div>
</div>
{/*  Recent Notifications  */}
<div className="bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm flex flex-col flex-1">
<div className="p-unit-sm border-b border-outline-variant bg-surface flex justify-between items-center">
<h3 className="font-headline-md text-headline-md text-on-surface text-[16px]">Live Triggers</h3>
<button className="text-secondary hover:text-secondary-container"><span className="material-symbols-outlined text-[18px]" data-icon="filter_list">filter_list</span></button>
</div>
<div className="p-0 overflow-y-auto">
{/*  Notice 1  */}
<div className="p-unit-sm border-b border-outline-variant hover:bg-surface-container-low transition-colors flex gap-unit-sm items-start">
<div className="mt-1 w-6 h-6 rounded-full bg-[#25D366]/10 flex items-center justify-center text-[#25D366]">
<span className="material-symbols-outlined text-[14px]" data-icon="chat">chat</span>
</div>
<div>
<div className="font-body-md text-body-md text-on-surface text-[13px] font-medium">WhatsApp Update received</div>
<div className="font-body-md text-body-md text-on-surface-variant text-[12px]">Agent in Dhaka confirmed loading completion.</div>
<div className="font-data-mono text-data-mono text-on-surface-variant text-[10px] mt-1">Just now</div>
</div>
</div>
{/*  Notice 2  */}
<div className="p-unit-sm border-b border-outline-variant hover:bg-surface-container-low transition-colors flex gap-unit-sm items-start">
<div className="mt-1 w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
<span className="material-symbols-outlined text-[14px]" data-icon="sms">sms</span>
</div>
<div>
<div className="font-body-md text-body-md text-on-surface text-[13px] font-medium">SMS Alert Triggered</div>
<div className="font-body-md text-body-md text-on-surface-variant text-[12px]">Payment cleared for Inv #2024-882.</div>
<div className="font-data-mono text-data-mono text-on-surface-variant text-[10px] mt-1">15m ago</div>
</div>
</div>
{/*  Notice 3  */}
<div className="p-unit-sm border-b border-outline-variant hover:bg-surface-container-low transition-colors flex gap-unit-sm items-start">
<div className="mt-1 w-6 h-6 rounded-full bg-error/10 flex items-center justify-center text-error">
<span className="material-symbols-outlined text-[14px]" data-icon="warning">warning</span>
</div>
<div>
<div className="font-body-md text-body-md text-on-surface text-[13px] font-medium">System Alert</div>
<div className="font-body-md text-body-md text-on-surface-variant text-[12px]">Customs delay reported at DXB terminal.</div>
<div className="font-data-mono text-data-mono text-on-surface-variant text-[10px] mt-1">45m ago</div>
</div>
</div>
</div>
<div className="p-unit-xs bg-surface border-t border-outline-variant text-center">
<button className="font-label-md text-label-md text-secondary hover:underline w-full py-1">View All Activity</button>
</div>
</div>
</div>
</div>

    </>
  );
}
