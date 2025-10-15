document.addEventListener('DOMContentLoaded', () => {
    const code1TextArea = document.getElementById('code1');
    const code2TextArea = document.getElementById('code2');
    const compareBtn = document.getElementById('compareBtn');
    const diffPanel1 = document.getElementById('diff-panel1');
    const diffPanel2 = document.getElementById('diff-panel2');
    const prevDiffBtn = document.getElementById('prevDiffBtn');
    const nextDiffBtn = document.getElementById('nextDiffBtn');

    let totalDiffs = 0;
    let currentDiffIndex = -1;

    compareBtn.addEventListener('click', compareCodes);
    prevDiffBtn.addEventListener('click', () => navigateDiff(-1));
    nextDiffBtn.addEventListener('click', () => navigateDiff(1));

    function compareCodes() {
        const code1 = code1TextArea.value;
        const code2 = code2TextArea.value;

        // Clear previous results
        diffPanel1.innerHTML = '';
        diffPanel2.innerHTML = '';
        totalDiffs = 0;
        currentDiffIndex = -1;

        const diff = Diff.diffLines(code1, code2);

        let panel1Html = '';
        let panel2Html = '';
        let lineNum1 = 1;
        let lineNum2 = 1;

        diff.forEach(part => {
            const lines = part.value.split(/\r?\n/);
            if (lines[lines.length - 1] === '') {
                lines.pop();
            }

            const isDiff = part.added || part.removed;
            const dataAttribute = isDiff ? `data-diff-index="${totalDiffs}"` : '';

            lines.forEach(line => {
                if (part.added) {
                    panel2Html += `<div class="line added" ${dataAttribute}><span class="line-num">${lineNum2++}</span>${escapeHtml(line)}</div>`;
                    panel1Html += `<div class="line empty" ${dataAttribute}></div>`;
                } else if (part.removed) {
                    panel1Html += `<div class="line removed" ${dataAttribute}><span class="line-num">${lineNum1++}</span>${escapeHtml(line)}</div>`;
                    panel2Html += `<div class="line empty" ${dataAttribute}></div>`;
                } else {
                    panel1Html += `<div class="line common"><span class="line-num">${lineNum1++}</span>${escapeHtml(line)}</div>`;
                    panel2Html += `<div class="line common"><span class="line-num">${lineNum2++}</span>${escapeHtml(line)}</div>`;
                }
            });

            if (isDiff) {
                totalDiffs++;
            }
        });

        diffPanel1.innerHTML = panel1Html;
        diffPanel2.innerHTML = panel2Html;

        if (totalDiffs === 0 && (panel1Html || panel2Html)) {
             diffPanel1.innerHTML = '<div class="no-diffs">Kodlar arasında fark bulunamadı.</div>';
             diffPanel2.innerHTML = '';
        }

        updateNavigationButtons();
    }

    function navigateDiff(direction) {
        if (totalDiffs === 0) return;

        // Remove highlight from the current diff
        if (currentDiffIndex !== -1) {
            const oldDiffElements = document.querySelectorAll(`[data-diff-index='${currentDiffIndex}']`);
            oldDiffElements.forEach(el => el.classList.remove('current-diff'));
        }

        const newIndex = currentDiffIndex + direction;

        if (newIndex >= 0 && newIndex < totalDiffs) {
            currentDiffIndex = newIndex;
        }

        // Highlight the new current diff
        if (currentDiffIndex !== -1) {
            const newDiffElements = document.querySelectorAll(`[data-diff-index='${currentDiffIndex}']`);
            newDiffElements.forEach(el => el.classList.add('current-diff'));

            // Scroll the element into view
            if (newDiffElements.length > 0) {
                newDiffElements[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }

        updateNavigationButtons();
    }

    function updateNavigationButtons() {
        if (totalDiffs === 0) {
            prevDiffBtn.disabled = true;
            nextDiffBtn.disabled = true;
            return;
        }
        prevDiffBtn.disabled = currentDiffIndex <= 0;
        nextDiffBtn.disabled = currentDiffIndex >= totalDiffs - 1;
    }

    function escapeHtml(str) {
        return str.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
    }
});