const tabsEl = document.getElementById('tabs')
const nuevaTabEl = document.getElementById('nuevaTab')
const contenido = document.getElementById('contenido')
const urlInput = document.getElementById('url')

let pestanas = []
let activa = null

function nuevaPestana (direccion = 'https://www.google.com') {
  const vista = document.createElement('webview')
  vista.src = direccion
  contenido.appendChild(vista)

  const tab = document.createElement('div')
  tab.className = 'tab'
  const titulo = document.createElement('span')
  titulo.className = 'titulo'
  titulo.textContent = 'Nueva pestaña'
  const cerrar = document.createElement('span')
  cerrar.className = 'cerrar'
  cerrar.textContent = '✕'
  tab.append(titulo, cerrar)
  tabsEl.insertBefore(tab, nuevaTabEl)

  const p = { vista, tab, url: direccion, listo: false }
  pestanas.push(p)

  tab.onclick = () => activar(p)
  cerrar.onclick = (e) => {
    e.stopPropagation()
    cerrarPestana(p)
  }

  vista.addEventListener('dom-ready', () => { p.listo = true })
  vista.addEventListener('page-title-updated', e => { titulo.textContent = e.title })

  const actualizarUrl = e => {
    p.url = e.url
    if (activa === p) urlInput.value = e.url
  }
  vista.addEventListener('did-navigate', actualizarUrl)
  vista.addEventListener('did-navigate-in-page', actualizarUrl)

  activar(p)
}

function activar (p) {
  activa = p
  pestanas.forEach(x => {
    x.vista.classList.toggle('oculta', x !== p)
    x.tab.classList.toggle('activa', x === p)
  })
  urlInput.value = p.url
}

function cerrarPestana (p) {
  p.vista.remove()
  p.tab.remove()
  pestanas = pestanas.filter(x => x !== p)

  if (pestanas.length === 0) {
    nuevaPestana()
  } else if (activa === p) {
    activar(pestanas[pestanas.length - 1])
  }
}

function irA (texto) {
  let v = texto.trim()
  if (!v) return

  if (/^https?:\/\//.test(v)) {
    // ya es una dirección completa
  } else if (v.includes('.') && !v.includes(' ')) {
    v = 'https://' + v
  } else {
    v = 'https://www.google.com/search?q=' + encodeURIComponent(v)
  }
  activa.vista.src = v
}

urlInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') irA(urlInput.value)
})

document.getElementById('atras').onclick = () => {
  if (activa.listo && activa.vista.canGoBack()) activa.vista.goBack()
}
document.getElementById('adelante').onclick = () => {
  if (activa.listo && activa.vista.canGoForward()) activa.vista.goForward()
}
document.getElementById('recargar').onclick = () => {
  if (activa.listo) activa.vista.reload()
}
document.getElementById('nuevaTab').onclick = () => nuevaPestana()

nuevaPestana()
