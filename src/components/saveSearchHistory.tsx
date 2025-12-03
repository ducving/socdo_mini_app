export function saveSearchHistory(keyword: string): void {
  if (!keyword || keyword.trim().length === 0) return;

  if (typeof window === "undefined") return;

  const trimmedKeyword = keyword.trim().toLowerCase();

  try {
    const historyStr = localStorage.getItem("searchHistory") || "[]";
    const history: { keyword: string; count: number }[] =
      JSON.parse(historyStr);

    // Kiểm tra từ khóa đã tồn tại chưa
    const existing = history.find((item) => item.keyword === trimmedKeyword);
    if (existing) {
      existing.count += 1; // tăng count nếu đã có
    } else {
      history.push({ keyword: trimmedKeyword, count: 1 }); // thêm mới
    }

    // Lưu lại
    localStorage.setItem("searchHistory", JSON.stringify(history));

    // Log ra console
    console.log("Search History:", history);
  } catch (error) {
    console.error("Failed to save search history", error);
  }
}
