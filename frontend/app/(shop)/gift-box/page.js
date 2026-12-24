import GiftBoxBanner from "@/components/slide/GiftBoxBanner";
import GiftBuilder from "@/components/body/gift/GiftBuilder";

export const metadata = { title: "Tự Chọn Hộp Quà Biếu Di Sản — Hương Vị Xưa" };

export default function GiftBox() {
  return (
    <main>
      <GiftBoxBanner />
      <section className="py-12">
        <div className="max-w-[1760px] mx-auto px-4">
          <GiftBuilder />
        </div>
      </section>
    </main>
  );
}
