async function onload() {
    const bms = await load_bms()
    const cont = document.getElementById('bms')
    const tmpl = document.getElementById('bm-tmpl')
    cont.innerHTML = ''
    const frag = document.createDocumentFragment()
    bms.forEach(bm => {
        const clone = tmpl.content.cloneNode(true)
        const a = clone.querySelector('.bm > a')
        a.setAttribute('href', bm.link)
        a.textContent = bm.link
        frag.appendChild(clone)
    })
    cont.appendChild(frag)
}

async function load_bms() {
    const response = await fetch('api/bookmarks')
    return await response.json()
}

document.addEventListener('DOMContentLoaded', onload);
