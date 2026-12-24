import CartBanner from "@/components/slide/CartBanner";
import CartView from "@/components/body/cart/CartView";

export const metadata = { title: "Giỏ Bánh Của Bạn — Hương Vị Xưa" };

export default function Page() {
  return (
    <main>
      <CartBanner />
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <CartView />
        </div>
      </section>
    </main>
  );
}
