import ProductGrid from "@/components/product-grid";
import Section from "@/components/section";
import { useAtomValue, useSetAtom } from "jotai";
import { loadable } from "jotai/utils";
import {
  recommendedProductsState,
  paginatedProductsState,
  hasMoreProductsState,
  loadMoreProductsAction,
  fetchInitialProductsAction,
  accumulatedProductsState,
} from "@/state";
import { useState, useEffect, useMemo } from "react";
import { Button } from "zmp-ui";
import { useLocation } from "react-router-dom";
import { Product as ProductType } from "@/types";

export default function Product() {
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const fetchInitial = useSetAtom(fetchInitialProductsAction);
  const accumulated = useAtomValue(accumulatedProductsState);

  const loadableRecommendedProducts = useAtomValue(
    loadable(recommendedProductsState)
  );
  const loadablePaginatedProducts = useAtomValue(
    loadable(paginatedProductsState)
  );
  const loadableHasMore = useAtomValue(loadable(hasMoreProductsState));
  const loadMore = useSetAtom(loadMoreProductsAction);

  const hasMore =
    loadableHasMore.state === "hasData" ? loadableHasMore.data : false;

  // 1️⃣ Lấy tất cả sản phẩm
  const allProducts =
    accumulated.length > 0
      ? accumulated
      : loadablePaginatedProducts.state === "hasData"
      ? loadablePaginatedProducts.data
      : [];

  // 2️⃣ Lấy search history từ localStorage
  const searchHistory: { keyword: string; count: number }[] = useMemo(() => {
    try {
      const history = JSON.parse(localStorage.getItem("searchHistory") || "[]");
      return history.sort((a, b) => b.count - a.count); // count giảm dần
    } catch (err) {
      console.error("Failed to parse searchHistory", err);
      return [];
    }
  }, []);

  const products = useMemo(() => {
    if (allProducts.length === 0) return [];

    if (searchHistory.length === 0) return allProducts;

    const prioritized: ProductType[] = [];
    const seen = new Set<string | number>();

    // 1️⃣ Thêm sản phẩm match search history theo count giảm dần
    searchHistory.forEach((item) => {
      allProducts.forEach((p) => {
        if (
          !seen.has(p.id) &&
          p.name.toLowerCase().includes(item.keyword.toLowerCase())
        ) {
          prioritized.push(p);
          seen.add(p.id);
        }
      });
    });

    // 2️⃣ Thêm phần còn lại (không match search history)
    const remaining = allProducts.filter((p) => !seen.has(p.id));

    return [...prioritized, ...remaining];
  }, [allProducts, searchHistory]);

  // 4️⃣ Fetch initial nếu accumulated rỗng
  useEffect(() => {
    if (accumulated.length === 0) {
      fetchInitial().catch(console.error);
    }
  }, []);

  const handleLoadMore = async () => {
    if (isLoadingMore || !hasMore) return;
    setIsLoadingMore(true);
    try {
      await loadMore();
      await new Promise((resolve) => setTimeout(resolve, 300)); // delay nhỏ để show loading
    } finally {
      setIsLoadingMore(false);
    }
  };

  const initialLoading =
    accumulated.length === 0 && loadableRecommendedProducts.state === "loading";

  return (
    <Section
      title={
        <span className="flex items-center gap-2 mt-1">
          <span className="text-xl " style={{ fontWeight: 550 }}>
            {isHome ? "GỢI Ý TỚI BẠN" : "CÁC SẢN PHẨM KHÁC"}
          </span>
        </span>
      }
    >
      {initialLoading && products.length === 0 ? (
        <div className="px-4 py-8 text-center">
          <div className="text-sm text-subtitle">Đang tải sản phẩm...</div>
        </div>
      ) : products.length === 0 ? (
        <div className="px-4 py-8 text-center">
          <div className="text-sm text-subtitle">
            Hiện không có sản phẩm nào
          </div>
        </div>
      ) : (
        <>
          <ProductGrid
            products={products}
            onLoadMore={handleLoadMore}
            hasMore={hasMore}
            loading={isLoadingMore}
          />
          {hasMore && !isLoadingMore && (
            <div className="px-4 pb-4 text-center">
              <Button size="small" variant="secondary" onClick={handleLoadMore}>
                Xem thêm sản phẩm
              </Button>
            </div>
          )}
        </>
      )}
    </Section>
  );
}
