import { useState, useEffect, useCallback } from "react";
import { getRestaurants } from "../services/api";

export function useRestaurants() {
  const [displayed, setDisplayed] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [openNow, setOpenNow] = useState(false);
  const [priceFilter, setPriceFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");

  const fetchData = useCallback(
    async (reset = false) => {
      setLoading(true);
      setError(null);
      const currentPage = reset ? 1 : page;
      try {
        // Category = server-side (dikirim ke API)
        const data = await getRestaurants({
          category: categoryFilter,
          page: currentPage,
          limit: 8,
        });

        // Price & Open Now = client-side filter
        let filtered = data;
        if (openNow) filtered = filtered.filter((r) => !r.is_closed);
        if (priceFilter !== "All")
          filtered = filtered.filter((r) => r.price === priceFilter);

        if (reset) {
          setDisplayed(filtered);
          setPage(2);
        } else {
          setDisplayed((prev) => [...prev, ...filtered]);
          setPage((p) => p + 1);
        }
        setHasMore(data.length === 8);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    },
    [page, categoryFilter, openNow, priceFilter],
  );

  useEffect(() => {
    fetchData(true);
  }, [categoryFilter, openNow, priceFilter]);

  return {
    displayed,
    loading,
    error,
    hasMore,
    openNow,
    setOpenNow,
    priceFilter,
    setPriceFilter,
    categoryFilter,
    setCategoryFilter,
    loadMore: () => fetchData(false),
    clearFilters: () => {
      setOpenNow(false);
      setPriceFilter("All");
      setCategoryFilter("All Categories");
    },
  };
}
