import React from "react";
import { useNavigate } from "react-router-dom";
import { FlashSale as FlashSaleType } from "@/api/service/flash-sale.service";
import { Sliders } from "lucide-react";

// Countdown hook
function useCountdown(targetTime?: number) {
  const [timeLeft, setTimeLeft] = React.useState({
    days: 0,
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  React.useEffect(() => {
    if (!targetTime) return;

    const update = () => {
      const now = Math.floor(Date.now() / 1000);
      const diff = targetTime - now;

      if (diff <= 0) return;

      const days = Math.floor(diff / 86400);
      const hours = Math.floor((diff % 86400) / 3600)
        .toString()
        .padStart(2, "0");
      const minutes = Math.floor((diff % 3600) / 60)
        .toString()
        .padStart(2, "0");
      const seconds = (diff % 60).toString().padStart(2, "0");

      setTimeLeft({ days, hours, minutes, seconds });
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [targetTime]);

  return timeLeft;
}

interface FlashSaleGridProps {
  flashSales: FlashSaleType[];
}
const FlashSaleGrid: React.FC<FlashSaleGridProps> = ({ flashSales }) => {
  const navigate = useNavigate();

  return (
    <div className="p-4 grid grid-cols-2 gap-4">
      {flashSales
        .filter((sale) => sale.timeline === "09:00") // 👈 lọc ở đây
        .map((sale) =>
          sale.main_products?.map((p) => {
            const name = p.tieu_de;
            const image = p.image_url;
            const priceNew = Number(p.gia_moi);
            const priceOld = Number(p.gia_cu);
            const discount = p.discount_percent;

            return (
              <div
                key={p.id}
                className="bg-white rounded-lg shadow p-3 flex flex-col cursor-pointer"
                onClick={() => navigate(`/san-pham/${p.id}`)}
              >
                {/* Image */}
                <div className="flex justify-center mb-2">
                  <img
                    src={image}
                    alt={name}
                    className="w-full h-32 object-contain"
                  />
                </div>

                {/* Name */}
                <div className="text-sm font-medium text-gray-800 mb-1 truncate">
                  {name}
                </div>

                {/* Price */}
                <div className="flex items-center gap-2">
                  <span className="text-red-500 font-bold text-base">
                    {priceNew.toLocaleString("vi-VN")}₫
                  </span>

                  {priceOld > 0 && (
                    <span className="text-gray-400 line-through text-xs">
                      {priceOld.toLocaleString("vi-VN")}₫
                    </span>
                  )}
                </div>

                {/* Discount */}
                {discount > 0 && (
                  <div className="text-xs text-white bg-red-500 px-2 py-1 rounded w-fit mt-1">
                    Giảm {discount}%
                  </div>
                )}
              </div>
            );
          })
        )}
    </div>
  );
};

export default FlashSaleGrid;
