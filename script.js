

const form = document.getElementById('reviewForm');
const reviewsList = document.getElementById('reviewsList');

function loadReviews() {
  const reviews = JSON.parse(localStorage.getItem('reviews')) || [];
  reviewsList.innerHTML = '';

  reviews.forEach(review => {
    const div = document.createElement('div');
    div.classList.add('review-box');
    div.innerHTML = `
      <strong>User:</strong> ${review.username} <br>
      <strong>Rating:</strong> ${review.rating} / 5 <br>
      <strong>Comment:</strong> ${review.comment} <br>
      <small><em>Submitted at: ${review.time}</em></small>
    `;
    reviewsList.appendChild(div);
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const username = document.getElementById('username').value;
  const comment = document.getElementById('comment').value;
  const rating = document.getElementById('rating').value;
  const time = new Date().toLocaleString();

  const newReview = { username, comment, rating, time };

  const reviews = JSON.parse(localStorage.getItem('reviews')) || [];
  reviews.push(newReview);
  localStorage.setItem('reviews', JSON.stringify(reviews));

  form.reset();
  loadReviews();
});

window.onload = loadReviews;
