// ============================================
// INSTAGRAM CLONE - JavaScript
// ============================================

// Add page load animation
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

// Modal Elements
const editProfileModal = document.getElementById("editProfileModal");
const postModal = document.getElementById("postModal");
const editProfileBtn = document.getElementById("editProfileBtn");
const postModalImg = document.getElementById("postModalImg");

// Profile Form Elements
const profileForm = document.getElementById("profileForm");
const usernameInput = document.getElementById("usernameInput");
const nameInput = document.getElementById("nameInput");
const descInput = document.getElementById("descInput");

// Profile Display Elements
const usernameDisplay = document.getElementById("username");
const profileDescDisplay = document.getElementById("profileDesc");

// Tab Elements
const tabs = document.querySelectorAll(".tab");
const postsTab = document.getElementById("postsTab");
const reelsTab = document.getElementById("reelsTab");
const taggedTab = document.getElementById("taggedTab");

// ============================================
// PROFILE EDIT MODAL
// ============================================
editProfileBtn.addEventListener("click", () => {
  editProfileModal.style.display = "flex";
  document.body.style.overflow = "hidden";
  
  // Add ripple effect
  createRipple(event, editProfileBtn);
});

function closeEditModal() {
  const modalContent = editProfileModal.querySelector('.modal-content');
  modalContent.style.animation = 'modalSlideDown 0.3s ease-out';
  
  setTimeout(() => {
  editProfileModal.style.display = "none";
    document.body.style.overflow = "auto";
    modalContent.style.animation = '';
  }, 300);
}

// Handle Profile Form Submission
profileForm.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const username = usernameInput.value.trim();
  const name = nameInput.value.trim();
  const desc = descInput.value.trim();

  if (username) {
    usernameDisplay.textContent = username;
    // Update username in post modal
    const postUsernames = document.querySelectorAll(".post-username");
    postUsernames.forEach(el => el.textContent = username);
  }

  if (desc) {
    // Convert line breaks to <br> tags for display
    profileDescDisplay.innerHTML = desc.replace(/\n/g, '<br>');
  }

  // Update bio name if name is provided
  const bioName = document.querySelector(".bio-name strong");
  if (bioName && name) {
    bioName.textContent = name;
  }

  closeEditModal();
});

// ============================================
// POST MODAL
// ============================================
function openPostModal(imageSrc) {
  postModal.style.display = "flex";
  document.body.style.overflow = "hidden";
  
  // Add loading animation
  postModalImg.style.opacity = "0";
  postModalImg.src = imageSrc;
  
  postModalImg.onload = () => {
    postModalImg.style.transition = "opacity 0.3s ease";
    postModalImg.style.opacity = "1";
  };
}

function closePostModal() {
  const modalContent = postModal.querySelector('.modal-content');
  modalContent.style.animation = 'modalSlideDown 0.3s ease-out';
  
  setTimeout(() => {
  postModal.style.display = "none";
    postModalImg.src = "";
    document.body.style.overflow = "auto";
    modalContent.style.animation = '';
  }, 300);
}

// ============================================
// CLOSE MODALS ON OUTSIDE CLICK
// ============================================
window.addEventListener("click", (e) => {
  if (e.target === postModal) {
    closePostModal();
  }
  if (e.target === editProfileModal) {
    closeEditModal();
  }
});

// ============================================
// CLOSE MODALS ON ESC KEY
// ============================================
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (postModal.style.display === "flex") {
      closePostModal();
    }
    if (editProfileModal.style.display === "flex") {
      closeEditModal();
    }
  }
});

// ============================================
// TAB SWITCHING
// ============================================
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    // Remove active class from all tabs
    tabs.forEach(t => t.classList.remove("active"));
    
    // Add active class to clicked tab
    tab.classList.add("active");
    
    // Get the tab type
    const tabType = tab.getAttribute("data-tab");
    
    // Hide all sections
    postsTab.style.display = "none";
    reelsTab.style.display = "none";
    taggedTab.style.display = "none";
    
    // Show the corresponding section
    if (tabType === "posts") {
      postsTab.style.display = "grid";
    } else if (tabType === "reels") {
      reelsTab.style.display = "grid";
    } else if (tabType === "tagged") {
      taggedTab.style.display = "grid";
    }
  });
});

// ============================================
// HIGHLIGHT FUNCTIONALITY
// ============================================
function openHighlight(id) {
  // Create a simple alert for now
  // In a real app, this would open a story viewer
  const highlightNames = {
    1: "Makanan",
    2: "Travel",
    3: "Nature",
    4: "Hobi"
  };
  
  alert(`Membuka highlight: ${highlightNames[id] || 'Unknown'}`);
  
  // You could implement a full story viewer here
}

// ============================================
// SIDEBAR NAVIGATION (INTERACTIVITY)
// ============================================
const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(item => {
  item.addEventListener("click", function(e) {
    // Remove active from all
    navItems.forEach(nav => nav.classList.remove("active"));
    
    // Add active to clicked item
    this.classList.add("active");
    
    // Add ripple effect
    createRipple(e, this);
  });
});

// ============================================
// RIPPLE EFFECT FUNCTION
// ============================================
function createRipple(event, element) {
  const ripple = document.createElement('span');
  const rect = element.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = event.clientX - rect.left - size / 2;
  const y = event.clientY - rect.top - size / 2;
  
  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left = x + 'px';
  ripple.style.top = y + 'px';
  ripple.classList.add('ripple');
  
  element.style.position = 'relative';
  element.style.overflow = 'hidden';
  element.appendChild(ripple);
  
  setTimeout(() => {
    ripple.remove();
  }, 600);
}

// ============================================
// POST ACTIONS (LIKE, COMMENT, SHARE)
// ============================================
document.addEventListener("click", (e) => {
  // Like button
  if (e.target.closest(".action-buttons button:first-child") || 
      e.target.closest(".fa-heart")) {
    const heartIcon = e.target.closest("button")?.querySelector("i") || e.target;
    
    if (heartIcon.classList.contains("far")) {
      heartIcon.classList.remove("far");
      heartIcon.classList.add("fas");
      heartIcon.style.color = "#ed4956";
    } else if (heartIcon.classList.contains("fas") && heartIcon.style.color) {
      heartIcon.classList.remove("fas");
      heartIcon.classList.add("far");
      heartIcon.style.color = "";
    }
  }
  
  // Bookmark button
  if (e.target.closest(".btn-bookmark") || 
      e.target.closest(".fa-bookmark")) {
    const bookmarkIcon = e.target.closest("button")?.querySelector("i") || e.target;
    
    if (bookmarkIcon.classList.contains("far")) {
      bookmarkIcon.classList.remove("far");
      bookmarkIcon.classList.add("fas");
    } else if (bookmarkIcon.classList.contains("fas")) {
      bookmarkIcon.classList.remove("fas");
      bookmarkIcon.classList.add("far");
    }
  }
});

// ============================================
// COMMENT FUNCTIONALITY
// ============================================
const addCommentInput = document.querySelector(".add-comment input");
const postCommentBtn = document.querySelector(".btn-post-comment");

if (addCommentInput && postCommentBtn) {
  // Enable/disable post button based on input
  addCommentInput.addEventListener("input", () => {
    if (addCommentInput.value.trim()) {
      postCommentBtn.style.opacity = "1";
      postCommentBtn.style.cursor = "pointer";
    } else {
      postCommentBtn.style.opacity = "0.3";
      postCommentBtn.style.cursor = "default";
    }
  });

  // Post comment
  postCommentBtn.addEventListener("click", () => {
    const commentText = addCommentInput.value.trim();
    
    if (commentText) {
      const commentsContainer = document.querySelector(".post-comments");
      const username = usernameDisplay.textContent;
      const profilePic = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRNnYKYatFi42bBjAGk7osRmcSY4pWzuEFwrK0xZA3B9Z5Os2VC0UI_dcNtPCeeUsiStU8T53Bnht3aQUN71SmeJPafle6t955expUx5y0LQ";
      
      // Create new comment element
      const newComment = document.createElement("div");
      newComment.className = "comment";
      newComment.innerHTML = `
        <div class="profile-avatar-small" style="background-image: url('${profilePic}'); background-size: cover; background-position: center;"></div>
        <div class="comment-content">
          <span class="comment-username">${username}</span>
          <span class="comment-text">${commentText}</span>
        </div>
      `;
      
      // Add to comments
      commentsContainer.appendChild(newComment);
      
      // Clear input
      addCommentInput.value = "";
      postCommentBtn.style.opacity = "0.3";
      
      // Scroll to bottom
      commentsContainer.scrollTop = commentsContainer.scrollHeight;
    }
  });

  // Allow posting with Enter key
  addCommentInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter" && addCommentInput.value.trim()) {
      postCommentBtn.click();
    }
  });
}

// ============================================
// SMOOTH SCROLLING
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

// ============================================
// DOUBLE TAP TO LIKE (MOBILE)
// ============================================
let lastTap = 0;
let heartAnimationActive = false;

document.querySelectorAll(".post").forEach(post => {
  post.addEventListener("click", function(e) {
    const currentTime = new Date().getTime();
    const tapLength = currentTime - lastTap;
    
    if (tapLength < 300 && tapLength > 0 && !heartAnimationActive) {
      // Double tap detected
      e.stopPropagation();
      heartAnimationActive = true;
      
      // Create heart animation
      const heart = document.createElement("i");
      heart.className = "fas fa-heart";
      heart.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0);
        color: white;
        text-shadow: 0 0 20px rgba(255, 255, 255, 0.5);
        font-size: 100px;
        pointer-events: none;
        z-index: 10;
        opacity: 0;
        animation: heartPop 0.8s cubic-bezier(0.4, 0, 0.2, 1);
      `;
      
      this.style.position = "relative";
      this.appendChild(heart);
      
      // Add shake animation to the post
      this.style.animation = 'shake 0.5s ease-in-out';
      
      setTimeout(() => {
        heart.remove();
        this.style.animation = '';
        heartAnimationActive = false;
      }, 800);
    }
    
    lastTap = currentTime;
  });
});

// ============================================
// SCROLL ANIMATIONS
// ============================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeInScale 0.6s ease-out forwards';
    }
  });
}, observerOptions);

// Observe posts for lazy animation
setTimeout(() => {
  document.querySelectorAll('.post').forEach((post, index) => {
    if (index > 9) { // Only animate posts after the initial load
      post.style.opacity = '0';
      observer.observe(post);
    }
  });
}, 1000);

// ============================================
// LOADING ANIMATION
// ============================================
function showLoadingSpinner(element) {
  element.style.position = 'relative';
  const spinner = document.createElement('div');
  spinner.className = 'loading-spinner';
  spinner.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i>';
  element.appendChild(spinner);
  return spinner;
}

// ============================================
// SMOOTH PROFILE PIC ANIMATION
// ============================================
const profilePic = document.querySelector('.profile-pic');
if (profilePic) {
  profilePic.addEventListener('click', function() {
    this.style.animation = 'profilePicPulse 0.6s ease-out';
    setTimeout(() => {
      this.style.animation = '';
    }, 600);
  });
}

// ============================================
// STATS COUNTER ANIMATION
// ============================================
function animateValue(element, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    element.textContent = Math.floor(progress * (end - start) + start);
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

// Animate stats on page load
window.addEventListener('load', () => {
  const statValues = document.querySelectorAll('.stat-value, .mobile-stat-value');
  statValues.forEach(stat => {
    const originalValue = stat.textContent;
    const numericValue = parseInt(originalValue.replace(/[^0-9]/g, ''));
    if (!isNaN(numericValue) && numericValue > 0) {
      stat.textContent = '0';
      setTimeout(() => {
        animateValue(stat, 0, numericValue, 1000);
      }, 300);
    }
  });
});

// Add all animations styles
const style = document.createElement("style");
style.textContent = `
  @keyframes heartPop {
    0% {
      transform: translate(-50%, -50%) scale(0) rotate(0deg);
      opacity: 0;
    }
    50% {
      transform: translate(-50%, -50%) scale(1.3) rotate(15deg);
      opacity: 1;
    }
    100% {
      transform: translate(-50%, -50%) scale(0) rotate(-15deg);
      opacity: 0;
    }
  }
  
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    10%, 30%, 50%, 70%, 90% { transform: translateX(-2px); }
    20%, 40%, 60%, 80% { transform: translateX(2px); }
  }
  
  @keyframes modalSlideDown {
    from {
      transform: translateY(0) scale(1);
      opacity: 1;
    }
    to {
      transform: translateY(100px) scale(0.95);
      opacity: 0;
    }
  }
  
  @keyframes profilePicPulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.1); box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2); }
    100% { transform: scale(1); }
  }
  
  .ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.1);
    transform: scale(0);
    animation: rippleEffect 0.6s ease-out;
    pointer-events: none;
  }
  
  @keyframes rippleEffect {
    to {
      transform: scale(2);
      opacity: 0;
    }
  }
  
  .loading-spinner {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 32px;
    color: #8e8e8e;
    animation: fadeIn 0.3s ease;
  }
  
  .loading-spinner i {
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  
  /* Smooth transitions for all interactive elements */
  button, a, .nav-item, .tab, .post, .highlight {
    -webkit-tap-highlight-color: transparent;
  }
`;
document.head.appendChild(style);

// ============================================
// INITIALIZATION
// ============================================
console.log("🎨 Instagram Clone initialized successfully!");
console.log("✨ All animations loaded!");

// Add smooth entrance for main elements
setTimeout(() => {
  document.querySelectorAll('.profile-header, .highlights, .profile-tabs').forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    setTimeout(() => {
      el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, index * 100);
  });
}, 100);
