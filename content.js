const TARGET_URL = 'http://localhost:8080/api/update-price';

function extractGameInfo() {
    const h1 = document.querySelector('h1.game-title');
    if (!h1) return null;

    const fullTitle = h1.textContent.trim();
    const name = fullTitle.split(' - ')[0].trim();

    const priceEl = document.querySelector('div.total');
    if (!priceEl) return null;

    const rawPrice = priceEl.textContent.replace(/\s+/g, ' ').trim();

    return { name, price: rawPrice };
}

async function sendGameInfo() {
    const game = extractGameInfo();
    if (!game) return;

    try {
        console.log('Sending game info:', game);
        await fetch(TARGET_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(game),
        });
    } catch (e) {
        console.error(e);
    }
}

if (location.hostname.endsWith('instant-gaming.com')) {
    if (
        document.readyState === 'complete' ||
        document.readyState === 'interactive'
    ) {
        sendGameInfo();
    } else {
        window.addEventListener('DOMContentLoaded', sendGameInfo);
    }
}
