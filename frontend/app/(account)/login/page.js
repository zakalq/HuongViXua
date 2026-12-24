import Account from "@/components/body/account/Account";

export const metadata = { title: "Tài Khoản — Hương Vị Xưa" };

export default function Login() {
  return (
    <main className="py-12">
      <div className="max-w-md mx-auto px-4">
        <div className="bg-cream-card border border-crimson/15 rounded-3xl p-6 sm:p-8 shadow-heritage"><Account /></div>
      </div>
    </main>
  );
}
