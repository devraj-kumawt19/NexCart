import React, { useEffect, useState, useRef, useCallback } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../hooks/useShop';
import SectionHeader from '../components/ui/SectionHeader';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import PriceDisplay from '../components/ui/PriceDisplay';
import Button from '../components/ui/Button';
import Skeleton from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import toast from '../components/ui/Toast';
import { RefreshCw, Package } from 'lucide-react';

interface OrderItem {
  _id: string;
  name: string;
  price: number;
  quantity: number;
  size: string;
  image: string[];
}

interface Order {
  _id: string;
  items: OrderItem[];
  amount: number;
  status: string;
  paymentMethod: string;
  payment: boolean;
  date: number;
}

export default function Orders() {
  const navigate = useNavigate();
  const { backendUrl, currency, token } = useShop();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const liveRef = useRef<HTMLDivElement>(null);

  // Load orders history from backend API
  const loadOrderData = useCallback(async (isRefresh = false) => {
    if (!token) {
      setLoading(false);
      return;
    }
    
    if (isRefresh) {
      setLoading(true);
    }

    try {
      const response = await axios.post(
        `${backendUrl}/api/order/userorders`,
        {},
        { headers: { token } }
      );
      if (response.data.success) {
        setOrders(response.data.orders.reverse());
        if (isRefresh) {
          toast.success('Order status refreshed.');
          if (liveRef.current) {
            liveRef.current.textContent = 'Orders list has been updated.';
          }
        }
      }
    } catch (err) {
      console.error('Error loading order data:', err);
      toast.error('Failed to load orders.');
    }
    setLoading(false);
  }, [backendUrl, token]);

  // Redirect guest users to login
  useEffect(() => {
    if (!token) {
      navigate('/login');
      toast.error('Please login to view your orders.');
    }
  }, [token, navigate]);

  // Load orders on mount
  useEffect(() => {
    if (token) {
      loadOrderData();
    }
  }, [token, loadOrderData]);

  // Helper to map status to semantic badge variant
  const getStatusVariant = (status: string): 'success' | 'accent' | 'neutral' | 'warning' => {
    const normalized = status.toLowerCase();
    if (normalized.includes('delivered')) return 'success';
    if (normalized.includes('ship') || normalized.includes('transit')) return 'accent';
    if (normalized.includes('placed') || normalized.includes('pending')) return 'neutral';
    return 'warning';
  };

  // Helper to map status to visual dot indicator colors
  const getStatusDotClass = (status: string): string => {
    const normalized = status.toLowerCase();
    if (normalized.includes('delivered')) return 'bg-green-500';
    if (normalized.includes('ship') || normalized.includes('transit')) return 'bg-focal-accent';
    return 'bg-amber-500';
  };

  return (
    <main className="py-8 flex flex-col gap-6" aria-labelledby="orders-title">
      {/* Screen reader live updates announcer */}
      <div ref={liveRef} role="status" aria-live="polite" className="sr-only" />

      {/* ─── Page Header Row ─────────────────────────────────────────── */}
      <div className="flex items-center justify-between gap-4 border-b border-base-ink/10 pb-4 flex-wrap">
        <div className="flex items-center gap-3">
          <SectionHeader
            id="orders-title"
            title="My Orders"
            showDivider={false}
          />
          {!loading && orders.length > 0 && (
            <Badge variant="neutral">
              {orders.length} {orders.length === 1 ? 'Order' : 'Orders'}
            </Badge>
          )}
        </div>
        
        {/* Global Refresh Button */}
        {orders.length > 0 && (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => loadOrderData(true)}
            disabled={loading}
            leftIcon={<RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />}
            className="rounded-sm font-semibold border-base-ink/10 text-muted-ink hover:text-base-ink"
            aria-label="Refresh order status list"
          >
            Refresh Status
          </Button>
        )}
      </div>

      {/* ─── Loading State Skeletons ─────────────────────────────────── */}
      {loading && orders.length === 0 && (
        <div className="flex flex-col gap-5">
          {Array.from({ length: 3 }).map((_, idx) => (
            <Card key={idx} padding="md" className="border border-base-ink/10 flex flex-col gap-4">
              <div className="flex justify-between items-center flex-wrap gap-2">
                <Skeleton variant="text" className="h-4 w-1/4" />
                <Skeleton variant="text" className="h-4 w-1/6" />
              </div>
              <hr className="border-base-ink/5" />
              <div className="flex gap-4 items-center">
                <Skeleton variant="rect" className="h-14 w-14 rounded-sm" />
                <div className="flex flex-col gap-1.5 flex-1">
                  <Skeleton variant="text" className="h-3.5 w-1/2" />
                  <Skeleton variant="text" className="h-3 w-1/4" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* ─── Empty State Fallback ────────────────────────────────────── */}
      {!loading && orders.length === 0 && (
        <div className="py-12">
          <EmptyState
            title="No Orders Placed Yet"
            description="You haven't purchased anything yet. Browse our premium collections and place your first order today."
            actionLabel="Shop Collection"
            onAction={() => navigate('/collection')}
            icon={<Package className="h-8 w-8 stroke-[1.2]" />}
          />
        </div>
      )}

      {/* ─── Order Cards Stack ───────────────────────────────────────── */}
      {!loading && orders.length > 0 && (
        <div className="flex flex-col gap-5">
          {orders.map((order) => {
            // Count total items inside transaction
            const totalItems = order.items.reduce((acc, item) => acc + item.quantity, 0);
            
            return (
              <Card
                key={order._id}
                padding="md"
                className="border border-base-ink/10 flex flex-col gap-4"
              >
                {/* Card Header (Transaction Metadata) */}
                <div className="flex items-center justify-between gap-4 flex-wrap text-xs text-muted-ink">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="font-mono text-base-ink font-semibold">
                      #{order._id.slice(-8).toUpperCase()}
                    </span>
                    <span>·</span>
                    <span>{new Date(order.date).toDateString()}</span>
                    <span>·</span>
                    <span className="font-semibold uppercase tracking-wider text-[10px]">
                      {totalItems} {totalItems === 1 ? 'item' : 'items'}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-3 flex-wrap">
                    <Badge variant="neutral" className="font-semibold uppercase text-[9px] tracking-widest">
                      {order.paymentMethod}
                    </Badge>
                    <PriceDisplay price={order.amount} size="sm" />
                  </div>
                </div>

                <hr className="border-base-ink/5" aria-hidden="true" />

                {/* Card Body (Line Items list) */}
                <div className="flex flex-col gap-3.5">
                  {order.items.map((item, idx) => (
                    <div
                      key={`${item._id}-${item.size}-${idx}`}
                      className="flex items-start gap-4 py-1 first:pt-0 last:pb-0 border-b border-base-ink/5 last:border-0"
                    >
                      {/* Product Thumbnail */}
                      <div className="h-14 w-14 shrink-0 rounded-sm overflow-hidden border border-base-ink/5 bg-surface-light">
                        <img
                          src={item.image[0]}
                          alt={item.name}
                          loading="lazy"
                          className="object-cover w-full h-full"
                        />
                      </div>

                      {/* Item Details */}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-sans text-xs font-semibold text-base-ink uppercase tracking-wider leading-snug truncate">
                          {item.name}
                        </h4>
                        <div className="flex items-center gap-2.5 mt-1 font-mono text-[10px] text-muted-ink">
                          <span>Size: {item.size}</span>
                          <span>·</span>
                          <span>Qty: {item.quantity}</span>
                        </div>
                      </div>

                      {/* Unit Price */}
                      <PriceDisplay price={item.price} size="xs" className="mt-0.5" />
                    </div>
                  ))}
                </div>

                <hr className="border-base-ink/5" aria-hidden="true" />

                {/* Card Footer (Actions & Status Indicators) */}
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  {/* Status Indicator */}
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${getStatusDotClass(order.status)}`}
                      aria-hidden="true"
                    />
                    <Badge variant={getStatusVariant(order.status)}>
                      {order.status}
                    </Badge>
                  </div>

                  {/* Tracking / Refresh Status CTA */}
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => loadOrderData(true)}
                    disabled={loading}
                    className="font-semibold text-xs border-base-ink/10 text-muted-ink hover:text-base-ink"
                    aria-label={`Refresh order status for #${order._id.slice(-8).toUpperCase()}`}
                  >
                    Refresh Status
                  </Button>
                </div>

              </Card>
            );
          })}
        </div>
      )}
    </main>
  );
}
