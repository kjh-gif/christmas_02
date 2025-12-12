// Christmas page JavaScript
console.log('Merry Christmas!');

// 눈 내리는 효과
function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    snowflake.innerHTML = '❄';

    // 랜덤한 위치
    snowflake.style.left = Math.random() * window.innerWidth + 'px';

    // 랜덤한 크기
    const size = Math.random() * 1.5 + 0.5;
    snowflake.style.fontSize = size + 'em';

    // 랜덤한 애니메이션 속도
    const duration = Math.random() * 5 + 5;
    snowflake.style.animationDuration = duration + 's';

    // 랜덤한 투명도
    snowflake.style.opacity = Math.random() * 0.6 + 0.4;

    document.body.appendChild(snowflake);

    // 애니메이션이 끝나면 제거
    setTimeout(() => {
        snowflake.remove();
    }, duration * 1000);
}

// 눈송이 생성 간격
setInterval(createSnowflake, 200);

// 페이지 로드 시 초기 눈송이 생성
for (let i = 0; i < 50; i++) {
    setTimeout(createSnowflake, i * 100);
}

// 스크롤 애니메이션
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// 모든 애니메이션 요소 관찰
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.scroll-animation');

    animatedElements.forEach((element, index) => {
        // 갤러리 아이템에 인덱스 설정 (순차적 애니메이션용)
        if (element.classList.contains('gallery-item')) {
            element.style.setProperty('--item-index', index);
        }
        observer.observe(element);
    });

    // 부드러운 스크롤
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
