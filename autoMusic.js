(function autoMusic() {
    if (!Spicetify?.Platform?.History) {
        setTimeout(autoMusic, 300);
        return;
    }

    function clickMusicTab() {
        const chips = document.querySelectorAll('button[role="checkbox"], [role="button"], button');
        for (const chip of chips) {
            const text = chip.textContent?.trim();
            if (text === "Música" || text === "Music") {
                if (chip.getAttribute("aria-checked") !== "true") {
                    chip.click();
                }
                return true;
            }
        }
        return false;
    }

    let attempts = 0;
    const interval = setInterval(() => {
        attempts++;
        if (clickMusicTab() || attempts > 25) {
            clearInterval(interval);
        }
    }, 300);
})();
