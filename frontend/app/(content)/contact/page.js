import ContactBanner from "@/components/slide/ContactBanner";
import StoreAndForm from "@/components/body/contact/StoreAndForm";
import Faq from "@/components/body/contact/Faq";

export const metadata = { title: "Liên Hệ & Đặt Quà Doanh Nghiệp — Hương Vị Xưa" };

export default function Contact() {
  return (
    <main>
      <ContactBanner />
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <StoreAndForm />
          <Faq />
        </div>
      </section>
    </main>
  );
}
