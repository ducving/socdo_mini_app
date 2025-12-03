import { useSearchParams } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { useAtomValue } from "jotai";
import { loadable } from "jotai/utils";
import OrderList from "./order-list";
import { ordersState } from "@/state";
import StickyHeader from "@/components/stickyHeader";
import tcIcon from "@/img/icon_da_tieo_nhan.jpg";
import clhIcon from "@/img/icon_cho_lay_hang.jpg";
import cnIcon from "@/img/icon_cho_nhan.jpg";
import dgIcon from "@/img/icon3.jpg";
import dnIcon from "@/img/icon_da_nhan.png";
import dhIcon from "@/img/icon_da_huy.jpg";

const Tatca = () => (
  <img src={tcIcon} className="w-[35px] h-[35px] object-contain" />
);

const Choxuly = () => (
  <img src={cnIcon} className="w-[35px] h-[35px] object-contain" />
);
const Datiepnhan = () => (
  <img src={clhIcon} className="w-[35px] h-[35px] object-contain" />
);
const Danggiao = () => (
  <img src={dgIcon} className="w-[35px] h-[35px] object-contain" />
);
const Danhan = () => (
  <img src={dnIcon} className="w-[35px] h-[35px] object-contain" />
);
const Dahuy = () => (
  <img src={dhIcon} className="w-[35px] h-[35px] object-contain" />
);

export default function OrdersPage() {
  const [searchParams] = useSearchParams();
  const initialStatus = searchParams.get("status") || "0";
  const [status, setStatus] = useState(initialStatus);

  // Lấy tất cả orders để đếm số lượng theo status
  const allOrdersLoadable = useAtomValue(loadable(ordersState("all")));
  const allOrders =
    allOrdersLoadable.state === "hasData" ? allOrdersLoadable.data : [];

  // Đếm số lượng đơn hàng theo từng status
  const getOrderCount = (statusKey: string) => {
    if (statusKey === "all") return allOrders.length;
    return allOrders.filter((order) => order.status.toString() === statusKey)
      .length;
  };

  const statuses = [
    { key: "0", label: "Chờ xác nhận", icon: Choxuly },
    { key: "1", label: "Chờ lấy hàng", icon: Datiepnhan },
    { key: "2", label: "Chờ giao hàng", icon: Danggiao },
    { key: "5", label: "Đã nhận", icon: Danhan },
    { key: "3", label: "Đã hủy", icon: Dahuy },
  ];

  // Khi URL thay đổi status → cập nhật state
  useEffect(() => {
    const urlStatus = searchParams.get("status");
    if (urlStatus) setStatus(urlStatus);
  }, [searchParams]);

  const containerRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const activeIndex = statuses.findIndex((s) => s.key === status);
    const activeTab = tabsRef.current[activeIndex];
    if (activeTab && containerRef.current) {
      activeTab.scrollIntoView({
        behavior: "smooth", // cuộn mượt theo thời gian
        inline: "center", // đặt tab active vào giữa vùng scroll
        block: "nearest",
      });
    }
  }, [status, statuses]);

  return (
    <div className="h-full flex flex-col">
      <StickyHeader title="Tất cả đơn hàng" />
      <div
        ref={containerRef}
        className="flex overflow-x-auto scrollbar-hide border-b border-gray-200 bg-white"
      >
        {statuses.map((s, index) => {
          const isActive = s.key === status;
          const Icon = s.icon;
          const count = getOrderCount(s.key);
          return (
            <button
              ref={(el) => (tabsRef.current[index] = el)}
              key={s.key}
              onClick={() => setStatus(s.key)}
              className={`flex flex-col items-center justify-center px-4 py-3 transition-all flex-shrink-0 relative ${
                isActive ? "" : ""
              }`}
            >
              <div className="relative">
                <Icon />
                {count > 0 && (
                  <div className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {count}
                  </div>
                )}
              </div>
              <span
                className={`text-xs font-medium mt-1 ${
                  isActive ? "text-red-500" : "text-gray-900"
                }`}
              >
                {s.label}
              </span>
              {isActive && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500" />
              )}
            </button>
          );
        })}
      </div>
      {/* Danh sách đơn hàng */}
      <div className="flex-1 overflow-auto p-4">
        <OrderList ordersState={ordersState(status)} filterStatus={status} />
      </div>
    </div>
  );
}
