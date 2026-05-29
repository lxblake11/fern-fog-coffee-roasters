"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/cart-context";
import {
  loadStripe,
  type Stripe,
  type StripeElementsOptions,
} from "@stripe/stripe-js";
import {
  Elements,
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import {
  updateCart,
  listShippingOptions,
  setShippingMethod,
  createPaymentCollection,
  initiatePaymentSession,
  completeCart,
  type Address,
  type ShippingOption,
} from "@/lib/medusa-checkout";

const STRIPE_KEY = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? "";
const stripePromise: Promise<Stripe | null> = STRIPE_KEY
  ? loadStripe(STRIPE_KEY)
  : Promise.resolve(null);

type Stage = "info" | "shipping" | "payment" | "done";

export default function CheckoutPage() {
  const router = useRouter();
  const { lines, subtotal } = useCart();
  const [cartId, setCartId] = useState<string | null>(null);
  const [stage, setStage] = useState<Stage>("info");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Form state
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState<Address>({
    first_name: "", last_name: "",
    address_1: "", city: "", province: "", postal_code: "",
    country_code: "us", phone: "",
  });

  // Shipping
  const [shippingOptions, setShippingOptions] = useState<ShippingOption[]>([]);
  const [selectedShipping, setSelectedShipping] = useState<string>("");

  // Payment
  const [clientSecret, setClientSecret] = useState<string | null>(null);

  useEffect(() => {
    const id = localStorage.getItem("fernfog_cart_id");
    if (!id) {
      router.push("/shop");
      return;
    }
    setCartId(id);
  }, [router]);

  if (!cartId) return null;
  if (lines.length === 0 && stage !== "done") {
    return (
      <>
        <Nav />
        <main className="min-h-[60vh] px-s2 py-s9 text-center md:px-s7">
          <p className="font-body italic text-graphite">Your bag is empty.</p>
        </main>
        <Footer />
      </>
    );
  }

  async function submitInfo(e: React.FormEvent) {
    e.preventDefault();
    if (!cartId) return;
    setError(null);
    setSubmitting(true);
    try {
      await updateCart(cartId, {
        email,
        shipping_address: address,
        billing_address: address,
      });
      const options = await listShippingOptions(cartId);
      setShippingOptions(options);
      if (options.length > 0) setSelectedShipping(options[0].id);
      setStage("shipping");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save details.");
    } finally {
      setSubmitting(false);
    }
  }

  async function submitShipping() {
    if (!cartId || !selectedShipping) return;
    setError(null);
    setSubmitting(true);
    try {
      await setShippingMethod(cartId, selectedShipping);
      const pc = await createPaymentCollection(cartId);
      const session = await initiatePaymentSession(pc.id);
      const stripeSession = session.payment_sessions?.find(
        (s: { provider_id: string }) => s.provider_id === "pp_stripe_stripe"
      );
      const secret = stripeSession?.data?.client_secret;
      if (!secret) throw new Error("No Stripe client secret returned.");
      setClientSecret(secret);
      setStage("payment");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not set shipping.");
    } finally {
      setSubmitting(false);
    }
  }

  const elementsOptions: StripeElementsOptions | undefined = clientSecret
    ? { clientSecret, appearance: { theme: "flat" } }
    : undefined;

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl px-s2 pb-s9 pt-s5 md:px-s7 md:pt-s7">
        <h1 className="mb-s5 font-display text-story-head font-light text-ink">
          Checkout
        </h1>

        <ol className="mb-s5 flex gap-s4 border-b border-rule pb-s2 font-mono text-mono-foot uppercase">
          {(["info", "shipping", "payment"] as Stage[]).map((s, i) => (
            <li
              key={s}
              className={stage === s ? "text-ink" : "text-graphite"}
            >
              {i + 1}. {s}
            </li>
          ))}
        </ol>

        {error && (
          <div className="mb-s4 border border-rule bg-paper p-s2 font-body text-notes text-ink">
            {error}
          </div>
        )}

        {stage === "info" && (
          <form onSubmit={submitInfo} className="grid grid-cols-1 gap-s3">
            <Label>Email
              <input required type="email" value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass} />
            </Label>
            <div className="grid grid-cols-2 gap-s2">
              <Label>First name
                <input required value={address.first_name}
                  onChange={(e) => setAddress({ ...address, first_name: e.target.value })}
                  className={inputClass} />
              </Label>
              <Label>Last name
                <input required value={address.last_name}
                  onChange={(e) => setAddress({ ...address, last_name: e.target.value })}
                  className={inputClass} />
              </Label>
            </div>
            <Label>Address
              <input required value={address.address_1}
                onChange={(e) => setAddress({ ...address, address_1: e.target.value })}
                className={inputClass} />
            </Label>
            <div className="grid grid-cols-2 gap-s2">
              <Label>City
                <input required value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  className={inputClass} />
              </Label>
              <Label>State
                <input required value={address.province}
                  onChange={(e) => setAddress({ ...address, province: e.target.value })}
                  className={inputClass} />
              </Label>
            </div>
            <Label>Postal code
              <input required value={address.postal_code}
                onChange={(e) => setAddress({ ...address, postal_code: e.target.value })}
                className={inputClass} />
            </Label>
            <button type="submit" disabled={submitting}
              className="mt-s2 border border-ink py-3 font-mono text-mono-tight uppercase text-ink hover:bg-ink hover:text-bone disabled:opacity-40">
              {submitting ? "Saving…" : "Continue to shipping"}
            </button>
          </form>
        )}

        {stage === "shipping" && (
          <div className="grid grid-cols-1 gap-s3">
            {shippingOptions.map((o) => (
              <button key={o.id} type="button"
                onClick={() => setSelectedShipping(o.id)}
                className={`flex items-center justify-between border p-s2 text-left ${
                  selectedShipping === o.id ? "border-ink" : "border-rule"
                }`}>
                <span className="font-body text-ink">{o.name}</span>
                <span className="font-display text-ink">${o.amount}</span>
              </button>
            ))}
            <button onClick={submitShipping} disabled={submitting || !selectedShipping}
              className="mt-s2 border border-ink py-3 font-mono text-mono-tight uppercase text-ink hover:bg-ink hover:text-bone disabled:opacity-40">
              {submitting ? "Setting…" : "Continue to payment"}
            </button>
          </div>
        )}

        {stage === "payment" && elementsOptions && (
          <Elements stripe={stripePromise} options={elementsOptions}>
            <PaymentForm
              cartId={cartId}
              onSuccess={(orderId) => router.push(`/order/${orderId}`)}
            />
          </Elements>
        )}

        <Summary lines={lines} subtotal={subtotal} />
      </main>
      <Footer />
    </>
  );
}

const inputClass =
  "mt-1 w-full border border-rule bg-bone px-s2 py-2 font-body text-ink focus:border-ink focus:outline-none";

function Label({ children }: { children: React.ReactNode }) {
  return <label className="block font-mono text-mono-foot uppercase text-graphite">{children}</label>;
}

function Summary({
  lines,
  subtotal,
}: {
  lines: { key: string; name: string; size: string; grind: string; price: number; qty: number }[];
  subtotal: number;
}) {
  return (
    <aside className="mt-s7 border-t border-rule pt-s4">
      <h2 className="mb-s3 font-mono text-mono uppercase text-graphite">Order</h2>
      <ul className="list-none">
        {lines.map((l) => (
          <li key={l.key} className="flex justify-between border-b border-rule py-2">
            <div>
              <p className="font-body text-ink">{l.name}</p>
              <p className="font-mono text-mono-foot uppercase text-graphite">
                {l.size} · {l.grind} · ×{l.qty}
              </p>
            </div>
            <span className="font-display text-ink">${l.price * l.qty}</span>
          </li>
        ))}
      </ul>
      <div className="mt-s2 flex justify-between font-display text-ink">
        <span>Subtotal</span>
        <span>${subtotal}</span>
      </div>
    </aside>
  );
}

function PaymentForm({
  cartId,
  onSuccess,
}: {
  cartId: string;
  onSuccess: (orderId: string) => void;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!stripe || !elements) return;
    setSubmitting(true);
    setError(null);
    try {
      const { error: stripeError } = await stripe.confirmPayment({
        elements,
        redirect: "if_required",
      });
      if (stripeError) {
        setError(stripeError.message ?? "Payment failed.");
        setSubmitting(false);
        return;
      }
      const result = await completeCart(cartId);
      if (result.type === "order") {
        localStorage.removeItem("fernfog_cart_id");
        onSuccess(result.order.id);
      } else {
        setError(result.error?.message ?? "Could not complete order.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Payment error.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-s3">
      <PaymentElement />
      {error && (
        <p className="font-body text-notes text-ink">{error}</p>
      )}
      <button type="submit" disabled={!stripe || submitting}
        className="border border-ink py-3 font-mono text-mono-tight uppercase text-ink hover:bg-ink hover:text-bone disabled:opacity-40">
        {submitting ? "Processing…" : "Complete order"}
      </button>
    </form>
  );
}
