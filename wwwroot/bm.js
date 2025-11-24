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
    const row = tmpl.content.cloneNode(true)
    const a = row.querySelector('.bm > a')
    a.setAttribute('href', rowdata.link)
    a.textContent = rowdata.link
    return row
}

document.addEventListener('DOMContentLoaded', onload);
