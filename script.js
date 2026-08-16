const menuButton = document.querySelector('.menu-toggle')
const menu = document.querySelector('#site-menu')

menuButton?.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open')
  menuButton.setAttribute('aria-expanded', String(isOpen))
})

document.querySelectorAll('#site-menu a').forEach((link) => {
  link.addEventListener('click', () => {
    menu.classList.remove('open')
    menuButton.setAttribute('aria-expanded', 'false')
  })
})

document.querySelector('#year').textContent = new Date().getFullYear()

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible')
      revealObserver.unobserve(entry.target)
    }
  })
}, { threshold: 0.12 })

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element))
