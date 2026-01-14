import { Product } from "@/types";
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
  variant_id?: string | null;
  color: string;
  size: string;
  gia_cu: string | number;
  gia: string | number;
  so_luong: string | number;
}

export interface MainProduct {
  id: number;
  tieu_de: string;
  minh_hoa: string;
  gia_cu: string | number;
  gia_moi: string | number;
  link: string;
  shop: string;
  ban: string | number;
  total_reviews: string | number;
  average_rating: string | number;
  gia_cu_formatted?: string;
  gia_moi_formatted?: string;
  discount_percent?: number;
  image_url?: string;
  product_url?: string;
  rating?: number;
  reviews_count?: number;
  sold_count?: number;
  voucher_icon?: string;
  freeship_icon?: string;
  chinhhang_icon?: string;
}

export interface SubProduct {
  id: number;
  tieu_de: string;
  minh_hoa: string;
  gia_cu: string | number;
  gia_moi: string | number;
  link: string;
  shop: string;
  ban: string | number;
  total_reviews: string | number;
  average_rating: string | number;
  gia_cu_formatted?: string;
  gia_moi_formatted?: string;
  discount_percent?: number;
  image_url?: string;
  product_url?: string;
  rating?: number;
  reviews_count?: number;
  sold_count?: number;
  voucher_icon?: string;
  freeship_icon?: string;
  chinhhang_icon?: string;
}

export interface FlashSale {
  id: number;
  shop_id: number;
  title: string;
  type: string;
  status: number;
  timeline: string;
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
  main_products?: Product[];
  sub_products?: SubProduct[];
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

    const params = new URLSearchParams({});
    const endpoint = buildEndpointWithQuery("flash_sale", params.toString());
    const response = await fetch(endpoint, {
      headers: {
        Authorization: `Bearer ${sellerToken}`,
      },
    });

    return response.json();
  }
}
