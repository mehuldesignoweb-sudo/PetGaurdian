import { MobileFrame } from '../MobileFrame';
import { Card, Badge } from '../UIComponents';

interface OrdersListProps {
  onNavigate: (screen: string) => void;
}

export function OrdersList({ onNavigate }: OrdersListProps) {
  const orders = [
    {
      id: '#ORD-2024-3847',
      date: 'Dec 20, 2025',
      items: 3,
      total: '$105.96',
      status: 'Shipped',
      statusVariant: 'info' as const,
    },
    {
      id: '#ORD-2024-3821',
      date: 'Dec 15, 2025',
      items: 2,
      total: '$67.98',
      status: 'Delivered',
      statusVariant: 'success' as const,
    },
    {
      id: '#ORD-2024-3789',
      date: 'Dec 10, 2025',
      items: 1,
      total: '$34.99',
      status: 'Delivered',
      statusVariant: 'success' as const,
    },
    {
      id: '#ORD-2024-3756',
      date: 'Dec 5, 2025',
      items: 4,
      total: '$142.96',
      status: 'Delivered',
      statusVariant: 'success' as const,
    },
  ];

  return (
    <MobileFrame>
      <div className="h-full bg-slate-50 overflow-y-auto">
        <div className="bg-white p-6 border-b border-slate-200">
          <button onClick={() => onNavigate('10_Home_Dashboard')} className="text-slate-600 mb-4">
            ← Back
          </button>
          <h1 className="text-navy-900 mb-1">My Orders</h1>
          <p className="text-slate-600">{orders.length} orders</p>
        </div>

        <div className="p-6 space-y-3">
          {orders.map((order, i) => (
            <Card key={i} onClick={() => onNavigate('25_Order_Detail')}>
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="text-slate-900 mb-1">{order.id}</h4>
                  <p className="text-sm text-slate-600">{order.date}</p>
                </div>
                <Badge variant={order.statusVariant}>{order.status}</Badge>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-600">{order.items} items</span>
                <span className="text-teal-600">{order.total}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </MobileFrame>
  );
}
