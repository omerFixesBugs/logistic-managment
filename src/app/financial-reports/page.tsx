export default function FinancialReports() {
  return (
    <>
      
<div className="max-w-container-max mx-auto space-y-gutter">
{/*  Page Header  */}
<div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-unit-lg">
<div>
<h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">Financial Reporting</h2>
<p className="font-body-md text-body-md text-on-surface-variant mt-1">Profit/Loss and cost analysis across global hubs.</p>
</div>
<div className="flex gap-2">
<button className="px-4 py-2 border border-outline bg-surface text-on-surface rounded-lg font-label-md text-label-md hover:bg-surface-container-low transition-colors flex items-center gap-2">
<span className="material-symbols-outlined text-[18px]" data-icon="download">download</span> CSV
                        </button>
<button className="px-4 py-2 bg-secondary text-on-secondary rounded-lg font-label-md text-label-md hover:bg-secondary-container transition-colors flex items-center gap-2 shadow-sm">
<span className="material-symbols-outlined text-[18px]" data-icon="picture_as_pdf">picture_as_pdf</span> Export PDF
                        </button>
</div>
</div>
{/*  KPI Cards (Bento)  */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-unit-md">
{/*  Total Revenue  */}
<div className="bg-surface-container-lowest border border-surface-variant rounded-xl p-unit-lg shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
<div className="flex justify-between items-start">
<span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Total Revenue YTD</span>
<span className="material-symbols-outlined text-secondary" data-icon="trending_up">trending_up</span>
</div>
<div className="mt-4">
<span className="font-display-lg text-display-lg text-on-surface font-data-mono">$12.4M</span>
<div className="flex items-center gap-1 mt-1 text-secondary-container">
<span className="material-symbols-outlined text-[16px]" data-icon="arrow_upward">arrow_upward</span>
<span className="font-label-md text-label-md">8.4% vs last year</span>
</div>
</div>
</div>
{/*  Total Expenses  */}
<div className="bg-surface-container-lowest border border-surface-variant rounded-xl p-unit-lg shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
<div className="flex justify-between items-start">
<span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Total Expenses YTD</span>
<span className="material-symbols-outlined text-error" data-icon="trending_down">trending_down</span>
</div>
<div className="mt-4">
<span className="font-display-lg text-display-lg text-on-surface font-data-mono">$8.2M</span>
<div className="flex items-center gap-1 mt-1 text-error">
<span className="material-symbols-outlined text-[16px]" data-icon="arrow_upward">arrow_upward</span>
<span className="font-label-md text-label-md">3.2% vs last year</span>
</div>
</div>
</div>
{/*  Net Profit  */}
<div className="bg-secondary text-on-secondary rounded-xl p-unit-lg shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden">
<div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-xl"></div>
<div className="flex justify-between items-start relative z-10">
<span className="font-label-md text-label-md text-on-secondary/80 uppercase tracking-wider">Net Profit YTD</span>
<span className="material-symbols-outlined text-on-secondary" data-icon="account_balance">account_balance</span>
</div>
<div className="mt-4 relative z-10">
<span className="font-display-lg text-display-lg text-on-secondary font-data-mono">$4.2M</span>
<div className="flex items-center gap-1 mt-1 text-secondary-fixed">
<span className="font-label-md text-label-md border border-secondary-fixed/30 px-2 py-0.5 rounded">Margin: 33.8%</span>
</div>
</div>
</div>
</div>
</div>

    </>
  );
}
