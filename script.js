(function () {
    const form = document.getElementById('thanksForm');
    const nameInput = document.getElementById('nameInput');
    const noteInput = document.getElementById('noteInput');
    const result = document.getElementById('result');
    const clearBtn = document.getElementById('clearBtn');

    function escapeHtml(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": "&#39;" }[c];
        });
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = nameInput.value.trim();
        const note = noteInput.value.trim();
        if (!name) {
            nameInput.focus();
            result.innerHTML = '<em>Please enter your name.</em>';
            return;
        }

        const safeName = escapeHtml(name);
        const safeNote = escapeHtml(note);

        // Personalized thank-you message with optional note
        let html = `<div style="display:flex;gap:12px;align-items:center;">
      <div aria-hidden="true" style="width:56px;height:56px;border-radius:10px;background:linear-gradient(90deg,#ff8a00,#e52e71);display:flex;align-items:center;justify-content:center;color:white;font-weight:700;">${safeName.charAt(0).toUpperCase()}</div>
      <div>
        <strong>Thank you, ${safeName}!</strong>
        <div style="color:#374151;margin-top:6px;">${safeNote ? safeNote : 'We appreciate your input.'}</div>
      </div>
    </div>`;

        result.innerHTML = html;
    });

    clearBtn.addEventListener('click', function () {
        nameInput.value = '';
        noteInput.value = '';
        result.innerHTML = '';
        nameInput.focus();
    });
})();