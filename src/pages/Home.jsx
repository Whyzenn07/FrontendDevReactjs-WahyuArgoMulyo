import React from "react";
import FilterBar from "../components/FilterBar";
import RestaurantCard from "../components/RestaurantCard";
import { useRestaurants } from "../hooks/useRestaurants";
import "./Home.css";

export default function Home() {
  const {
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
  } = useRestaurants();

  return (
    <main className="home">
      <div className="home__container">
        {/* Header */}
        <header className="home__header">
          <h1 className="home__title">Restaurants</h1>
          <p className="home__subtitle">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
            tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </header>

        {/* Divider */}
        <hr className="home__divider" />

        {/* Filters */}
        <FilterBar
          openNow={openNow}
          setOpenNow={setOpenNow}
          priceFilter={priceFilter}
          setPriceFilter={setPriceFilter}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          onClear={clearFilters}
        />

        {/* Divider */}
        <hr className="home__divider" />

        {/* Section title */}
        <h2 className="home__section-title">All Restaurants</h2>

        {/* Loading */}
        {loading && (
          <div className="home__loading">
            <div className="home__spinner" />
            <span>Loading restaurants...</span>
          </div>
        )}

        {/* Grid */}
        {!loading && displayed.length === 0 && (
          <div className="home__empty">
            <p>No restaurants match your filters.</p>
            <button className="home__empty-btn" onClick={clearFilters}>
              Clear all filters
            </button>
          </div>
        )}

        {!loading && displayed.length > 0 && (
          <div className="home__grid">
            {displayed.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </div>
        )}

        {/* Load more */}
        {!loading && hasMore && (
          <div className="home__load-more">
            <button className="home__load-btn" onClick={loadMore}>
              LOAD MORE
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
