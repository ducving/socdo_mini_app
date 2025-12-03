import { Order } from "@/types";
import { formatPrice } from "@/utils/format";
import { useNavigate } from "react-router-dom";

interface OrderSummaryProps {
  order: Order;
  onBeforeNavigate?: () => void; // Callback để đóng modal trước khi navigate
}

function OrderSummary({ order, onBeforeNavigate }: OrderSummaryProps) {
  const navigate = useNavigate();
  const productList = Object.values(order.products);

  // Format date from createdAtReadable or createdAt
  const formatDate = () => {
    // Nếu API đã có trường readable => chỉ lấy phần ngày/tháng/năm
    if (order.created_at_readable) {
      const [datePart] = order.created_at_readable.split(" ");
      return datePart;
    }

    // Nếu chỉ có timestamp thì format thủ công
    if (order.createdAt || order.createdAt) {
      const timestamp = order.createdAt ?? order.createdAt;
      const date = new Date(timestamp * 1000);
      const day = String(date.getDate()).padStart(2, "0");
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const year = date.getFullYear();
      return `${day}/${month}/${year}`;
    }

    return "";
  };

  const statusKey = {
    "0": "Chờ Xử Lý",
    "1": "Đã tiếp Nhận",
    "2": "Đã Giao ",
    "3": "Hủy",
    "4": "Xác nhận hủy đơn hàng",
    "5": "Giao hàng thành công",
    "6": "Đã hoàn đơn",
    "7": "Lỗi khi giao hàng",
    "8": "Đang vận chuyển",
    "9": "Đang chờ lên lịch lại",
    "10": "Đã phân công tài xế",
    "11": "Đã lấy hàng",
    "12": "Đã đến bưu cục",
    "14": "Ngoại lệ trả hàng",
  };

  const statusColor: Record<string, string> = {
    "0": "text-gray-500",
    "1": "text-blue-500", // Đã tiếp Nhận
    "2": "text-purple-500", // Đã Giao cho đơn vị vận chuyển
    "3": "text-red-500", // Yêu cầu hủy đơn hàng
    "4": "text-yellow-700", // Xác nhận hủy đơn hàng
    "5": "text-green-500", // Giao hàng thành công
    "6": "text-gray-400", // Đã hoàn đơn
    "7": "text-red-500", // Lỗi khi giao hàng
    "8": "text-indigo-500", // Đang vận chuyển
    "9": "text-orange-500", // Đang chờ lên lịch lại
    "10": "text-blue-700", // Đã phân công tài xế
    "11": "text-blue-400", // Đã lấy hàng
    "12": "text-indigo-400", // Đã đến bưu cục
    "14": "text-red-400", // Ngoại lệ trả hàng
  };

  const handleViewDetails = () => {
    if (onBeforeNavigate) {
      onBeforeNavigate();
    }
    localStorage.setItem("selectedOrder", JSON.stringify(order));
    navigate(`/order/${order.id}`, { state: order });
  };

  return (
    <div className="w-full bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="px-4 pt-4   border-gray-100">
        <div className="flex items-start justify-between ">
          <div className="flex-1">
            <div className="text-sm font-bold text-gray-700 mb-1">
              {(order as any).order_code || order.orderCode || order.id}
            </div>
          </div>
          <div className="text-right">
            <div
              className={`text-xs mb-1 ${
                statusColor[order.status] ?? "text-gray-400"
              }`}
            >
              {statusKey[order.status] ?? order.status}
            </div>
          </div>
        </div>
      </div>

      {/* Product List */}
      <div className="px-3 py-2 w-full">
        {productList.map((product: any, idx: number) => {
          // Parse price: remove both comma and dot separators
          const productPrice = Number(
            product.gia_moi?.replace(/[,\.]/g, "") || 0
          );
          const subtotal = productPrice * product.soluong;

          const formatProductDetails = () => {
            const parts: string[] = [];
            if (product.color) parts.push(`Màu: ${product.color}`);
            if (product.size) parts.push(`Size: ${product.size}`);
            return parts.join(" ");
          };

          return (
            <div
              key={idx}
              className="flex items-start gap-3 mb-2 last:mb-0 w-full"
            >
              {/* Product Image */}
              <div className="relative flex-shrink-0">
                <div className="w-20 h-20 overflow-hidden rounded-2xl border border-gray-200">
                  <img
                    src={
                      product.minh_hoa?.startsWith("http")
                        ? product.minh_hoa
                        : `https://socdo.vn${product.minh_hoa}`
                    }
                    alt={product.tieu_de}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Product Info */}
              <div className="flex-1 min-w-0">
                <div className="text-sm text-gray-900 mb-1.5 line-clamp-2">
                  {product.tieu_de}
                </div>

                <div className="text-xs text-gray-500 mb-2">
                  {formatProductDetails()}
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex gap-2 text-sm font-semibold text-orange-500">
                      {formatPrice(productPrice)}
                      <p className="text-gray-500">x{product.soluong}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-gray-900 bg-gray-100 px-2 py-1 rounded">
                      {formatPrice(subtotal)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        <div className=" font-semibold text-orange-500 flex gap-3 text-sm">
          <p className="text-black ">Phí vận chuyển:</p>
          {formatPrice(order.shipping_fee)}
        </div>
        <div className="text-sm font-semibold text-blue-500 flex gap-3 ">
          <p className="text-black">Tổng số tiền:</p>
          {formatPrice(order.total)}
        </div>
      </div>
    </div>
  );
}

export default OrderSummary;
