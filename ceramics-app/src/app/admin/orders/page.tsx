import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    include: { items: true },
    orderBy: { createdAt: 'desc' },
  });

  const revenue = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div>
      <div className="flex items-end justify-between mb-8">
        <h1 className="font-serif text-3xl text-stone-900">Orders</h1>
        <div className="text-right">
          <p className="text-[10px] tracking-[0.25em] uppercase text-stone-400">Total Revenue</p>
          <p className="font-serif text-3xl text-stone-900">${revenue.toFixed(2)}</p>
        </div>
      </div>

      {orders.length === 0 ? (
        <p className="text-stone-400 text-sm py-8 text-center">No orders yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-200">
                {['Reference', 'Date', 'Customer', 'Email', 'Items', 'Total', 'Status'].map((h) => (
                  <th key={h} className="text-left text-[10px] tracking-[0.2em] uppercase text-stone-400 pb-3 pr-4 font-normal">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-stone-50">
                  <td className="py-3 pr-4 font-mono text-xs text-stone-600">{order.reference}</td>
                  <td className="py-3 pr-4 text-stone-500 whitespace-nowrap">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-3 pr-4 text-stone-900">{order.name}</td>
                  <td className="py-3 pr-4 text-stone-500">{order.email}</td>
                  <td className="py-3 pr-4">
                    <ul className="text-stone-600 space-y-0.5">
                      {order.items.map((item) => (
                        <li key={item.id} className="text-xs">
                          {item.name} × {item.quantity}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="py-3 pr-4 text-stone-900 font-medium">${order.total.toFixed(2)}</td>
                  <td className="py-3">
                    <span className={`text-[10px] tracking-wider uppercase px-2 py-1 ${
                      order.status === 'pending'
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-green-50 text-green-700'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
