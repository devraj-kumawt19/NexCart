import React, { useEffect, useState, useRef, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle, XCircle, AlertTriangle, ArrowRight } from 'lucide-react';
import { useShop } from '../hooks/useShop';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import SectionHeader from '../components/ui/SectionHeader';
import toast from '../components/ui/Toast';

type VerifyStatus = 'verifying' | 'success' | 'failure' | 'network-error';

export default function Verify() {
  const navigate = useNavigate();
  const { token, setCartItems, backendUrl } = useShop();
  const [searchParams] = useSearchParams();

  const successParam = searchParams.get('success');
  const orderIdParam = searchParams.get('orderId');

  // Verify states
  const [status, setStatus] = useState<VerifyStatus>('verifying');
  const [countdown, setCountdown] = useState<number>(5);
  const [autoRedirect, setAutoRedirect] = useState<boolean>(true);
  
  const liveRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Core API validation (only retries verification)
  const verifyPayment = useCallback(async () => {
    if (!token) return;
    
    setStatus('verifying');
    if (liveRef.current) {
      liveRef.current.textContent = 'Verifying your payment... Please do not close or reload this page.';
    }

    try {
      const response = await axios.post(
        `${backendUrl}/api/order/verifyStripe`,
        { orderId: orderIdParam, success: successParam },
        { headers: { token } }
      );

      if (response.data.success) {
        setCartItems({});
        setStatus('success');
        if (liveRef.current) {
          liveRef.current.textContent = 'Payment verified successfully. Redirecting to your orders.';
        }
      } else {
        setStatus('failure');
        if (liveRef.current) {
          liveRef.current.textContent = 'Payment verification failed. Please try again.';
        }
      }
    } catch (error: any) {
      console.error('Payment verification failed:', error);
      setStatus('network-error');
      const errorMsg = error.message || 'Verification failed due to a network error.';
      toast.error(errorMsg);
      if (liveRef.current) {
        liveRef.current.textContent = 'A network error occurred. Please retry.';
      }
    }
  }, [backendUrl, orderIdParam, successParam, token, setCartItems]);

  // Load verification on mount/token hydration
  useEffect(() => {
    verifyPayment();
  }, [token, verifyPayment]);

  // Handle cancellable auto-redirect countdown timer
  useEffect(() => {
    if (status !== 'success' || !autoRedirect) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          navigate('/orders');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [status, autoRedirect, navigate]);

  // Cancel redirect
  const handleCancelRedirect = () => {
    setAutoRedirect(false);
    if (timerRef.current) clearInterval(timerRef.current);
    toast.success('Auto-redirect cancelled.');
    if (liveRef.current) {
      liveRef.current.textContent = 'Auto-redirect cancelled. You can view your orders manually.';
    }
  };

  const shortenedOrderId = orderIdParam ? orderIdParam.slice(-8).toUpperCase() : '';

  return (
    <main className="min-h-[60vh] flex items-center justify-center py-12 px-4 bg-base-alabaster">
      {/* Screen-reader live updates announcer */}
      <div ref={liveRef} role="status" aria-live="polite" className="sr-only" />

      {/* Verify State Card */}
      <Card padding="md" className="w-full max-w-[420px] border border-base-ink/10 shadow-lg text-center flex flex-col items-center gap-6">
        
        {/* State Icon mapping */}
        <div className="flex justify-center" aria-hidden="true">
          {status === 'verifying' && (
            <div className="h-10 w-10 border-4 border-focal-accent border-t-transparent rounded-full animate-spin" />
          )}
          {status === 'success' && (
            <CheckCircle className="h-12 w-12 text-green-600 stroke-[1.5]" />
          )}
          {status === 'failure' && (
            <XCircle className="h-12 w-12 text-red-600 stroke-[1.5]" />
          )}
          {status === 'network-error' && (
            <AlertTriangle className="h-12 w-12 text-amber-600 stroke-[1.5]" />
          )}
        </div>

        {/* Dynamic Titles & Explanatory Copy */}
        <div className="flex flex-col gap-2.5">
          <SectionHeader
            title={
              status === 'verifying'
                ? 'Verifying Payment'
                : status === 'success'
                ? 'Payment Verified'
                : status === 'failure'
                ? 'Verification Failed'
                : 'Connection Interrupted'
            }
            aligned="center"
            showDivider={false}
          />
          
          <p className="font-sans text-xs text-muted-ink leading-relaxed">
            {status === 'verifying' && (
              'We are confirming your transaction status with the billing gateway. Please hold, do not leave this page.'
            )}
            {status === 'success' && (
              'Thank you for your purchase! Your payment was processed successfully. A confirmation summary is sent to your email.'
            )}
            {status === 'failure' && (
              'Your payment verification could not be confirmed. If funds were debited, they will be auto-credited back to your account.'
            )}
            {status === 'network-error' && (
              'We had trouble reaching the payment verification servers. Your order remains pending. Please retry.'
            )}
          </p>
        </div>

        {/* Shortened Transaction ID (Success state only) */}
        {status === 'success' && shortenedOrderId && (
          <div className="flex items-center gap-2 border border-base-ink/5 bg-surface-light/40 py-1.5 px-3 rounded-sm">
            <span className="font-sans text-[10px] text-muted-ink uppercase tracking-wider">Order ID:</span>
            <Badge variant="neutral" className="font-mono text-base-ink font-semibold">
              #{shortenedOrderId}
            </Badge>
          </div>
        )}

        {/* Countdown warning (Success state only) */}
        {status === 'success' && autoRedirect && (
          <div className="flex flex-col gap-2 w-full text-center">
            <span className="font-sans text-[10px] text-muted-ink">
              Redirecting to orders in <span className="font-mono font-bold text-base-ink">{countdown}s</span>...
            </span>
            <button
              type="button"
              onClick={handleCancelRedirect}
              className="text-[10px] text-focal-accent font-bold uppercase tracking-widest hover:underline focus-visible:outline-none"
            >
              Cancel auto-redirect
            </button>
          </div>
        )}

        {/* Action CTAs Box */}
        <div className="flex flex-col gap-2.5 w-full mt-2">
          {status === 'success' && (
            <>
              <Button
                variant="primary"
                size="md"
                onClick={() => navigate('/orders')}
                className="w-full font-semibold"
              >
                View Orders
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={() => navigate('/collection')}
                className="w-full font-semibold"
              >
                Continue Shopping
              </Button>
            </>
          )}

          {status === 'failure' && (
            <>
              <Button
                variant="primary"
                size="md"
                onClick={() => navigate('/cart')}
                className="w-full font-semibold"
              >
                Return to Cart
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={() => navigate('/collection')}
                className="w-full font-semibold"
              >
                Continue Shopping
              </Button>
            </>
          )}

          {status === 'network-error' && (
            <Button
              variant="primary"
              size="md"
              onClick={verifyPayment}
              className="w-full font-semibold"
            >
              Retry Verification
            </Button>
          )}
        </div>

      </Card>
    </main>
  );
}
