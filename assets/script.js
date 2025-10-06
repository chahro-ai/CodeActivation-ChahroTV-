document.addEventListener('DOMContentLoaded', () => {
    
    // --- DOM ELEMENTS ---
    const codeDisplay = document.getElementById('generated-code-display');
    const generateBtn = document.getElementById('generate-btn');
    const generateBtnText = document.getElementById('generate-btn-text');
    const generateSpinner = generateBtn.querySelector('.spinner');
    const copyBtn = document.getElementById('copy-btn');
    const copyBtnText = document.getElementById('copy-btn-text');
    const winMessage = document.getElementById('win-message');
    const tryAgainMessage = document.getElementById('try-again-message');
    const progressBar = document.getElementById('progress-bar');
    
    // --- STATE & CONFIG ---
    let masterCodes = [];
    let nextCodeIndex = 0;
    const generationDuration = 8000; // 8 seconds
    let typingInterval;

    // --- CODE GENERATION & LUCK SYSTEM ---
    
    const predefinedCodes = [
        // --- 100 CODES - 7 DAYS (Common) ---
        { code: 'Chahro/W8XE4K1Y/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/W1L9S7G5/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/W4R2B0T8/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/W7V5M3P1/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/W0Z8N6C4/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/W3A1F9H7/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/W6D4I2K0/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/W9G7J5L3/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/W2H0K8M6/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/W5K3N1O9/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WABC1234/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WDEF5678/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WGHI9012/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WJKL3456/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WMNO7890/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WPQR1122/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WSTU3344/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WVWX5566/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WYZ7788A/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WBCD9900/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WFGH2211/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WJK4433B/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WNPQ6655/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WTVW8877/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WXYZ1010/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WA1B2C3D/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WE4F5G6H/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WI7J8K9L/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WM0N1O2P/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WQ3R4S5T/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WU6V7W8X/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WY9Z0A1B/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WC2D3E4F/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WG5H6I7J/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WK8L9M0N/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WO1P2Q3R/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WS4T5U6V/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WW7X8Y9Z/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/W0A1B2C3/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WD4E5F6G/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WH7I8J9K/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WL0M1N2O/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WP3Q4R5S/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WT6U7V8W/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WX9Y0Z1A/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WB2C3D4E/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WF5G6H7I/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WJ8K9L0M/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WN1O2P3Q/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WR4S5T6U/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WV7W8X9Y/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WZ0A1B2C/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WD3E4F5G/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WH6I7J8K/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WL9M0N1O/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WP2Q3R4S/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WT5U6V7W/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WX8Y9Z0A/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WB1C2D3E/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WF4G5H6I/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WJ7K8L9M/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WN0O1P2Q/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WR3S4T5U/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WV6W7X8Y/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WZ9A0B1C/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WD2E3F4G/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WH5I6J7K/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WL8M9N0O/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WP1Q2R3S/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WT4U5V6W/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WX7Y8Z9A/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/W0B1C2D3/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WE4F5G6Z/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WI7J8K9X/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WM0N1O2Y/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WQ3R4S5V/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WU6V7W8U/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WY9Z0A1T/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WC2D3E4S/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WG5H6I7R/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WK8L9M0Q/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WO1P2Q3P/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WS4T5U6O/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WW7X8Y9N/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/W0A1B2C2/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WD4E5F61/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WH7I8J93/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WL0M1N24/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WP3Q4R55/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WT6U7V86/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WX9Y0Z17/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WB2C3D48/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WF5G6H79/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WJ8K9L0K/TV', duration: '7 أيام', tier: 'common' },
        { code: 'Chahro/WN1O2P3L/TV', duration: '7 أيام', tier: 'common' },

        // --- 15 CODES - 1 MONTH (Rare) ---
        { code: 'Chahro/M1A2B3C4/TV', duration: 'شهر واحد', tier: 'rare' },
        { code: 'Chahro/M5D6E7F8/TV', duration: 'شهر واحد', tier: 'rare' },
        { code: 'Chahro/M9G0H1I2/TV', duration: 'شهر واحد', tier: 'rare' },
        { code: 'Chahro/M3J4K5L6/TV', duration: 'شهر واحد', tier: 'rare' },
        { code: 'Chahro/M7M8N9O0/TV', duration: 'شهر واحد', tier: 'rare' },
        { code: 'Chahro/M1P2Q3R4/TV', duration: 'شهر واحد', tier: 'rare' },
        { code: 'Chahro/M5S6T7U8/TV', duration: 'شهر واحد', tier: 'rare' },
        { code: 'Chahro/M9V0W1X2/TV', duration: 'شهر واحد', tier: 'rare' },
        { code: 'Chahro/M3Y4Z5A6/TV', duration: 'شهر واحد', tier: 'rare' },
        { code: 'Chahro/M7B8C9D0/TV', duration: 'شهر واحد', tier: 'rare' },
        { code: 'Chahro/M2E3F4G5/TV', duration: 'شهر واحد', tier: 'rare' },
        { code: 'Chahro/M6H7I8J9/TV', duration: 'شهر واحد', tier: 'rare' },
        { code: 'Chahro/M0K1L2M3/TV', duration: 'شهر واحد', tier: 'rare' },
        { code: 'Chahro/M4N5O6P7/TV', duration: 'شهر واحد', tier: 'rare' },
        { code: 'Chahro/M8Q9R0S1/TV', duration: 'شهر واحد', tier: 'rare' },

        // --- 5 CODES - 3 MONTHS (Legendary) ---
        { code: 'Chahro/QPRO1111/TV', duration: '3 أشهر', tier: 'epic' },
        { code: 'Chahro/QGOLD222/TV', duration: '3 أشهر', tier: 'epic' },
        { code: 'Chahro/QULTRA33/TV', duration: '3 أشهر', tier: 'epic' },
        { code: 'Chahro/QMASTER4/TV', duration: '3 أشهر', tier: 'epic' },
        { code: 'Chahro/QVIPCODE/TV', duration: '3 أشهر', tier: 'epic' }
    ];

    const shuffleArray = (array) => {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    };

    const initializeCodes = () => {
        masterCodes = [...predefinedCodes];
        shuffleArray(masterCodes);
    };

    const typeCodeEffect = (code, callback) => {
        let i = 0;
        codeDisplay.textContent = '';
        clearInterval(typingInterval);
        typingInterval = setInterval(() => {
            if (i < code.length) {
                codeDisplay.textContent += code.charAt(i);
                i++;
            } else {
                clearInterval(typingInterval);
                if (callback) callback();
            }
        }, 50);
    };

    generateBtn.addEventListener('click', () => {
        if (generateBtn.disabled) return;

        if (nextCodeIndex >= masterCodes.length) {
            codeDisplay.textContent = "جميع الأكواد نفذت!";
            winMessage.classList.remove('visible');
            tryAgainMessage.textContent = 'تابعنا للحصول على أكواد جديدة قريباً.';
            generateBtn.disabled = true;
            copyBtn.disabled = true;
            generateBtnText.innerHTML = '<i data-feather="slash"></i>لا توجد أكواد';
            feather.replace();
            return;
        }

        generateBtn.disabled = true;
        copyBtn.disabled = true;
        codeDisplay.classList.remove('has-code', 'tier-epic'); // Reset classes
        winMessage.classList.remove('visible', 'tier-common', 'tier-rare', 'tier-epic');
        tryAgainMessage.textContent = '';
        generateBtnText.classList.add('hidden');
        generateSpinner.classList.remove('hidden');
        progressBar.style.transition = 'none';
        progressBar.style.width = '0%';
        
        progressBar.offsetHeight; // Trigger reflow
        progressBar.style.transition = `width ${generationDuration / 1000}s linear`;
        progressBar.style.width = '100%';

        setTimeout(() => {
            const win = masterCodes[nextCodeIndex];
            
            typeCodeEffect(win.code, () => {
                codeDisplay.classList.add('has-code');
                copyBtn.disabled = false;
                generateBtn.disabled = false;
                generateSpinner.classList.add('hidden');
                generateBtnText.classList.remove('hidden');

                // -- New Win Messages --
                let messageText = '';
                if (win.tier === 'epic') {
                    messageText = `حظ أسطوري! لقد فزت بالجائزة الكبرى، كود تفعيل لمدة ${win.duration}! استمتع!`;
                    codeDisplay.classList.add('tier-epic'); // Add epic class for special glow
                } else if (win.tier === 'rare') {
                    messageText = `رائع! حظك جيد اليوم، لقد فزت بكود نادر لمدة ${win.duration}!`;
                } else {
                    messageText = `تهانينا! لقد حصلت على كود تفعيل لمدة ${win.duration}.`;
                }
                
                winMessage.textContent = messageText;
                winMessage.classList.add(`tier-${win.tier}`, 'visible');

                tryAgainMessage.textContent = 'يمكنك المحاولة مجدداً بعد انتهاء صلاحية هذا الكود.';
                nextCodeIndex++;

                if (nextCodeIndex >= masterCodes.length) {
                    generateBtn.disabled = true;
                    generateBtnText.innerHTML = '<i data-feather="slash"></i>لا توجد أكواد';
                    feather.replace();
                }
            });

        }, generationDuration);
    });

    copyBtn.addEventListener('click', () => {
        const codeToCopy = codeDisplay.textContent;
        if (codeToCopy && codeDisplay.classList.contains('has-code')) {
            navigator.clipboard.writeText(codeToCopy).then(() => {
                copyBtnText.textContent = 'تم النسخ!';
                copyBtn.classList.add('copied');
                setTimeout(() => {
                    copyBtnText.textContent = 'نسخ';
                    copyBtn.classList.remove('copied');
                }, 2000);
            });
        }
    });

    initializeCodes();
    feather.replace();
});