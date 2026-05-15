import { ShoppingCart } from "lucide-react";

interface AccProps {
  id: string;
  price: string;
  rank: string;
  image: string;
}

export default function AccountCard({ id, price, rank, image }: AccProps) {
  return (
    <div className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-ff-blue/50 transition-all">
      <div className="relative h-44 bg-gray-800">
        <img
          src={image}
          alt="Acc"
          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
        />
      </div>
      <div className="p-4">
        <h4 className="font-bold text-base mb-2">ACC FF #{id}</h4>
        <p className="text-xs text-gray-400 mb-4 uppercase">
          Rank: <span className="text-white">{rank}</span>
        </p>
        <div className="flex items-center justify-between">
          <p className="text-xl font-black text-ff-blue">{price}</p>
          <button className="bg-ff-blue/10 text-ff-blue p-2 rounded-lg hover:bg-ff-blue hover:text-ff-dark transition">
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
