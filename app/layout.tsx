// app/layout.tsx
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="bg-ff-dark text-white flex flex-col min-h-screen">
        <Navbar />
        {/* 'children' chính là nội dung trang chủ cũ của bạn */}
        <div className="flex-grow">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
