import { API_CONFIG } from "../types";
import { buildEndpointWithQuery } from "../utils/endpoint.util";
import { getShopIdFromToken, getSellerHeaders } from "../utils/token.util";

export interface FlashSaleVariant {
  variant_id: number;
  color: string;
  size: string;
  original_price: number;
  flash_price: number;
  quantity: number;
  discount_percent: number;
  savings: number;
}

export interface FlashSaleProduct {
  variant_id: string | null;
  color: string;
  size: string;
  gia_cu: string;
  gia: string;
  so_luong: string;
}

export interface FlashSale {
  id: number;
  shop_id: number;
  title: string;
  type: string;
  status: number;
  timeline: string | null;
  date_start: number;
  date_end: number;
  date_post: number;
  start_time: string;
  end_time: string;
  post_time: string;
  time_remaining: number;
  is_active: boolean;
  products: FlashSaleProduct[];
  products_count: number;
  main_product?: string;
  sub_product?: string;
  deal_status?: string;
}

export interface FlashSaleListResponse {
  success: boolean;
  message: string;
  data: {
    flashsales: FlashSale[];
    pagination: {
      current_page: number;
      total_pages: number;
      total_records: number;
      per_page: number;
      has_next: boolean;
      has_prev: boolean;
    };
    filters: {
      status: number;
      loai: string;
      include_products: number;
      shop_id: number;
    };
  };
}

export class FlashSaleService {
  static async getFlashSales(): Promise<any> {
    const sellerToken = localStorage.getItem("sellerToken") ?? "";

    const params = new URLSearchParams({
      limit: "100",
      page: "1",
    });
    const endpoint = buildEndpointWithQuery("flash_sale", params.toString());
    const response = await fetch(endpoint, {
      headers: {
        Authorization: `Bearer ${sellerToken}`,
      },
    });

    return response.json();
  }
}
