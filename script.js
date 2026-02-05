// 포트폴리오 스크립트

// 햄버거 메뉴 토글
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const bar1 = document.getElementById('bar1');
const bar2 = document.getElementById('bar2');
const bar3 = document.getElementById('bar3');

menuToggle.addEventListener('click', () => {
  const isOpen = !mobileMenu.classList.contains('hidden');

  if (isOpen) {
    // 메뉴 닫기
    mobileMenu.classList.add('hidden');
    mobileMenu.classList.remove('flex');
    bar1.style.transform = '';
    bar2.style.opacity = '';
    bar3.style.transform = '';
  } else {
    // 메뉴 열기
    mobileMenu.classList.remove('hidden');
    mobileMenu.classList.add('flex');
    bar1.style.transform = 'translateY(8px) rotate(45deg)';
    bar2.style.opacity = '0';
    bar3.style.transform = 'translateY(-8px) rotate(-45deg)';
  }
});

// 모바일 메뉴 링크 클릭 시 메뉴 닫기
mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    mobileMenu.classList.remove('flex');
    bar1.style.transform = '';
    bar2.style.opacity = '';
    bar3.style.transform = '';
  });
});

// 스크롤 등장 애니메이션 (Intersection Observer)
const fadeElements = document.querySelectorAll('.fade-up');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // 한번 나타나면 더 이상 감시하지 않음
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

fadeElements.forEach((el) => {
  observer.observe(el);
});

// 다크모드 토글
const darkToggle = document.getElementById('dark-toggle');
const darkToggleMobile = document.getElementById('dark-toggle-mobile');
const htmlEl = document.documentElement;

const toggleDarkMode = () => {
  htmlEl.classList.toggle('dark');
  // 로컬스토리지에 상태 저장
  const isDark = htmlEl.classList.contains('dark');
  localStorage.setItem('darkMode', isDark ? 'dark' : 'light');
};

// 저장된 다크모드 상태 불러오기
if (localStorage.getItem('darkMode') === 'dark') {
  htmlEl.classList.add('dark');
}

darkToggle.addEventListener('click', toggleDarkMode);
darkToggleMobile.addEventListener('click', toggleDarkMode);

// 프로젝트 카드 태그 필터링
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;

    // 활성 버튼 스타일 변경
    filterButtons.forEach((b) => {
      b.classList.remove('active', 'bg-emerald-600', 'text-white');
      b.classList.add('bg-gray-200', 'dark:bg-gray-700', 'dark:text-gray-300');
    });
    btn.classList.add('active', 'bg-emerald-600', 'text-white');
    btn.classList.remove('bg-gray-200', 'dark:bg-gray-700', 'dark:text-gray-300');

    // 카드 필터링
    projectCards.forEach((card) => {
      const tags = card.dataset.tags.split(',');
      if (filter === 'all' || tags.includes(filter)) {
        card.classList.remove('hidden-card');
      } else {
        card.classList.add('hidden-card');
      }
    });
  });
});

// 스크롤 프로그레스 바
const progressBar = document.getElementById('progress-bar');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  progressBar.style.width = scrollPercent + '%';
});

// 타이핑 애니메이션
const typingElement = document.getElementById('typing-text');
const typingTexts = ['React 러버', 'UI/UX 관심', '프론트엔드 개발자'];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

const type = () => {
  const currentText = typingTexts[textIndex];

  if (isDeleting) {
    // 글자 지우기
    typingElement.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
  } else {
    // 글자 쓰기
    typingElement.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === currentText.length) {
    // 다 쓰면 잠시 멈추고 지우기 시작
    delay = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    // 다 지우면 다음 텍스트로
    isDeleting = false;
    textIndex = (textIndex + 1) % typingTexts.length;
    delay = 500;
  }

  setTimeout(type, delay);
};

// 타이핑 시작
type();
