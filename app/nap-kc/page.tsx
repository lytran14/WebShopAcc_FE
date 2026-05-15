// app/nap-kc/page.tsx
"use client";
import TopUpForm from "@/components/TopUpForm";

export default function NapKCPage() {
  return (
    <div className="min-h-screen bg-ff-dark pt-28 pb-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black italic text-ff-blue uppercase">
            Nạp Kim Cương
          </h1>
        </div>

        {/* Chỉ cần gọi Component vào đây */}
        <TopUpForm />
      </div>
    </div>
  );
}
