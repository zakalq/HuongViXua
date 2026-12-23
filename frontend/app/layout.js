import "./globals.css";

export const metadata = {
  title: "Hương Vị Xưa — Tiệm Bánh Truyền Thống Thủ Công Từ 1986",
  description: "Tiệm bánh truyền thống thủ công Hương Vị Xưa",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Dancing+Script:wght@500;600;700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.2/css/all.min.css" />
      </head>
      <body className="bg-cream text-ink font-sans antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}
