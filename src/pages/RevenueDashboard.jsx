import React from 'react';
import { CreditCard, ShoppingBag, Users, PieChart } from 'lucide-react';

const metrics = [
  {
    label: 'Total Revenue',
    value: '$428,930.00',
    change: '+12.5%',
    trend: 'up',
    Icon: CreditCard,
  },
  {
    label: 'Avg. Order Value',
    value: '$156.40',
    change: '+4.2%',
    trend: 'up',
    Icon: ShoppingBag,
  },
  {
    label: 'Acquisition Cost',
    value: '$28.15',
    change: '-2.1%',
    trend: 'down',
    Icon: Users,
  },
  {
    label: 'Profit Margin',
    value: '32.4%',
    change: '+0.8%',
    trend: 'up',
    Icon: PieChart,
  },
];

const revenueSeries = [
  { label: 'Mon', value: 38 },
  { label: 'Tue', value: 42 },
  { label: 'Wed', value: 35 },
  { label: 'Thu', value: 58 },
  { label: 'Fri', value: 70 },
  { label: 'Sat', value: 62 },
  { label: 'Sun', value: 78 },
];

const orderSeries = [
  { label: 'W1', orders: 72, refunds: 10 },
  { label: 'W2', orders: 82, refunds: 8 },
  { label: 'W3', orders: 96, refunds: 12 },
  { label: 'W4', orders: 110, refunds: 15 },
];

const recentTransactions = [
  {
    customerId: '#CUST001',
    name: 'John Doe',
    date: '01-01-2025',
    total: '$2,904',
    method: 'CC',
    status: 'Complete',
  },
  {
    customerId: '#CUST002',
    name: 'Jane Smith',
    date: '01-01-2025',
    total: '$2,904',
    method: 'PayPal',
    status: 'Complete',
  },
  {
    customerId: '#CUST003',
    name: 'Emily Davis',
    date: '01-01-2025',
    total: '$2,904',
    method: 'PayPal',
    status: 'Pending',
  },
  {
    customerId: '#CUST004',
    name: 'Jane Smith',
    date: '01-01-2025',
    total: '$2,904',
    method: 'CC',
    status: 'Canceled',
  },
];

const statusClasses = {
  Complete: 'text-primary',
  Pending: 'text-muted-foreground',
  Canceled: 'text-destructive',
};

const RevenueDashboard = () => {
  const maxRevenue = Math.max(...revenueSeries.map((point) => point.value));

  const chartPath = revenueSeries
    .map((point, index) => {
      const x = 8 + index * 13;
      const y = 86 - (point.value / maxRevenue) * 60;
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  const fillPath = `${chartPath} L 96 86 L 8 86 Z`;

  return (
    <main className="min-h-screen bg-background text-text-main selection:bg-primary/20 selection:text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 rounded-[2rem] bg-card p-6 shadow-sm border border-border sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-surface-soft px-4 py-2 text-[11px] font-bold uppercase tracking-[0.3em] text-primary">
                Financial overview
              </div>
              <div className="space-y-2">
                <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                  Revenue Dashboard
                </h1>
                <p className="max-w-2xl text-sm text-muted-foreground">
                  Track revenue, orders, and refunds in one place with real-time performance metrics.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="inline-flex items-center gap-2 rounded-2xl bg-surface-soft px-4 py-3 text-sm font-medium text-muted-foreground ring-1 ring-border">
                <CalendarIcon />
                Oct 1 - Oct 31, 2023
              </div>
              <button className="inline-flex items-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/10 transition hover:bg-primary/90">
                <DownloadIcon />
                Export
              </button>
            </div>
          </div>

          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric) => {
              const Icon = metric.Icon;
              const iconClasses = metric.trend === 'down' ? 'bg-destructive/10 text-destructive' : 'bg-primary/10 text-primary';
              const badgeClasses = metric.trend === 'down' ? 'bg-destructive/10 text-destructive' : 'bg-primary/10 text-primary';
              return (
                <article key={metric.label} className="rounded-[2rem] bg-card p-5 shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div className={`inline-flex h-14 w-14 items-center justify-center rounded-[1.4rem] ${iconClasses}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${badgeClasses}`}>
                      {metric.change}
                    </div>
                  </div>
                  <div className="mt-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-muted-foreground">
                      {metric.label}
                    </p>
                    <p className="mt-5 text-4xl font-black tracking-tight text-foreground">
                      {metric.value}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
            <section className="rounded-[2rem] border border-border bg-card p-6 shadow-sm">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                    Revenue over time
                  </p>
                  <h2 className="text-2xl font-bold text-foreground">
                    $428,930.00
                  </h2>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-surface-soft px-3 py-2 text-sm font-semibold text-muted-foreground">
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">Daily</span>
                  <span className="text-muted-foreground">Weekly</span>
                </div>
              </div>

              <div className="mt-8 rounded-[1.75rem] bg-surface-soft p-4">
                <div className="relative h-72 overflow-hidden rounded-[1.5rem] bg-muted/60">
                  <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 90" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M 8 86 L 96 86" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-border/70" />
                    <path d="M 8 64 L 96 64" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-border/40" />
                    <path d="M 8 42 L 96 42" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-border/40" />
                    <path d="M 8 20 L 96 20" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-border/40" />
                    <path d={fillPath} fill="currentColor" fillOpacity="0.12" stroke="none" className="text-primary" />
                    <path d={chartPath} fill="none" stroke="currentColor" strokeWidth="2.5" className="text-primary" strokeLinecap="round" strokeLinejoin="round" />
                    {revenueSeries.map((point, index) => {
                      const x = 8 + index * 13;
                      const y = 86 - (point.value / maxRevenue) * 60;
                      return (
                        <circle
                          key={point.label}
                          cx={x}
                          cy={y}
                          r="2.2"
                          fill="currentColor"
                          className="text-primary"
                        />
                      );
                    })}
                  </svg>
                </div>
                <div className="mt-6 grid grid-cols-7 gap-3 text-center text-xs font-semibold uppercase text-muted-foreground">
                  {revenueSeries.map((point) => (
                    <div key={point.label}>{point.label}</div>
                  ))}
                </div>
              </div>
            </section>

            <section className="rounded-[2rem] border border-border bg-card p-6 shadow-sm">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                    Orders vs Refunds
                  </p>
                  <h2 className="text-2xl font-bold text-foreground">Orders & Refunds</h2>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-surface-soft px-3 py-2 text-sm font-semibold text-muted-foreground">
                  <span className="h-2.5 w-2.5 rounded-full bg-primary" /> Orders
                </div>
              </div>

              <div className="mt-8 grid gap-5">
                {orderSeries.map((item) => {
                  const total = item.orders + item.refunds;
                  const ordersWidth = Math.round((item.orders / total) * 100);
                  const refundsWidth = 100 - ordersWidth;
                  return (
                    <div key={item.label} className="space-y-3">
                      <div className="flex items-center justify-between text-sm font-semibold text-muted-foreground">
                        <span>{item.label}</span>
                        <span>{item.orders} Orders</span>
                      </div>
                      <svg className="h-3 w-full overflow-hidden rounded-full bg-surface-soft" viewBox="0 0 100 10" preserveAspectRatio="none">
                        <rect x="0" y="0" width={ordersWidth} height="10" rx="5" fill="currentColor" className="text-primary" />
                      </svg>
                      <div className="flex items-center justify-between text-sm font-semibold text-muted-foreground">
                        <span className="text-text-main">Refunds</span>
                        <span>{item.refunds}</span>
                      </div>
                      <svg className="h-3 w-full overflow-hidden rounded-full bg-muted/50" viewBox="0 0 100 10" preserveAspectRatio="none">
                        <rect x="0" y="0" width={refundsWidth} height="10" rx="5" fill="currentColor" className="text-destructive" />
                      </svg>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          <section className="rounded-[2rem] border border-border bg-card p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                  Recent Transactions
                </p>
                <h2 className="text-2xl font-bold text-foreground">Payment history</h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button className="rounded-2xl border border-border bg-surface-soft px-4 py-2 text-sm font-semibold text-muted-foreground hover:bg-muted transition">
                  All order
                </button>
                <button className="rounded-2xl bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground hover:bg-accent/90 transition">
                  Completed
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="relative flex-1 max-w-sm">
                <input
                  type="search"
                  placeholder="Search payment history"
                  className="w-full rounded-2xl border border-border bg-surface-soft px-4 py-3 text-sm text-text-main placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
                />
                <span className="pointer-events-none absolute inset-y-0 right-4 grid place-items-center text-muted-foreground text-sm">
                  🔎
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <button className="rounded-2xl border border-border bg-surface-soft px-4 py-3 font-semibold hover:bg-muted transition">
                  Filter
                </button>
                <button className="rounded-2xl border border-border bg-surface-soft px-4 py-3 font-semibold hover:bg-muted transition">
                  Export
                </button>
              </div>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="border-b border-border text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  <tr>
                    <th className="py-4 font-semibold">Customer id</th>
                    <th className="py-4 font-semibold">Name</th>
                    <th className="py-4 font-semibold">Date</th>
                    <th className="py-4 font-semibold">Total</th>
                    <th className="py-4 font-semibold">Method</th>
                    <th className="py-4 font-semibold">Status</th>
                    <th className="py-4 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {recentTransactions.map((transaction) => (
                    <tr key={transaction.customerId} className="hover:bg-surface-soft transition-colors">
                      <td className="py-4 font-semibold text-foreground">{transaction.customerId}</td>
                      <td className="py-4 text-muted-foreground">{transaction.name}</td>
                      <td className="py-4 text-muted-foreground">{transaction.date}</td>
                      <td className="py-4 font-semibold text-foreground">{transaction.total}</td>
                      <td className="py-4 text-muted-foreground">{transaction.method}</td>
                      <td className={`py-4 font-semibold ${statusClasses[transaction.status]}`}>
                        {transaction.status}
                      </td>
                      <td className="py-4 text-primary font-semibold">View Details</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

const CalendarIcon = () => (
  <svg className="h-4 w-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const DownloadIcon = () => (
  <svg className="h-4 w-4 text-primary-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

export default RevenueDashboard;
