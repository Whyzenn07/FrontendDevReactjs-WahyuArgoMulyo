import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import StarRating from "./StarRating";
import "./RestaurantCard.css";

export default function RestaurantCard({ restaurant }) {
  const navigate = useNavigate();
  const [imgErr, setImgErr] = useState(false);

  const cuisine = restaurant.categories?.[0]?.title?.toUpperCase() || "RESTAURANT";
  const isOpen = !restaurant.is_closed;

  return (
    <article className="rcard">
      <div className="rcard__img-wrap">
        {restaurant.photos?.[0] && !imgErr ? (
          <img
            className="rcard__img"
            src={restaurant.photos[0]}
            alt={restaurant.name}
            onError={() => setImgErr(true)}
            loading="lazy"
          />
        ) : (
          <div className="rcard__img-placeholder">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
              <path d="M12 3C9 3 7 5 7 8v1H5v12h14V9h-2V8c0-3-2-5-5-5zm-3 6V8a3 3 0 016 0v1H9z" fill="#cccccc"/>
            </svg>
          </div>
        )}
      </div>

      <div className="rcard__body">
        <h3 className="rcard__name">{restaurant.name}</h3>
        <div className="rcard__stars">
          <StarRating rating={restaurant.rating} size={18} />
        </div>
        <div className="rcard__meta">
          <span className="rcard__cuisine">{cuisine}</span>
          <span className="rcard__dot">·</span>
          <span className="rcard__price">{restaurant.price}</span>
        </div>
        <div className="rcard__status">
          <span className={`rcard__dot-status ${isOpen ? "rcard__dot-status--open" : "rcard__dot-status--closed"}`} />
          <span className={`rcard__status-text ${isOpen ? "rcard__status-text--open" : "rcard__status-text--closed"}`}>
            {isOpen ? "OPEN NOW" : "CLOSED"}
          </span>
        </div>
      </div>

      <button
        className="rcard__btn"
        onClick={() => navigate(`/restaurant/${restaurant.id}`)}
        aria-label={`Learn more about ${restaurant.name}`}
      >
        LEARN MORE
      </button>
    </article>
  );
}
