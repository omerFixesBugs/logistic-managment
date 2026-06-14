export default function ProcurementWorkflow() {
  return (
    <>
      
<div className="max-w-container-max mx-auto">
{/*  Page Header & Filters  */}
<div className="flex flex-col md:flex-row md:items-center justify-between gap-unit-md mb-unit-lg">
<div>
<h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-unit-xs">Sourcing Requests</h2>
<p className="text-on-surface-variant">Manage active procurement items and supplier quotes.</p>
</div>
<div className="flex flex-wrap items-center gap-unit-sm">
<div className="bg-surface-container-low p-1 rounded flex gap-1 border border-outline-variant">
<button className="px-3 py-1.5 text-label-md font-label-md bg-surface text-on-surface rounded shadow-sm">All</button>
<button className="px-3 py-1.5 text-label-md font-label-md text-on-surface-variant hover:text-on-surface rounded">Awaiting Quote</button>
<button className="px-3 py-1.5 text-label-md font-label-md text-on-surface-variant hover:text-on-surface rounded">Pending Approval</button>
<button className="px-3 py-1.5 text-label-md font-label-md text-on-surface-variant hover:text-on-surface rounded">Purchased</button>
</div>
<button className="bg-secondary text-on-secondary px-4 py-2 rounded shadow-sm hover:shadow-md transition-all font-label-md text-label-md flex items-center gap-2">
<span className="material-symbols-outlined text-[18px]">add</span>
            New Request
          </button>
</div>
</div>
{/*  Content Grid  */}
<div className="grid grid-cols-1 xl:grid-cols-12 gap-unit-lg">
{/*  List View (Spans 8 cols)  */}
<div className="xl:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden flex flex-col">
<div className="p-unit-md border-b border-outline-variant bg-surface-container-low flex justify-between items-center">
<h3 className="font-headline-md text-headline-md text-on-surface">Active Sourcing</h3>
<div className="relative">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">search</span>
<input className="pl-9 pr-4 py-1.5 bg-surface border border-outline-variant rounded text-body-md font-body-md focus:border-secondary focus:ring-1 focus:ring-secondary outline-none w-64" placeholder="Search requests..." type="text"/>
</div>
</div>
<div className="overflow-x-auto flex-1">
<table className="w-full text-left border-collapse">
<thead>
<tr className="border-b border-outline-variant text-label-md font-label-md text-on-surface-variant bg-surface">
<th className="p-unit-md font-semibold">Item Name</th>
<th className="p-unit-md font-semibold">Hub</th>
<th className="p-unit-md font-semibold">Manager</th>
<th className="p-unit-md font-semibold">Quote Status</th>
<th className="p-unit-md font-semibold text-right">Actions</th>
</tr>
</thead>
<tbody className="text-body-md font-body-md divide-y divide-outline-variant">
<tr className="hover:bg-surface-container-low transition-colors cursor-pointer bg-secondary/5 border-l-2 border-secondary">
<td className="p-unit-md">
<div className="font-semibold text-on-surface">Industrial Conveyor Belts</div>
<div className="text-on-surface-variant text-xs mt-1 font-data-mono text-data-mono">REQ-2023-892</div>
</td>
<td className="p-unit-md">
<div className="flex items-center gap-1">
<span className="w-2 h-2 rounded-full bg-blue-500"></span>
                      China
                    </div>
</td>
<td className="p-unit-md">
<div className="flex items-center gap-2">
<div className="w-6 h-6 rounded bg-surface-variant overflow-hidden">
<img alt="Manager" className="w-full h-full object-cover" data-alt="Small square avatar of a professional male manager with a clean, light background. Studio lighting, high contrast, corporate aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_RkZuoYX-AKPlGo5w-jTknOJ_6h7Urw_JNsHfw6WZ-2uvvBpVoXnQwPZW6jWpMR_IChtd9CDlHbcspNCC9ZRUyKCe5wFjzTlBJk0MR-TxHonHcxIlbXJSiaRTvaov8a9tqAi1S6J-woTEzYGsTyQu3drbshag-3YnLxwDFvC41AGNgjH5muyelzWBApKT6zDl4VO8_ZBAuqcImtH5KA2SvUBIX3pqFJUdlDUXueYLDYrQVwK0Hy9uv2XuC3-vT_G7XGHQtY2nDKo"/>
</div>
<span>J. Chen</span>
</div>
</td>
<td className="p-unit-md">
<span className="inline-flex items-center px-2 py-1 rounded bg-secondary-container/20 text-secondary-container text-xs font-semibold">
                      Pending Approval
                    </span>
</td>
<td className="p-unit-md text-right">
<button className="text-on-surface-variant hover:text-secondary p-1">
<span className="material-symbols-outlined text-[20px]">more_vert</span>
</button>
</td>
</tr>
<tr className="hover:bg-surface-container-low transition-colors cursor-pointer">
<td className="p-unit-md">
<div className="font-semibold text-on-surface">Forklift Batteries (Lithium)</div>
<div className="text-on-surface-variant text-xs mt-1 font-data-mono text-data-mono">REQ-2023-891</div>
</td>
<td className="p-unit-md">
<div className="flex items-center gap-1">
<span className="w-2 h-2 rounded-full bg-amber-500"></span>
                      Dubai
                    </div>
</td>
<td className="p-unit-md">
<div className="flex items-center gap-2">
<div className="w-6 h-6 rounded bg-surface-variant overflow-hidden">
<img alt="Manager" className="w-full h-full object-cover" data-alt="Small square avatar of a professional female manager with a bright, clean background. Corporate headshot, well-lit, precise focus." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwmNPoWiJP7qE6SNEf-tc0cwzC_eJdKPVx9FaURBcIn8LI9bko7tlqje_Fz4A5D5dtn3a_hdzByLaVvGTAiQ5GU1jGidaMg_ITR0GoobO1bxr5AmX_mKmgkvVIthrTEmBpMTPg98wuuixqcXPK72EDBld1uAYVs5cghif2JCsca4g3-1-fyQr8nO5o5TdtGse9SoaAzPxPyzhqnLqUUmWDihzC2zaSmUjtyuibB1gq7qX-L4QzxoPpdc6CtZ0OG7muOQBjqe8iHls"/>
</div>
<span>S. Ahmed</span>
</div>
</td>
<td className="p-unit-md">
<span className="inline-flex items-center px-2 py-1 rounded bg-surface-variant text-on-surface-variant text-xs font-semibold border border-outline-variant">
                      Awaiting Quote
                    </span>
</td>
<td className="p-unit-md text-right">
<button className="text-on-surface-variant hover:text-secondary p-1">
<span className="material-symbols-outlined text-[20px]">more_vert</span>
</button>
</td>
</tr>
<tr className="hover:bg-surface-container-low transition-colors cursor-pointer">
<td className="p-unit-md">
<div className="font-semibold text-on-surface">Pallet Wrapping Film</div>
<div className="text-on-surface-variant text-xs mt-1 font-data-mono text-data-mono">REQ-2023-889</div>
</td>
<td className="p-unit-md">
<div className="flex items-center gap-1">
<span className="w-2 h-2 rounded-full bg-blue-500"></span>
                      China
                    </div>
</td>
<td className="p-unit-md">
<div className="flex items-center gap-2">
<div className="w-6 h-6 rounded bg-surface-variant overflow-hidden">
<img alt="Manager" className="w-full h-full object-cover" data-alt="Small square avatar of a professional male manager with a clean, light background. Studio lighting, high contrast, corporate aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAH7EnqSt0OVhZBBRWFbce4vwinOeJHvol4Ke1ymzWxSfIN-xYw8_UnkcIPMqXDCZT0NYUQqP7UauZpkWrIQGd3zs46Uj8s1We6mC8_Los_jcIzJMvNiyP4usgn-g0LLdkGhCIQe4-6B0WCWwQxEPhWMRwF8no2EEUcV_-0eRCWLDtrtc1VLs8MjQyRTrd9RzdM7RLsWKJ1XRUF-6zqBnM4egAfXHnIXYZaP-gERfxKMpwAAsZWRidmHPvonSOzj8_l9qR-v-MRTLI"/>
</div>
<span>J. Chen</span>
</div>
</td>
<td className="p-unit-md">
<span className="inline-flex items-center px-2 py-1 rounded bg-emerald-100 text-emerald-800 text-xs font-semibold border border-emerald-200">
                      Purchased
                    </span>
</td>
<td className="p-unit-md text-right">
<button className="text-on-surface-variant hover:text-secondary p-1">
<span className="material-symbols-outlined text-[20px]">more_vert</span>
</button>
</td>
</tr>
</tbody>
</table>
</div>
<div className="p-unit-sm border-t border-outline-variant bg-surface flex justify-between items-center text-on-surface-variant">
<span className="font-label-md text-label-md">Showing 1-3 of 42 results</span>
<div className="flex gap-1">
<button className="p-1 rounded hover:bg-surface-container-high"><span className="material-symbols-outlined text-[20px]">chevron_left</span></button>
<button className="p-1 rounded hover:bg-surface-container-high"><span className="material-symbols-outlined text-[20px]">chevron_right</span></button>
</div>
</div>
</div>
{/*  Detail View / Hand-off tracking (Spans 4 cols)  */}
<div className="xl:col-span-4 flex flex-col gap-unit-md">
<div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm p-unit-md">
<div className="flex justify-between items-start mb-unit-md border-b border-outline-variant pb-unit-md">
<div>
<div className="font-data-mono text-data-mono text-secondary mb-1">REQ-2023-892</div>
<h3 className="font-headline-md text-headline-md text-on-surface">Industrial Conveyor Belts</h3>
<p className="text-on-surface-variant mt-1 text-sm">Qty: 500m | Est. Budget: $12,500</p>
</div>
<button className="text-on-surface-variant hover:text-on-surface"><span className="material-symbols-outlined">close</span></button>
</div>
<div className="mb-unit-lg">
<h4 className="font-label-md text-label-md text-on-surface mb-unit-sm uppercase tracking-wider">Handoff Progress</h4>
{/*  Vertical Stepper  */}
<div className="relative pl-6 border-l border-outline-variant ml-3 space-y-6">
<div className="relative">
<div className="absolute -left-[31px] bg-secondary text-on-secondary rounded-full w-6 h-6 flex items-center justify-center border-4 border-surface-container-lowest">
<span className="material-symbols-outlined text-[14px]">check</span>
</div>
<div className="font-semibold text-on-surface">Request Logged</div>
<div className="text-sm text-on-surface-variant">Oct 12, 09:41 AM</div>
</div>
<div className="relative">
<div className="absolute -left-[31px] bg-secondary text-on-secondary rounded-full w-6 h-6 flex items-center justify-center border-4 border-surface-container-lowest">
<span className="material-symbols-outlined text-[14px]">check</span>
</div>
<div className="font-semibold text-on-surface">Quote Received</div>
<div className="text-sm text-on-surface-variant">Oct 14, 14:20 PM - Supplier: XYZ Heavy Ind.</div>
</div>
<div className="relative">
<div className="absolute -left-[31px] bg-surface text-secondary border-2 border-secondary rounded-full w-6 h-6 flex items-center justify-center border-4 border-surface-container-lowest">
<div className="w-2 h-2 rounded-full bg-secondary"></div>
</div>
<div className="font-semibold text-on-surface">Pending Approval</div>
<div className="text-sm text-secondary-container font-medium mt-1 bg-secondary-container/10 p-2 rounded inline-block">Requires Dir. Signature</div>
</div>
<div className="relative opacity-50">
<div className="absolute -left-[31px] bg-surface-variant text-on-surface-variant rounded-full w-6 h-6 border-4 border-surface-container-lowest"></div>
<div className="font-semibold text-on-surface">Purchased (PO Issued)</div>
</div>
<div className="relative opacity-50">
<div className="absolute -left-[31px] bg-surface-variant text-on-surface-variant rounded-full w-6 h-6 border-4 border-surface-container-lowest"></div>
<div className="font-semibold text-on-surface">Ready for Cargo</div>
</div>
</div>
</div>
<div className="flex gap-unit-sm">
<button className="flex-1 bg-surface text-on-surface border border-outline-variant font-label-md text-label-md py-2 rounded hover:bg-surface-container-high transition-colors">Reject Quote</button>
<button className="flex-1 bg-secondary text-on-secondary font-label-md text-label-md py-2 rounded shadow-sm hover:shadow-md transition-shadow">Approve &amp; Generate PO</button>
</div>
</div>
{/*  Secondary Data Widget  */}
<div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm p-unit-md flex-1">
<h4 className="font-label-md text-label-md text-on-surface mb-unit-sm uppercase tracking-wider">Quote Details</h4>
<div className="space-y-3 font-data-mono text-data-mono text-sm">
<div className="flex justify-between border-b border-outline-variant/50 pb-2">
<span className="text-on-surface-variant">Unit Price:</span>
<span className="text-on-surface">$24.50 /m</span>
</div>
<div className="flex justify-between border-b border-outline-variant/50 pb-2">
<span className="text-on-surface-variant">Lead Time:</span>
<span className="text-on-surface">14 Days</span>
</div>
<div className="flex justify-between border-b border-outline-variant/50 pb-2">
<span className="text-on-surface-variant">Incoterms:</span>
<span className="text-on-surface">FOB Shanghai</span>
</div>
<div className="flex justify-between pt-1">
<span className="text-on-surface font-bold">Total Quote:</span>
<span className="text-secondary font-bold">$12,250.00</span>
</div>
</div>
</div>
</div>
</div>
</div>

    </>
  );
}
