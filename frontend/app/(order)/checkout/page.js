import CheckoutBanner from "@/components/slide/CheckoutBanner";
import Checkout from "@/components/body/checkout/Checkout";

export const metadata = { title: "Thanh Toán & Đặt Bánh — Hương Vị Xưa" };

export default function Page() {
  return (
    <main>
      <CheckoutBanner />
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Checkout />
        </div>
      </section>
    </main>
  );
}
