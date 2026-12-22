function load(src) {
  if (document.querySelector('script[src="' + src + '"]')) return
  const script = document.createElement('script')
  script.async = true
  script.src = src
  document.head.appendChild(script)
}
module.exports = { load }
