const btn = document.getElementById('menu-btn');
const overlay = document.getElementById('overlay');
const menu = document.getElementById('mobile-menu');
const counters = document.querySelectorAll('.counter');
let scrollStarted = false;
let counterTimers = [];

// Event Listeners
if (btn) {
  btn.addEventListener('click', navToggle);
}
document.addEventListener('scroll', scrollPage);

function navToggle() {
  btn.classList.toggle('open');
  overlay.classList.toggle('overlay-show');
  document.body.classList.toggle('stop-scrolling');
  menu.classList.toggle('show-menu');
}

function scrollPage() {
  const scrollPos = window.scrollY;

  if (scrollPos > 100 && !scrollStarted) {
    countUp();
    scrollStarted = true;
  } else if (scrollPos < 100 && scrollStarted) {
    reset();
    scrollStarted = false;
  }
}

function countUp() {
  reset();
  counters.forEach((counter) => {
    counter.textContent = '0';

    const updateCounter = () => {
      const target = Number(counter.getAttribute('data-target')) || 0;
      const c = Number(counter.textContent) || 0;
      const increment = Math.max(target / 100, 1);

      if (c < target) {
        counter.textContent = `${Math.min(Math.ceil(c + increment), target)}`;
        const timerId = setTimeout(updateCounter, 30);
        counterTimers.push(timerId);
      } else {
        counter.textContent = `${target}`;
      }
    };

    updateCounter();
  });
}

function reset() {
  counterTimers.forEach((id) => clearTimeout(id));
  counterTimers = [];
  counters.forEach((counter) => {
    counter.textContent = '0';
  });
}

// Custom Cursor (Only for desktop)
const cursor = document.querySelector('.custom-cursor');
const follower = document.querySelector('.cursor-follower');

if (cursor && follower) {
  let isHovering = false;
  let lastX = 0;
  let lastY = 0;

  const updateCursorTransform = () => {
    cursor.style.transform = `translate3d(${lastX - 4}px, ${lastY - 4}px, 0)${isHovering ? ' scale(2)' : ''}`;
    follower.style.transform = `translate3d(${lastX - 18}px, ${lastY - 18}px, 0)${isHovering ? ' scale(1.5)' : ''}`;
  };

  window.addEventListener('mousemove', (e) => {
    lastX = e.clientX;
    lastY = e.clientY;
    updateCursorTransform();
  });

  const interactiveElements = document.querySelectorAll('a, button, input, textarea, .btn');
  interactiveElements.forEach((el) => {
    el.addEventListener('mouseenter', () => {
      isHovering = true;
      follower.style.borderColor = 'rgba(255, 255, 255, 0.8)';
      updateCursorTransform();
    });
    el.addEventListener('mouseleave', () => {
      isHovering = false;
      follower.style.borderColor = 'rgba(255, 255, 255, 0.3)';
      updateCursorTransform();
    });
  });
}

// Secure Contact/Ideas Form Submission Handler (Audit Section 4)
const ideasForm = document.getElementById('ideas-form');
if (ideasForm) {
  ideasForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const nameInput = document.getElementById('user-name');
    const emailInput = document.getElementById('user-email');
    const ideaInput = document.getElementById('user-idea');
    const feedbackSuccess = document.getElementById('feedback-success');
    const feedbackError = document.getElementById('feedback-error');

    // Hide any previous feedback
    feedbackSuccess.style.display = 'none';
    feedbackError.style.display = 'none';

    // 1. Client-side validation (Audit Rule 4.1)
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const idea = ideaInput.value.trim();

    if (!name || !email || !idea) {
      feedbackError.innerText = 'Error: All fields are required.';
      feedbackError.style.display = 'block';
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      feedbackError.innerText = 'Error: Please enter a valid email address.';
      feedbackError.style.display = 'block';
      return;
    }

    // 2. Simulating secure submission (e.g. secure local mock since there is no backend)
    // Avoid console logs of user email or personal info to prevent log leaks (Audit Rule 1.4/4.5)
    try {
      // Mocking database insert or email API call
      // In a real application, this would post to a secure HTTPS endpoint.
      setTimeout(() => {
        feedbackSuccess.textContent = '';
        feedbackSuccess.appendChild(document.createTextNode('Thank you, '));
        const strongName = document.createElement('strong');
        strongName.textContent = name;
        feedbackSuccess.appendChild(strongName);
        feedbackSuccess.appendChild(document.createTextNode('! Your idea has been securely recorded.'));
        feedbackSuccess.style.display = 'block';
        ideasForm.reset();
      }, 500);
    } catch {
      feedbackError.textContent = 'System Error: Unable to process request. Please try again later.';
      feedbackError.style.display = 'block';
    }
  });
}
