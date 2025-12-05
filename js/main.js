let coins = 50;
let videoHandlers = {};

window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('main').classList.add('blurred');
        updateBalance();
        goToScreen('popup');
    }, 3500);
});

function goToScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const targetScreen = document.getElementById(id);
    targetScreen.classList.add('active');
    
    if (id === 'popup') {
        document.getElementById('main').classList.add('blurred');
    } else {
        document.getElementById('main').classList.remove('blurred');
    }
    
    updateNavActive(id);
    
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

function updateNavActive(screenId) {
    const navMap = {
        'main': 'main',
        'trends': 'trends',
        'inbox': 'inbox',
        'profile': 'profile',
        'video': 'main',
        'end': 'main',
        'loading': null,
        'popup': null
    };
    
    const activeNav = navMap[screenId];
    
    if (activeNav === null || activeNav === undefined) {
        return;
    }
    
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.nav === activeNav) {
            item.classList.add('active');
        }
    });
}

function updateBalance() {
    const balanceElement = document.getElementById('balanceCoins');
    if (balanceElement) {
        balanceElement.textContent = coins;
    }
    
    const popupCoinsElement = document.getElementById('popupCoins');
    if (popupCoinsElement) {
        popupCoinsElement.textContent = `${coins} COINS`;
    }
}

function loadVideo(videoNumber) {
    const video = document.getElementById('videoPlayer');
    const progressFill = document.getElementById('progressFill');
    const skipBtn = document.getElementById('skipBtn');
    
    Object.values(videoHandlers).forEach(handler => {
        if (handler.element && handler.event && handler.fn) {
            handler.element.removeEventListener(handler.event, handler.fn);
        }
    });
    videoHandlers = {};
    
    video.src = `video/video${videoNumber}.mp4`;
    video.load();
    progressFill.style.width = '0%';
    skipBtn.style.display = 'none';
    
    const onLoadedMetadata = () => {
        video.play();
    };
    video.addEventListener('loadedmetadata', onLoadedMetadata);
    videoHandlers.loadedmetadata = { element: video, event: 'loadedmetadata', fn: onLoadedMetadata };
    
    const onTimeUpdate = () => {
        if (video.duration) {
            const percent = (video.currentTime / video.duration) * 100;
            progressFill.style.width = percent + '%';
        }
    };
    video.addEventListener('timeupdate', onTimeUpdate);
    videoHandlers.timeupdate = { element: video, event: 'timeupdate', fn: onTimeUpdate };
    
    const onPlay = () => {
        skipBtn.style.display = 'none';
        setTimeout(() => {
            skipBtn.style.display = 'block';
        }, 3000);
    };
    video.addEventListener('play', onPlay);
    videoHandlers.play = { element: video, event: 'play', fn: onPlay };
    
    const onEnded = () => {
        goToScreen('end');
    };
    video.addEventListener('ended', onEnded);
    videoHandlers.ended = { element: video, event: 'ended', fn: onEnded };
}

document.getElementById('letsGoBtn').addEventListener('click', () => {
    goToScreen('main');
    updateBalance();
});

document.querySelectorAll('.video-card').forEach(card => {
    card.addEventListener('click', () => {
        if (coins >= 50) {
            coins -= 50;
            updateBalance();
            loadVideo(card.dataset.video);
            goToScreen('video');
        } else {
            showLowBalanceModal();
        }
    });
});

function showLowBalanceModal() {
    const modal = document.getElementById('lowBalanceModal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

function hideLowBalanceModal() {
    const modal = document.getElementById('lowBalanceModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

document.getElementById('closeModalBtn').addEventListener('click', () => {
    hideLowBalanceModal();
});


document.getElementById('lowBalanceModal').addEventListener('click', (e) => {
    if (e.target.id === 'lowBalanceModal') {
        hideLowBalanceModal();
    }
});

document.getElementById('skipBtn').addEventListener('click', () => {
    const video = document.getElementById('videoPlayer');
    video.pause();
    goToScreen('end');
});

function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item[data-nav]');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const navTarget = item.dataset.nav;
            if (navTarget === 'newpost') return;
            
            const screenMap = {
                'main': 'main',
                'trends': 'trends',
                'inbox': 'inbox',
                'profile': 'profile'
            };
            
            if (screenMap[navTarget]) {
                goToScreen(screenMap[navTarget]);
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    initNavigation();
    updateNavActive('main');
});

