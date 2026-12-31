export const BOX_STYLES = [
  { id: "son-mai", name: "Sơn Mài Đỏ Son", note: "Đỏ son khắc nhũ vàng" },
  { id: "may-tre", name: "Mây Tre Đan Phú Vinh", note: "Mộc mạc thủ công xanh" },
  { id: "giay-do", name: "Giấy Dó Hoa Sen", note: "Giấy dó ép hoa sen" },
];

export const GLASS_COLORS = [
  { id: "rose", name: "Hồng khói", tint: "rgba(184, 76, 84, 0.22)", swatch: "#c87980" },
  { id: "jade", name: "Xanh ngọc", tint: "rgba(41, 125, 99, 0.22)", swatch: "#4c9d82" },
  { id: "amber", name: "Hổ phách", tint: "rgba(199, 137, 49, 0.24)", swatch: "#d39a43" },
  { id: "clear", name: "Trong suốt", tint: "rgba(176, 202, 211, 0.14)", swatch: "#c5d9df" },
];

export const DEFAULT_GLASS_COLOR = "rose";

export function giftBoxImage(style, glassColor) {
  const s = BOX_STYLES.find((x) => x.name === style || x.id === style)?.id || "son-mai";
  const c = GLASS_COLORS.find((x) => x.id === glassColor || x.name === glassColor)?.id || DEFAULT_GLASS_COLOR;
  return `/assets/images/hop-qua/hop-qua-${s}-${c}.jpg`;
}
