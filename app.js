const hamburgericon = document.querySelector(".hamburger-container")
const headercontainer = document.querySelector('.headercontainer')
const body = document.querySelector('body')
const closeIcon = document.querySelector('.close-icon')





hamburgericon.addEventListener('click', (e) => {
  e.stopPropagation()
  headercontainer.classList.add('menu-open')
})

closeIcon.addEventListener('click', (e) => {
  e.stopPropagation()
  headercontainer.classList.remove('menu-open')
})

headercontainer.addEventListener('click', (e) => {
  e.stopPropagation()
})

body.addEventListener('click', () => {
  headercontainer.classList.remove('menu-open')
})


const top1 = document.querySelector(".Go-To-Top")

top1.addEventListener('click', (e) => {
  e.preventDefault() // agar <a> use ho raha ho
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
  top1.scrollTop
})