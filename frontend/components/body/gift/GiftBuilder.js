"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useShop } from "../../shared/shop";
import { giftBoxItem } from "../../../lib/cart";
import BoxOptions from "./BoxOptions";
import CakePicker from "./CakePicker";
import TeaAndCard from "./TeaAndCard";
import BoxPreview from "./BoxPreview";
import { DEFAULT_GLASS_COLOR, GLASS_COLORS } from "./glass";

export default function GiftBuilder() {
  const { data, toast, pushItem } = useShop();
  const router = useRouter();
  const [size, setSize] = useState(4);
  const [style, setStyle] = useState("Sơn Mài Đỏ Son");
  const [glassColor, setGlassColor] = useState(DEFAULT_GLASS_COLOR);
  const [slots, setSlots] = useState([]); // vị trí trong hộp; ngăn trống là null
  const cakes = slots.filter(Boolean);
  const [includeTea, setIncludeTea] = useState(false);
  const [message, setMessage] = useState("");
  const [sender, setSender] = useState("");
  const eligible = data.products.filter((p) => p.gift_eligible);

  function pick(cake) {
    if (cakes.length >= size) return toast(`Hộp ${size} ngăn đã đầy! Bỏ bớt 1 ngăn hoặc đổi sang hộp 6 ngăn nhé.`, false);
    const next = Array.from({ length: size }, (_, i) => slots[i] || null);
    next[next.indexOf(null)] = cake;
    setSlots(next);
  }
  function auto() {
    if (!eligible.length) return;
    setSlots(Array.from({ length: size }, (_, i) => eligible[i % eligible.length]));
    toast("Đã tự động phối hợp vị bánh đặc sản 3 miền vào hộp quà!");
  }
  function changeSize(n) {
    setSize(n);
    if (n < size) setSlots(cakes.slice(0, n));
  }
  function submit(e) {
    e.preventDefault();
    if (cakes.length !== size) return toast(`Vui lòng chọn đủ ${size} vị bánh cho hộp quà.`, false);
    const selectedGlass = GLASS_COLORS.find((color) => color.id === glassColor);
    pushItem(giftBoxItem({ size, style, glassColor, glassColorName: selectedGlass?.name, includeTea, message, sender, cakes }));
    router.push("/cart");
  }

  return (
    <form onSubmit={submit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-7 space-y-6">
        <BoxOptions size={size} setSize={changeSize} style={style} setStyle={setStyle} glassColor={glassColor} setGlassColor={setGlassColor} />
        <CakePicker cakes={eligible} onPick={pick} onAuto={auto} />
        <TeaAndCard includeTea={includeTea} setIncludeTea={setIncludeTea} message={message} setMessage={setMessage} sender={sender} setSender={setSender} />
      </div>
      <div className="lg:col-span-5">
        <BoxPreview size={size} style={style} glassColor={glassColor} slots={slots} includeTea={includeTea} message={message} sender={sender}
          onRemove={(i) => setSlots(slots.map((c, n) => (n === i ? null : c)))} onClear={() => setSlots([])}
          onSwap={(a, b) => {
            const next = Array.from({ length: size }, (_, i) => slots[i] || null);
            [next[a], next[b]] = [next[b], next[a]];
            setSlots(next);
          }} />
      </div>
    </form>
  );
}
