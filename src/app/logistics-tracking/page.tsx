export default function LogisticsTracking() {
  return (
    <>
      
{/*  Page Header  */}
<div className="mb-unit-lg flex flex-col sm:flex-row justify-between items-start sm:items-end gap-unit-md">
<div>
<h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-1">Active Shipments</h2>
<p className="font-body-md text-body-md text-on-surface-variant">Real-time tracking of client and business-sourced cargo.</p>
</div>
<div className="flex gap-unit-sm w-full sm:w-auto">
<button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 border border-outline rounded bg-surface text-on-surface font-label-md text-label-md hover:bg-surface-container-high transition-colors shadow-sm">
<span className="material-symbols-outlined text-[18px]">download</span>
                        Export
                    </button>
<button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-secondary text-on-secondary rounded font-label-md text-label-md hover:bg-secondary-container transition-colors shadow-sm">
<span className="material-symbols-outlined text-[18px]">add</span>
                        New Shipment
                    </button>
</div>
</div>
{/*  Dashboard Grid  */}
<div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter mb-unit-lg">
{/*  Main Tracking Table (Spans 8 cols on XL)  */}
<div className="xl:col-span-8 bg-surface border border-outline-variant rounded-lg shadow-sm flex flex-col h-[600px]">
{/*  Table Header Actions  */}
<div className="p-unit-md border-b border-outline-variant flex flex-col sm:flex-row justify-between items-center gap-unit-sm">
<div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0 hide-scrollbar">
<button className="px-3 py-1.5 bg-secondary-container text-on-secondary-container rounded font-label-md text-label-md whitespace-nowrap">All Routes</button>
<button className="px-3 py-1.5 bg-surface text-on-surface border border-outline-variant rounded hover:bg-surface-container-high font-label-md text-label-md whitespace-nowrap">Dubai Origin</button>
<button className="px-3 py-1.5 bg-surface text-on-surface border border-outline-variant rounded hover:bg-surface-container-high font-label-md text-label-md whitespace-nowrap">China Origin</button>
</div>
<div className="w-full sm:w-64 relative">
<span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">filter_list</span>
<input className="w-full pl-9 pr-3 py-1.5 bg-surface-container-lowest border border-outline-variant rounded text-body-md font-body-md focus:border-secondary focus:ring-1 focus:ring-secondary outline-none" placeholder="Filter table..." type="text"/>
</div>
</div>
{/*  Table Content  */}
<div className="flex-1 overflow-auto">
<table className="w-full text-left border-collapse">
<thead className="bg-surface-container sticky top-0 z-10 shadow-[0_1px_0_rgba(198,198,205,1)]">
<tr>
<th className="px-4 py-3 font-label-md text-label-md text-on-surface-variant font-semibold">ID / Reference</th>
<th className="px-4 py-3 font-label-md text-label-md text-on-surface-variant font-semibold">Client / Source</th>
<th className="px-4 py-3 font-label-md text-label-md text-on-surface-variant font-semibold">Route</th>
<th className="px-4 py-3 font-label-md text-label-md text-on-surface-variant font-semibold">Status</th>
<th className="px-4 py-3 font-label-md text-label-md text-on-surface-variant font-semibold text-right">ETA</th>
</tr>
</thead>
<tbody className="divide-y divide-outline-variant/50">
<tr className="hover:bg-surface-container-low transition-colors cursor-pointer group">
<td className="px-4 py-3">
<div className="font-data-mono text-data-mono text-primary font-medium">DXB-8842-A</div>
<div className="text-[11px] text-on-surface-variant mt-0.5">Electronics</div>
</td>
<td className="px-4 py-3">
<div className="font-body-md text-body-md text-on-surface font-medium">TechNova Ltd.</div>
<div className="text-[11px] text-secondary font-medium">Client Owned</div>
</td>
<td className="px-4 py-3">
<div className="flex items-center gap-1.5 text-on-surface">
<span className="text-[12px] font-medium">DXB</span>
<span className="material-symbols-outlined text-[14px] text-on-surface-variant">flight_takeoff</span>
<span className="text-[12px] font-medium">DAC</span>
</div>
</td>
<td className="px-4 py-3">
<span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-tertiary-fixed text-on-tertiary-fixed-variant border border-tertiary-fixed-dim">
                                            In Transit
                                        </span>
</td>
<td className="px-4 py-3 text-right">
<div className="font-data-mono text-data-mono text-on-surface">Oct 24</div>
<div className="text-[11px] text-on-surface-variant mt-0.5">14:30 GST</div>
</td>
</tr>
<tr className="hover:bg-surface-container-low transition-colors cursor-pointer group bg-primary-fixed/30">
<td className="px-4 py-3">
<div className="font-data-mono text-data-mono text-primary font-medium">CAN-9102-B</div>
<div className="text-[11px] text-on-surface-variant mt-0.5">Textiles</div>
</td>
<td className="px-4 py-3">
<div className="font-body-md text-body-md text-on-surface font-medium">Internal Sourcing</div>
<div className="text-[11px] text-tertiary font-medium">Business</div>
</td>
<td className="px-4 py-3">
<div className="flex items-center gap-1.5 text-on-surface">
<span className="text-[12px] font-medium">CAN</span>
<span className="material-symbols-outlined text-[14px] text-on-surface-variant">sailing</span>
<span className="text-[12px] font-medium">CGP</span>
</div>
</td>
<td className="px-4 py-3">
<span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-secondary-fixed text-on-secondary-fixed-variant border border-secondary-fixed-dim">
                                            Loaded for Shipment
                                        </span>
</td>
<td className="px-4 py-3 text-right">
<div className="font-data-mono text-data-mono text-on-surface">Nov 12</div>
<div className="text-[11px] text-on-surface-variant mt-0.5">Pending</div>
</td>
</tr>
<tr className="hover:bg-surface-container-low transition-colors cursor-pointer group">
<td className="px-4 py-3">
<div className="font-data-mono text-data-mono text-primary font-medium">DXB-7731-C</div>
<div className="text-[11px] text-on-surface-variant mt-0.5">Auto Parts</div>
</td>
<td className="px-4 py-3">
<div className="font-body-md text-body-md text-on-surface font-medium">AutoMotive ME</div>
<div className="text-[11px] text-secondary font-medium">Client Owned</div>
</td>
<td className="px-4 py-3">
<div className="flex items-center gap-1.5 text-on-surface">
<span className="text-[12px] font-medium">DXB</span>
<span className="material-symbols-outlined text-[14px] text-on-surface-variant">flight_land</span>
<span className="text-[12px] font-medium">DAC</span>
</div>
</td>
<td className="px-4 py-3">
<span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-primary-container text-on-primary-container border border-outline-variant/30">
                                            Arrived in BD
                                        </span>
</td>
<td className="px-4 py-3 text-right">
<div className="font-data-mono text-data-mono text-on-surface">Oct 22</div>
<div className="text-[11px] text-secondary mt-0.5 font-medium">Cleared</div>
</td>
</tr>
<tr className="hover:bg-surface-container-low transition-colors cursor-pointer group">
<td className="px-4 py-3">
<div className="font-data-mono text-data-mono text-primary font-medium">YIW-4429-D</div>
<div className="text-[11px] text-on-surface-variant mt-0.5">General Goods</div>
</td>
<td className="px-4 py-3">
<div className="font-body-md text-body-md text-on-surface font-medium">Global Traders BD</div>
<div className="text-[11px] text-secondary font-medium">Client Owned</div>
</td>
<td className="px-4 py-3">
<div className="flex items-center gap-1.5 text-on-surface">
<span className="text-[12px] font-medium">YIW</span>
<span className="material-symbols-outlined text-[14px] text-on-surface-variant">local_shipping</span>
<span className="text-[12px] font-medium">CAN</span>
</div>
</td>
<td className="px-4 py-3">
<span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-surface-variant text-on-surface-variant border border-outline-variant">
                                            Received at Hub
                                        </span>
</td>
<td className="px-4 py-3 text-right">
<div className="font-data-mono text-data-mono text-on-surface">Oct 28</div>
<div className="text-[11px] text-on-surface-variant mt-0.5">Est. Departure</div>
</td>
</tr>
<tr className="hover:bg-surface-container-low transition-colors cursor-pointer group">
<td className="px-4 py-3">
<div className="font-data-mono text-data-mono text-primary font-medium">DXB-6610-E</div>
<div className="text-[11px] text-on-surface-variant mt-0.5">Cosmetics</div>
</td>
<td className="px-4 py-3">
<div className="font-body-md text-body-md text-on-surface font-medium">Internal Sourcing</div>
<div className="text-[11px] text-tertiary font-medium">Business</div>
</td>
<td className="px-4 py-3">
<div className="flex items-center gap-1.5 text-on-surface">
<span className="text-[12px] font-medium">DAC</span>
<span className="material-symbols-outlined text-[14px] text-on-surface-variant">local_shipping</span>
<span className="text-[12px] font-medium">DHK</span>
</div>
</td>
<td className="px-4 py-3">
<span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-secondary/10 text-secondary border border-secondary/20">
                                            Ready for Delivery
                                        </span>
</td>
<td className="px-4 py-3 text-right">
<div className="font-data-mono text-data-mono text-secondary font-medium">Today</div>
<div className="text-[11px] text-on-surface-variant mt-0.5">Out for delivery</div>
</td>
</tr>
<tr className="hover:bg-surface-container-low transition-colors cursor-pointer group">
<td className="px-4 py-3">
<div className="font-data-mono text-data-mono text-primary font-medium">CAN-3392-F</div>
<div className="text-[11px] text-on-surface-variant mt-0.5">Machinery</div>
</td>
<td className="px-4 py-3">
<div className="font-body-md text-body-md text-on-surface font-medium">BuildCorp BD</div>
<div className="text-[11px] text-secondary font-medium">Client Owned</div>
</td>
<td className="px-4 py-3">
<div className="flex items-center gap-1.5 text-on-surface">
<span className="text-[12px] font-medium">CAN</span>
<span className="material-symbols-outlined text-[14px] text-on-surface-variant">warning</span>
<span className="text-[12px] font-medium">CGP</span>
</div>
</td>
<td className="px-4 py-3">
<span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-error-container text-on-error-container border border-error-container">
                                            Customs Hold
                                        </span>
</td>
<td className="px-4 py-3 text-right">
<div className="font-data-mono text-data-mono text-error font-medium">Delayed</div>
<div className="text-[11px] text-on-surface-variant mt-0.5">Review docs</div>
</td>
</tr>
</tbody>
</table>
</div>
{/*  Table Footer / Pagination  */}
<div className="p-unit-sm border-t border-outline-variant bg-surface-container-lowest flex justify-between items-center">
<span className="font-label-md text-label-md text-on-surface-variant ml-2">Showing 1-6 of 142</span>
<div className="flex gap-1">
<button className="p-1 rounded text-on-surface-variant hover:bg-surface-container-high disabled:opacity-50"><span className="material-symbols-outlined text-[20px]">chevron_left</span></button>
<button className="p-1 rounded text-on-surface-variant hover:bg-surface-container-high"><span className="material-symbols-outlined text-[20px]">chevron_right</span></button>
</div>
</div>
</div>
{/*  Right Sidebar Stack (Spans 4 cols on XL)  */}
<div className="xl:col-span-4 flex flex-col gap-gutter">
{/*  Shipment Details Mini-Card (Contextual to selected row)  */}
<div className="bg-surface border border-outline-variant rounded-lg shadow-sm p-unit-md relative overflow-hidden">
{/*  Decorative top accent  */}
<div className="absolute top-0 left-0 right-0 h-1 bg-secondary"></div>
<div className="flex justify-between items-start mb-4 mt-1">
<div>
<h3 className="font-headline-md text-headline-md font-semibold text-primary">DXB-8842-A</h3>
<p className="font-label-md text-label-md text-on-surface-variant">TechNova Ltd. • Electronics</p>
</div>
<button className="text-secondary hover:text-secondary-container transition-colors">
<span className="material-symbols-outlined text-[20px]">open_in_new</span>
</button>
</div>
{/*  Progress Bar  */}
<div className="mb-6">
<div className="flex justify-between text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1.5">
<span>Dubai Hub</span>
<span className="text-secondary">In Transit</span>
<span>Dhaka</span>
</div>
<div className="h-2 bg-surface-container-highest rounded-full overflow-hidden relative">
<div className="absolute top-0 left-0 h-full bg-secondary w-[60%] rounded-full"></div>
{/*  Ping animation for active transit  */}
<div className="absolute top-0 left-[60%] w-2 h-2 bg-white rounded-full shadow-[0_0_4px_rgba(0,0,0,0.3)] -translate-x-1/2">
<div className="absolute inset-0 bg-white rounded-full animate-ping opacity-75"></div>
</div>
</div>
</div>
<div className="grid grid-cols-2 gap-4 mb-4">
<div className="bg-surface-container-low p-3 rounded border border-outline-variant/30">
<span className="block text-[11px] text-on-surface-variant mb-1">Volume/Weight</span>
<span className="font-data-mono text-data-mono text-on-surface">4.2 CBM / 320kg</span>
</div>
<div className="bg-surface-container-low p-3 rounded border border-outline-variant/30">
<span className="block text-[11px] text-on-surface-variant mb-1">Flight/Vessel</span>
<span className="font-data-mono text-data-mono text-on-surface">EK-582</span>
</div>
</div>
</div>
{/*  WhatsApp Automation Log  */}
<div className="bg-surface border border-outline-variant rounded-lg shadow-sm flex flex-col flex-1 min-h-[300px]">
<div className="p-unit-md border-b border-outline-variant flex justify-between items-center bg-surface-container-lowest rounded-t-lg">
<h3 className="font-headline-md text-headline-md font-semibold text-primary flex items-center gap-2">
<svg className="w-5 h-5 text-[#25D366]" fill="currentColor" viewbox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"></path></svg>
                                Comms Log
                            </h3>
<button className="text-on-surface-variant hover:text-on-surface text-[12px] font-medium">Configure</button>
</div>
<div className="flex-1 overflow-y-auto p-unit-sm bg-surface-bright">
{/*  Log Entry 1  */}
<div className="flex gap-3 mb-4 p-2 hover:bg-surface-container-low rounded transition-colors">
<div className="mt-0.5">
<span className="material-symbols-outlined text-[16px] text-secondary">check_circle</span>
</div>
<div>
<div className="flex items-center gap-2 mb-0.5">
<span className="font-label-md text-label-md text-on-surface">TechNova Ltd.</span>
<span className="text-[10px] text-on-surface-variant">14:32 GST</span>
</div>
<p className="text-[12px] text-on-surface-variant leading-tight mb-1">
                                        Automated update: "Your shipment <span className="font-data-mono">DXB-8842-A</span> has departed Dubai."
                                    </p>
<div className="flex gap-1">
<span className="inline-block px-1.5 py-0.5 bg-surface-variant text-[9px] rounded text-on-surface-variant">Status Change</span>
<span className="inline-block px-1.5 py-0.5 bg-[#dcf8c6] text-[9px] rounded text-[#075e54] font-medium">Delivered</span>
</div>
</div>
</div>
{/*  Log Entry 2  */}
<div className="flex gap-3 mb-4 p-2 hover:bg-surface-container-low rounded transition-colors">
<div className="mt-0.5">
<span className="material-symbols-outlined text-[16px] text-secondary">check_circle</span>
</div>
<div>
<div className="flex items-center gap-2 mb-0.5">
<span className="font-label-md text-label-md text-on-surface">AutoMotive ME</span>
<span className="text-[10px] text-on-surface-variant">09:15 BDT</span>
</div>
<p className="text-[12px] text-on-surface-variant leading-tight mb-1">
                                        Automated update: "Shipment <span className="font-data-mono">DXB-7731-C</span> arrived at DAC terminal. Awaiting clearance."
                                    </p>
<div className="flex gap-1">
<span className="inline-block px-1.5 py-0.5 bg-surface-variant text-[9px] rounded text-on-surface-variant">Arrival</span>
<span className="inline-block px-1.5 py-0.5 bg-[#dcf8c6] text-[9px] rounded text-[#075e54] font-medium">Read</span>
</div>
</div>
</div>
{/*  Log Entry 3  */}
<div className="flex gap-3 mb-4 p-2 hover:bg-surface-container-low rounded transition-colors opacity-70">
<div className="mt-0.5">
<span className="material-symbols-outlined text-[16px] text-outline">schedule</span>
</div>
<div>
<div className="flex items-center gap-2 mb-0.5">
<span className="font-label-md text-label-md text-on-surface">Internal Team</span>
<span className="text-[10px] text-on-surface-variant">Pending</span>
</div>
<p className="text-[12px] text-on-surface-variant leading-tight">
                                        Queued: Daily digest for CAN-9102-B dispatch schedule.
                                    </p>
</div>
</div>
</div>
<div className="p-2 border-t border-outline-variant/30 text-center">
<button className="text-[11px] font-medium text-secondary hover:underline">View All Communications</button>
</div>
</div>
</div>
</div>

    </>
  );
}
