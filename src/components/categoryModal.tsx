import { categoriesState } from "@/state";
import { useAtomValue } from "jotai";
import { ArrowLeft } from "lucide-react";
import { useState, useMemo } from "react";
import TransitionLink from "./transition-link";
import { Category } from "@/types";
import iconShop from "@/img/icon_shop.png";
import { useNavigate } from "react-router-dom";
import StickyHeader from "./stickyHeader";

export default function CategoryPage() {
  const navigate = useNavigate();
  const categories = useAtomValue(categoriesState);

  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null
  );

  // MAIN categories
  const mainCategories = useMemo(() => {
    return categories.filter((cat) => !(cat as Category).parent_id);
  }, [categories]);

  // SUB categories
  const subCategories = useMemo(() => {
    if (!selectedCategoryId) {
      const first = mainCategories[0];
      if (first) {
        return categories.filter(
          (cat) => (cat as Category).parent_id === first.id
        );
      }
      return [];
    }
    return categories.filter(
      (cat) => (cat as Category).parent_id === selectedCategoryId
    );
  }, [categories, selectedCategoryId, mainCategories]);

  const currentSelectedId = selectedCategoryId ?? mainCategories[0]?.id ?? null;

  return (
    <div>
      <StickyHeader title="Danh mục sản phẩm" />

      <div className="flex flex-1 ">
        <div className="w-24 bg-gray-50 border-r overflow-y-auto max-h-[520px]">
          {mainCategories.map((category) => {
            const isSelected = currentSelectedId === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategoryId(category.id)}
                className={`w-full p-3 flex flex-col items-center gap-2 border-l-4 transition-all ${
                  isSelected
                    ? "bg-green-50 border-green-500"
                    : "bg-transparent border-transparent"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center overflow-hidden ${
                    isSelected ? "bg-green-100" : "bg-white"
                  }`}
                >
                  <img
                    src={category.image_url || category.image || ""}
                    className="w-full h-full object-cover"
                    alt={category.name}
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>
                <span
                  className={`text-xs text-center leading-tight ${
                    isSelected
                      ? "text-green-600 font-semibold"
                      : "text-gray-700"
                  }`}
                >
                  {category.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* CỘT PHẢI */}
        <div className="flex-1 overflow-y-auto bg-white h-[520px]">
          {currentSelectedId && (
            <div className="p-3 border-b flex items-center justify-between w-[300px]">
              <span
                className="text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded max-w-[160px] truncate inline-block align-middle"
                title={
                  mainCategories.find((c) => c.id === currentSelectedId)
                    ?.name || "Danh mục"
                }
              >
                {mainCategories.find((c) => c.id === currentSelectedId)?.name ||
                  "Danh mục"}
              </span>

              <TransitionLink
                to={`/category/${currentSelectedId}`}
                className="text-xs px-3 py-1 bg-green-100 text-green-700 rounded-full hover:bg-green-200 hover:text-green-800 transition-colors"
              >
                Xem thêm
              </TransitionLink>
            </div>
          )}

          <div className="p-4 grid grid-cols-3 gap-4">
            {subCategories.length > 0 ? (
              subCategories.map((subCategory) => (
                <TransitionLink
                  key={subCategory.id}
                  to={`/category/${subCategory.id}`}
                  onClick={() => navigate(-1)}
                  className="flex flex-col items-center gap-2 cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                    <img
                      src={subCategory.image_url || subCategory.image || ""}
                      className="object-cover w-12 h-12"
                      alt={subCategory.name}
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                      }}
                    />
                  </div>
                  <span
                    className="text-center text-gray-900 line-clamp-2"
                    style={{ fontSize: "13px" }}
                  >
                    {subCategory.name}
                  </span>
                </TransitionLink>
              ))
            ) : (
              <div className="col-span-3 flex flex-col items-center justify-center py-8 px-4">
                <img
                  src={iconShop}
                  alt="Không có danh mục"
                  className="w-24 h-24 object-contain opacity-80 mb-4"
                />
                <p className="text-sm text-gray-500 text-center">
                  Chưa có danh mục nào
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
