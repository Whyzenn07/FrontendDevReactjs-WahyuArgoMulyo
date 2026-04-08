import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { RESTAURANTS, REVIEWS, DEFAULT_REVIEWS } from "../data/restaurants";
import StarRating from "../components/StarRating";
import "./Detail.css";

function ReviewCard({ review }) {
  const [imgErr, setImgErr] = useState(false);
  const initial = review.user.name?.[0]?.toUpperCase() || "U";

  return (
    <div className="review">
      <div className="review__header">
        {review.user.image_url && !imgErr ? (
          <img
            className="review__avatar"
            src={review.user.image_url}
            alt={review.user.name}
            onError={() => setImgErr(true)}
          />
        ) : (
          <div className="review__avatar-fallback">{initial}</div>
        )}
        <div className="review__user-info">
          <p className="review__user-name">{review.user.name}</p>
          <StarRating rating={review.rating} size={15} />
        </div>
      </div>
      <p className="review__text">{review.text}</p>
    </div>
  );
}

export default function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [imgErr, setImgErr] = useState(false);

  const restaurant = RESTAURANTS.find((r) => r.id === id);

  if (!restaurant) {
    return (
      <div className="detail__not-found">
        <p>Restaurant not found.</p>
        <button onClick={() => navigate("/")}>← Back to list</button>
      </div>
    );
  }

  const reviews = REVIEWS[id] || DEFAULT_REVIEWS;
  const cuisine = restaurant.categories?.[0]?.title?.toUpperCase() || "RESTAURANT";
  const isOpen = !restaurant.is_closed;

  return (
    <main className="detail">
      <div className="detail__container">
        {/* Back button */}
        <button className="detail__back" onClick={() => navigate(-1)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
          Back to Restaurants
        </button>

        {/* Hero image */}
        {restaurant.photos?.[0] && !imgErr && (
          <div className="detail__hero-wrap">
            <img
              className="detail__hero"
              src={restaurant.photos[0]}
              alt={restaurant.name}
              onError={() => setImgErr(true)}
            />
          </div>
        )}

        {/* Restaurant info */}
        <div className="detail__info">
          <h1 className="detail__name">{restaurant.name}</h1>

          <div className="detail__rating-row">
            <StarRating rating={restaurant.rating} size={22} />
            <span className="detail__rating-num">{restaurant.rating.toFixed(1)}</span>
            <span className="detail__review-count">({restaurant.review_count} reviews)</span>
          </div>

          <div className="detail__meta-row">
            <span className="detail__cuisine">{cuisine}</span>
            <span className="detail__sep">·</span>
            <span className="detail__price">{restaurant.price}</span>
            <span className="detail__sep">·</span>
            <span className={`detail__status ${isOpen ? "detail__status--open" : "detail__status--closed"}`}>
              <span className={`detail__status-dot ${isOpen ? "detail__status-dot--open" : "detail__status-dot--closed"}`} />
              {isOpen ? "Open Now" : "Closed"}
            </span>
          </div>

          {restaurant.location && (
            <p className="detail__address">
              {restaurant.location.address1}, {restaurant.location.city}, {restaurant.location.state}
            </p>
          )}
          {restaurant.phone && (
            <p className="detail__phone">{restaurant.phone}</p>
          )}
        </div>

        {/* Divider */}
        <hr className="detail__divider" />

        {/* Reviews */}
        <section className="detail__reviews">
          <h2 className="detail__reviews-title">Reviews</h2>
          <div className="detail__reviews-list">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
