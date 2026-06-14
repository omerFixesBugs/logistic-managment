export default function OperationsOverview() {
  return (
    <div className="max-w-container-max mx-auto space-y-gutter">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-unit-lg">
        <div>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">Operations Overview</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">Centralized dashboard for real-time status across hubs.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-unit-md">
        {[
          { title: 'Active Shipments', value: '42', icon: 'local_shipping', color: 'text-secondary' },
          { title: 'Pending Quotes', value: '8', icon: 'pending_actions', color: 'text-orange-500' },
          { title: 'Arrived at DAC', value: '15', icon: 'flag', color: 'text-green-500' },
          { title: 'Alerts', value: '3', icon: 'warning', color: 'text-error' },
        ].map((kpi, i) => (
          <div key={i} className="bg-surface-container-lowest border border-surface-variant rounded-xl p-unit-md shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">{kpi.title}</span>
              <div className="font-display-lg text-display-lg text-on-surface mt-2">{kpi.value}</div>
            </div>
            <span className={`material-symbols-outlined text-[32px] ${kpi.color}`}>{kpi.icon}</span>
          </div>
        ))}
      </div>
      
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-unit-md">
        <div className="bg-surface-container-lowest border border-surface-variant rounded-xl p-unit-lg shadow-sm">
          <h3 className="font-headline-md text-headline-md text-on-surface mb-4">Recent Activity</h3>
          <ul className="space-y-4">
            {[1, 2, 3].map(i => (
              <li key={i} className="flex items-center gap-3 border-b border-surface-variant pb-2 last:border-0 last:pb-0">
                <span className="material-symbols-outlined text-on-surface-variant bg-surface-container p-2 rounded-full">history</span>
                <div>
                  <p className="font-body-md text-body-md text-on-surface">Warehouse manager in Dubai updated quote for Req-00{i}</p>
                  <p className="text-xs text-on-surface-variant">2 hours ago</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-surface-container-lowest border border-surface-variant rounded-xl p-unit-lg shadow-sm flex items-center justify-center min-h-[300px]">
          <p className="text-on-surface-variant text-center">Interactive Map/Chart visualization<br/><span className="text-xs">(Map integration coming soon)</span></p>
        </div>
      </div>
    </div>
  );
}
