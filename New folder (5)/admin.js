// ========== INITIALIZATION ==========
function init() {
  renderStories();
  renderUpcoming();
  renderGames();
  updateCartCount();
  updateWishlistCount();
  
  // Event Listeners - FIXED
  document.getElementById('wishlistBtn').addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    openWishlist();
  });
  
  document.getElementById('cartBtn').addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    openCart();
  });
  
  document.getElementById('userBtn').addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    openUserProfile();
  });
  
  document.getElementById('mobileSearchBtn').addEventListener('click', openMobileSearch);
  document.getElementById('searchInput').addEventListener('input', handleSearch);
  document.getElementById('mobileSearchInput').addEventListener('input', handleMobileSearch);
  
  // Setup tabs
  setupTabs();
  
  // Load orders if any
  if (orders.length === 0) {
    generateSampleOrders();
  }
  
  // Show welcome toast
  setTimeout(() => {
    showToast('🎮 Welcome to Brahmastra Game Store!', 'success');
 