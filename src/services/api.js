const BASE_URL = process.env.REACT_APP_API_URL;

export async function getRestaurants({ category = "", page = 1, limit = 8 }) {
  const params = new URLSearchParams({ page, limit });
  if (category && category !== "All Categories") {
    params.append("cuisine", category); // MockAPI support filter by field value
  }

  const res = await fetch(`${BASE_URL}/restaurants?${params}`);
  if (!res.ok) throw new Error("Gagal mengambil data restoran");
  return res.json(); // array of restaurants
}

export async function getRestaurantById(id) {
  const res = await fetch(`${BASE_URL}/restaurants/${id}`);
  if (!res.ok) throw new Error("Restoran tidak ditemukan");
  return res.json();
}

export async function getReviews(restaurantId) {
  const res = await fetch(`${BASE_URL}/reviews?restaurantId=${restaurantId}`);
  if (!res.ok) throw new Error("Gagal mengambil reviews");
  return res.json();
}
