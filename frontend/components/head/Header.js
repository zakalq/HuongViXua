"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useShop } from "../shared/shop";
import TopBar from "./TopBar";
import DesktopNav from "../nav/DesktopNav";
import MobileNav from "../nav/MobileNav";
import { formatVnd } from "../../lib/format";

export default function Header() {
  const { data, cart, wishlist, user, setOverlay } = useShop();
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const icon = "rounded-full bg-white border border-crimson/15 text-ink hover:border-crimson hover:text-crimson hover:bg-crimson-soft transition";

  return (
    <>
      <TopBar />

      <header className={`sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b border-crimson/15 transition-shadow ${scrolled ? "shadow-md" : ""}`}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <Link href="/" className="group flex items-center gap-2.5 shrink-0">
            <span className="w-11 h-11 rounded-xl border-2 border-crimson bg-gradient-to-br from-white to-cream-soft shadow-sm flex items-center justify-center text-center font-serif font-bold text-[10px] leading-tight tracking-wider text-crimson ring-2 ring-inset ring-gold/40 transition-transform group-hover:-rotate-3">
              HƯƠNG<br />XƯA
            </span>
            <span className="hidden sm:flex flex-col leading-none">
              <span className="font-serif text-2xl font-bold text-crimson tracking-wide">{data.site.name}</span>
              <span className="text-[10px] uppercase tracking-[0.16em] text-ink-muted mt-0.5">Bánh Cổ Truyền · Từ 1986</span>
            </span>
          </Link>

          <DesktopNav />

          <div className="flex items-center gap-2">
            <button type="button" className={`w-10 h-10 flex items-center justify-center ${icon}`} aria-label="Tìm kiếm" onClick={() => setOverlay("search")}>
              <i className="fa-solid fa-magnifying-glass text-sm" />
            </button>
            <button type="button" className={`relative w-10 h-10 flex items-center justify-center ${icon}`} aria-label="Bánh yêu thích" title="Bánh yêu thích" onClick={() => setOverlay("wishlist")}>
              <i className="fa-regular fa-heart text-sm" />
              {wishlist.length > 0 && <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-crimson text-white text-[10px] font-bold flex items-center justify-center border-2 border-cream">{wishlist.length}</span>}
            </button>
            <Link href="/login" className={`h-10 px-3 inline-flex items-center gap-2 text-sm ${icon}`} aria-label="Tài khoản">
              <i className="fa-regular fa-user" /><span className="hidden md:inline">{user ? user.name.split(" ").pop() : "Đăng nhập"}</span>
            </Link>
            <button type="button" className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-gradient-to-r from-crimson to-crimson-dark text-white text-sm font-medium border border-gold-bright/30 hover:shadow-lg transition" onClick={() => setOverlay("cart")}>
              <i className="fa-solid fa-bag-shopping" />
              <span className="hidden sm:inline">Giỏ bánh</span>
              <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-gold-bright text-ink text-xs font-bold inline-flex items-center justify-center">{cart.count}</span>
            </button>
            <button type="button" className="lg:hidden w-10 h-10 rounded-xl border border-crimson/20 text-crimson flex items-center justify-center text-lg" aria-label="Mở menu" aria-expanded={mobile} onClick={() => setMobile(!mobile)}>
              <i className="fa-solid fa-bars" />
            </button>
          </div>
        </div>

        {mobile && <MobileNav onClose={() => setMobile(false)} />}
      </header>
    </>
  );
}
