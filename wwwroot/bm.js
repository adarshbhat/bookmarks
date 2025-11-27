async function onload() {
    const bms = await load_bms()
    const tmpl = document.getElementById('bm-tmpl')
    const frag = document.createDocumentFragment()
    bms.forEach(bm => frag.appendChild(build_bm_row(bm, tmpl)))
    document.getElementById('bms').replaceChildren(frag)
}

async function load_bms() {
    const response = await fetch('api/bookmarks')
    return await response.json()
}

function build_bm_row(rowdata, tmpl) {
    const rowFrag = tmpl.content.cloneNode(true);
    const anchor = rowFrag.querySelector('.bm');
    if (anchor) {
        anchor.href = rowdata.link;
        anchor.title = rowdata.link;
        const textSpan = rowFrag.querySelector('.bm-text');
        if (textSpan) {
            textSpan.textContent = rowdata.link;
        }
        // Set dot color based on isRead
        const dot = rowFrag.querySelector('.bm-dot');
        if (dot) {
            dot.style.color = rowdata.isRead ? '#888' : '#1db954'; // gray for read, green for unread
            dot.title = rowdata.isRead ? 'Read' : 'Unread';
        }
    }
    return rowFrag;
}

document.addEventListener('DOMContentLoaded', () => {
        // X button closes modal
        const closeBtn = document.getElementById('close-modal-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', closeModal);
        }
    onload();

    // Modal logic
    const fab = document.getElementById('fab');
    const modal = document.getElementById('add-modal');
    const backdrop = document.getElementById('modal-backdrop');
    const linkInput = document.getElementById('link-input');
    const addForm = document.getElementById('add-form');

    function openModal() {
        backdrop.hidden = false;
        modal.showModal();
        linkInput.value = '';
        linkInput.focus();
    }
    function closeModal() {
        backdrop.hidden = true;
        modal.close();
    }

    fab.addEventListener('click', openModal);
    backdrop.addEventListener('click', closeModal);
    modal.addEventListener('close', closeModal);

    addForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const link = linkInput.value.trim();
        if (!link) return;
        try {
            await fetch('api/bookmarks', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ link, isRead: false })
            });
            await onload();
            closeModal();
        } catch (err) {
            alert('Failed to add bookmark.');
        }
    });
});
