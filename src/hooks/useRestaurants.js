import { useState, useEffect, useCallback } from "react";
import { RESTAURANTS } from "../data/restaurants";

const PAGE_SIZE = 8;

export function useRestaurants() {
  const [allData, setAllData] = useState([]);
  const [displayed, setDisplayed] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);

  // Filters
  const [openNow, setOpenNow] = useState(false);
  const [priceFilter, setPriceFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");

  // Simulate server-side category filter + client-side open/price filter
  const applyFilters = useCallback(
    (data, currentPage) => {
      let filtered = [...data];

      // Category is "server-side" — filter on full dataset
      if (categoryFilter !== "All Categories") {
        filtered = filtered.filter((r) =>
          r.categories.some((c) =>
            c.title.toLowerCase() === categoryFilter.toLowerCase()
          )
        );
      }

      // Client-side: open now
      if (openNow) {
        filtered = filtered.filter((r) => !r.is_closed);
      }

      // Client-side: price
      if (priceFilter !== "All") {
        filtered = filtered.filter((r) => r.price === priceFilter);
      }

      const paginated = filtered.slice(0, currentPage * PAGE_SIZE);
      setDisplayed(paginated);
      setHasMore(filtered.length > currentPage * PAGE_SIZE);
    },
    [openNow, priceFilter, categoryFilter]
  );

  // Simulate initial fetch
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setAllData(RESTAURANTS);
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  // Re-apply filters when they change
  useEffect(() => {
    setPage(1);
    applyFilters(allData, 1);
  }, [allData, openNow, priceFilter, categoryFilter, applyFilters]);

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    applyFilters(allData, nextPage);
  };

  const clearFilters = () => {
    setOpenNow(false);
    setPriceFilter("All");
    setCategoryFilter("All Categories");
  };

  return {
    displayed,
    loading,
    hasMore,
    openNow,
    setOpenNow,
    priceFilter,
    setPriceFilter,
    categoryFilter,
    setCategoryFilter,
    loadMore,
    clearFilters,
  };
}
