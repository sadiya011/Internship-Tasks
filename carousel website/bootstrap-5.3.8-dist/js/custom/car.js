document.addEventListener("DOMContentLoaded", () => {

let progress = 0
let active = 0

const speedWheel = 0.05

const $items = document.querySelectorAll('.carousel-item')
const contentSection = document.querySelector('.content-section')

let isUnlocked = false // track scroll state

const getZindex = (array, index) =>
  array.map((_, i) =>
    (index === i) ? array.length : array.length - Math.abs(index - i)
  )

const displayItems = (item, index, active) => {
  const zIndex = getZindex([...$items], active)[index]
  item.style.setProperty('--zIndex', zIndex)
  item.style.setProperty('--active', (index - active) / $items.length)
}

const animate = () => {
  progress = Math.max(0, Math.min(progress, 100))
  active = Math.floor(progress / 100 * ($items.length - 1))

  $items.forEach((item, index) => displayItems(item, index, active))

  // unlock at end
  if (active === $items.length - 1 && !isUnlocked) {
    isUnlocked = true
    document.body.style.overflowY = "auto"

    contentSection.scrollIntoView({ behavior: "smooth" })
  }
}

animate()

const handleWheel = (e) => {

  // 🔁 IF NOT AT END → CONTROL CAROUSEL
  if (!isUnlocked) {
    e.preventDefault()
    progress += e.deltaY * speedWheel
    animate()
  }

  // 🔁 IF SCROLLING BACK UP FROM CONTENT
  if (isUnlocked && window.scrollY === 0 && e.deltaY < 0) {
    isUnlocked = false
    document.body.style.overflowY = "hidden"

    e.preventDefault()
    progress += e.deltaY * speedWheel
    animate()
  }
}

document.addEventListener('wheel', handleWheel, { passive: false })

})