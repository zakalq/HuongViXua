import TrackingBanner from "@/components/slide/TrackingBanner";
import Tracking from "@/components/body/order/Tracking";

export const metadata = { title: "Tra Cứu Đơn Hàng — Hương Vị Xưa" };

export default async function OrderTracking({ searchParams }) {
  const { code } = await searchParams;
  return (
    <main>
      <TrackingBanner />
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Tracking key={code} code={typeof code === "string" ? code : ""} />
        </div>
      </section>
    </main>
  );
}
