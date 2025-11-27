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
        // Store data for action sheet
        anchor.dataset.id = rowdata.id;
        anchor.dataset.link = rowdata.link;
        anchor.dataset.isRead = String(rowdata.isRead);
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
    const bmSheet = document.getElementById('bm-sheet');
    const bmCancelBtn = document.getElementById('bm-cancel-btn');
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
    // Backdrop click: close whichever is open
    backdrop.addEventListener('click', () => {
        if (modal.open) {
            closeModal();
        }
        if (bmSheet && bmSheet.classList.contains('open')) {
            closeBmSheet();
        }
    });
    modal.addEventListener('close', closeModal);

    // Bottom-sheet open/close (for now only dismiss is wired)
    let currentBm = null;
    function openBmSheet(anchor) {
        if (!bmSheet) return;
        const openBtn = document.getElementById('bm-open-btn');
        const markReadBtn = document.getElementById('bm-mark-read-btn');
        const markUnreadBtn = document.getElementById('bm-mark-unread-btn');

        // Capture current bookmark context
        currentBm = {
            id: anchor?.dataset.id,
            link: anchor?.dataset.link,
            isRead: anchor?.dataset.isRead === 'true'
        };

        // Toggle read/unread buttons visibility
        if (currentBm?.isRead) {
            if (markReadBtn) markReadBtn.style.display = 'none';
            if (markUnreadBtn) markUnreadBtn.style.display = '';
        } else {
            if (markReadBtn) markReadBtn.style.display = '';
            if (markUnreadBtn) markUnreadBtn.style.display = 'none';
        }

        backdrop.hidden = false;
        bmSheet.hidden = false;
        requestAnimationFrame(() => bmSheet.classList.add('open'));
    }
    function closeBmSheet() {
        if (!bmSheet) return;
        bmSheet.classList.remove('open');
        // After transition, hide backdrop/sheet
        const onTransitionEnd = () => {
            bmSheet.hidden = true;
            // if no other modal is open, hide backdrop
            if (!modal.open) backdrop.hidden = true;
            bmSheet.removeEventListener('transitionend', onTransitionEnd);
        };
        bmSheet.addEventListener('transitionend', onTransitionEnd);
        // Fallback in case transitionend doesn't fire
        setTimeout(() => {
            bmSheet.hidden = true;
            if (!modal.open) backdrop.hidden = true;
        }, 300);
    }

    if (bmCancelBtn) {
        bmCancelBtn.addEventListener('click', closeBmSheet);
    }

    // Intercept clicks on bookmark rows to open the sheet instead of navigating
    const bmsContainer = document.getElementById('bms');
    if (bmsContainer) {
        bmsContainer.addEventListener('click', (e) => {
            const anchor = e.target.closest('.bm');
            if (anchor) {
                e.preventDefault();
                openBmSheet(anchor);
            }
        });
    }

    // Action buttons
    const openBtn = document.getElementById('bm-open-btn');
    const markReadBtn = document.getElementById('bm-mark-read-btn');
    const markUnreadBtn = document.getElementById('bm-mark-unread-btn');
    const deleteBtn = document.getElementById('bm-delete-btn');

    if (openBtn) {
        openBtn.addEventListener('click', async () => {
            if (currentBm?.link) {
                window.open(currentBm.link, '_blank');
                // If unread, mark as read
                if (!currentBm.isRead) {
                    try {
                        await fetch(`api/bookmarks/${currentBm.id}/read?isRead=true`, { method: 'PATCH' });
                        await onload();
                    } catch (err) {
                        // Optionally handle error, but don't block user
                    }
                }
                closeBmSheet();
            }
        });
    }

    async function toggleRead(isRead) {
        if (!currentBm?.id) return;
        try {
            await fetch(`api/bookmarks/${currentBm.id}/read?isRead=${isRead}`, { method: 'PATCH' });
            await onload();
            closeBmSheet();
        } catch (err) {
            alert('Failed to update bookmark.');
        }
    }
    if (markReadBtn) {
        markReadBtn.addEventListener('click', () => toggleRead(true));
    }
    if (markUnreadBtn) {
        markUnreadBtn.addEventListener('click', () => toggleRead(false));
    }

    if (deleteBtn) {
        deleteBtn.addEventListener('click', async () => {
            if (!currentBm?.id) return;
            try {
                await fetch(`api/bookmarks/${currentBm.id}`, { method: 'DELETE' });
                await onload();
                closeBmSheet();
            } catch (err) {
                alert('Failed to delete bookmark.');
            }
        });
    }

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
