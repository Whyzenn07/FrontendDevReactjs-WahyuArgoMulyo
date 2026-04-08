import React from "react";
import Dropdown from "./Dropdown";
import { PRICE_OPTIONS, CATEGORIES } from "../data/restaurants";
import "./FilterBar.css";

export default function FilterBar({
  openNow,
  setOpenNow,
  priceFilter,
  setPriceFilter,
  categoryFilter,
  setCategoryFilter,
  onClear,
}) {
  return (
    <div className="filterbar">
      <div className="filterbar__left">
        <span className="filterbar__label">Filter By:</span>

        <label className="filterbar__checkbox-wrap">
          <input
            type="checkbox"
            className="filterbar__checkbox"
            checked={openNow}
            onChange={(e) => setOpenNow(e.target.checked)}
          />
          <span className="filterbar__checkbox-label">Open Now</span>
        </label>

        <Dropdown
          value={priceFilter === "All" ? null : priceFilter}
          options={PRICE_OPTIONS}
          onChange={setPriceFilter}
          placeholder="All"
        />

        <Dropdown
          value={categoryFilter === "All Categories" ? null : categoryFilter}
          options={CATEGORIES}
          onChange={setCategoryFilter}
          placeholder="All Categories"
        />
      </div>

      <button className="filterbar__clear" onClick={onClear}>
        CLEAR ALL
      </button>
    </div>
  );
}
