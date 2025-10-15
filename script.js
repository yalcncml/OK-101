document.addEventListener('DOMContentLoaded', () => {
    const code1TextArea = document.getElementById('code1');
    const code2TextArea = document.getElementById('code2');
    const compareBtn = document.getElementById('compareBtn');
    const diffOutput = document.getElementById('diffOutput');
    const prevDiffBtn = document.getElementById('prevDiffBtn');
    const nextDiffBtn = document.getElementById('nextDiffBtn');

    let diffLines = []; // Eksik olan satırların listesi (gerçek satır numaraları)
    let currentDiffIndex = -1; // Mevcut farklılığın indeksi

    compareBtn.addEventListener('click', compareCodes);
    prevDiffBtn.addEventListener('click', () => navigateDiff(-1));
    nextDiffBtn.addEventListener('click', () => navigateDiff(1));

    function compareCodes() {
        const code1 = code1TextArea.value;
        const code2 = code2TextArea.value;

        const lines1 = code1.split(/\r?\n/).filter(line => line.trim() !== ''); // Boş satırları dikkate alma
        const lines2 = code2.split(/\r?\n/).filter(line => line.trim() !== '');

        // Set'lere dönüştürerek hızlı arama yap
        const set1 = new Set(lines1);
        const set2 = new Set(lines2);

        diffLines = []; // Her karşılaştırmada sıfırla
        currentDiffIndex = -1;
        diffOutput.innerHTML = ''; // Önceki sonuçları temizle

        let outputHtml = '';
        let missingCount = 0;

        // Code 1'de olup Code 2'de olmayan satırlar (Silinenler)
        lines1.forEach((line, index) => {
            if (!set2.has(line)) {
                missingCount++;
                // HTML'de gerçek satır numarasını gösterelim
                outputHtml += `
                    <div class="diff-row removed" data-line-index="${index}">
                        <div class="diff-col">Satır ${index + 1} (Kod 1'de var, Kod 2'de yok):</div>
                        <div class="diff-col removed">${line}</div>
                    </div>
                `;
                diffLines.push(index); // Gerçek HTML satırının indeksini kaydet
            }
        });

        // Code 2'de olup Code 1'de olmayan satırlar (Eklenenler)
        lines2.forEach((line, index) => {
            if (!set1.has(line)) {
                missingCount++;
                // HTML'de gerçek satır numarasını gösterelim
                outputHtml += `
                    <div class="diff-row added" data-line-index="${index + lines1.length}"> <div class="diff-col">Satır ${index + 1} (Kod 2'de var, Kod 1'de yok):</div>
                        <div class="diff-col added">${line}</div>
                    </div>
                `;
                diffLines.push(index + lines1.length); // Gerçek HTML satırının indeksini kaydet
            }
        });

        if (missingCount === 0) {
            outputHtml = '<div class="no-diffs">Hiç eksik satır bulunamadı.</div>';
            updateNavigationButtons();
        } else {
            currentDiffIndex = 0; // İlk eksik satıra otomatik olarak git
        }

        diffOutput.innerHTML = outputHtml;
        if (diffLines.length > 0) {
            scrollToDiff(currentDiffIndex);
        }
        updateNavigationButtons();
    }

    function navigateDiff(direction) {
        const newIndex = currentDiffIndex + direction;

        if (newIndex >= 0 && newIndex < diffLines.length) {
            currentDiffIndex = newIndex;
            scrollToDiff(currentDiffIndex);
        }
        updateNavigationButtons();
    }

    function scrollToDiff(diffIndexInArray) {
        // Tüm vurguları kaldır
        document.querySelectorAll('.diff-row').forEach(row => {
            row.classList.remove('current-diff');
        });

        // Mevcut eksik satırın gerçek HTML elemanını bul ve vurgula
        const targetLineDataIndex = diffLines[diffIndexInArray];
        const targetRow = document.querySelector(`.diff-row[data-line-index="${targetLineDataIndex}"]`);
        
        if (targetRow) {
            targetRow.classList.add('current-diff');
            targetRow.scrollIntoView({ behavior: 'smooth', block: 'center' }); // Orta kısımda göster
        }
    }

    function updateNavigationButtons() {
        prevDiffBtn.disabled = currentDiffIndex <= 0;
        nextDiffBtn.disabled = currentDiffIndex >= diffLines.length - 1 || diffLines.length === 0;
    }
});