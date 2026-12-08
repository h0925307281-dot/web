document.addEventListener('DOMContentLoaded', () => {

    /* RWD 行動端漢堡選單切換 */
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.querySelector('.navigation');
    const navLinks = document.querySelectorAll('.navigation a');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    /* 平滑滾動 (Smooth Scroll) */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 70;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* 一鍵複製門市地址與電話 */
    const storeDetails = document.querySelector('.store-details');

    if (storeDetails) {
        storeDetails.addEventListener('click', (e) => {
            const target = e.target.closest('li');
            if (!target) return;

            const textContent = target.innerText;
            if (textContent.includes('地址') || textContent.includes('電話')) {
                const copyText = textContent.split('：')[1]?.trim();
                
                if (copyText) {
                    navigator.clipboard.writeText(copyText).then(() => {
                        showToast(`已成功複製門市資訊：${copyText}`);
                    }).catch(err => {
                        console.error('複製失敗：', err);
                    });
                }
            }
        });
    }

    /* 熱門平價商品卡片點擊提醒 */
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            const productName = card.querySelector('h3')?.innerText || '平價服飾';
            showToast(`【${productName}】目前以門市現場供應為準，熱門款式售罄為止！`);
        });
    });

    /* 社群打卡牆互動 */
    const ugcCards = document.querySelectorAll('.ugc-card');

    ugcCards.forEach(card => {
        card.style.cursor = 'pointer';
        let likeCount = Math.floor(Math.random() * 50) + 10;
        
        const originalText = card.innerText;
        card.innerHTML = `<div>${originalText}</div><div class="like-count" style="font-size:0.85rem; margin-top:8px; opacity:0.9;">❤️ ${likeCount} 人覺得太壞了</div>`;

        card.addEventListener('click', () => {
            likeCount++;
            const likeDisplay = card.querySelector('.like-count');
            if (likeDisplay) {
                likeDisplay.innerHTML = `❤️ ${likeCount} 人覺得太壞了！`;
            }
            showToast('感謝你的社群打卡與支持！');
        });
    });

    /* 通用 Toast 提示 */
    function showToast(message) {
        const existingToast = document.querySelector('.custom-toast');
        if (existingToast) existingToast.remove();

        const toast = document.createElement('div');
        toast.className = 'custom-toast';
        toast.innerText = message;

        Object.assign(toast.style, {
            position: 'fixed',
            bottom: '70px',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: '#1a1a1a',
            color: '#ffd000',
            padding: '12px 24px',
            borderRadius: '25px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
            zIndex: '9999',
            fontSize: '0.95rem',
            fontWeight: 'bold',
            border: '2px solid #ff3e3e',
            transition: 'opacity 0.3s, transform 0.3s',
            opacity: '0'
        });

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateX(-50%) translateY(-10px)';
        }, 10);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-50%) translateY(0)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
});
