// ============================================
// THEME TOGGLE FUNCTIONALITY
// ============================================

// Load saved theme on page load
function loadTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    $('.switch').addClass('night show-stars');
    $('.sky').addClass('dark');
    $('.moon').addClass('moon-slide');
  } else {
    document.body.classList.remove('dark-mode');
    $('.switch').removeClass('night show-stars');
    $('.sky').removeClass('dark');
    $('.moon').removeClass('moon-slide');
  }
}

// Initialize theme on page load
$(document).ready(function() {
  loadTheme();
  
  // jQuery click handler for switch toggle
  $('.switch').click(function() {
    $(this).toggleClass('night');
    $(this).parent().toggleClass('dark');
    $('.moon').toggleClass('moon-slide');
    $(this).toggleClass('show-stars');
    
    // Toggle body dark-mode class
    $('body').toggleClass('dark-mode');
    
    // Save to localStorage
    const isDark = $('body').hasClass('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
});

