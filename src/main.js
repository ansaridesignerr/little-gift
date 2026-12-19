import './style.css'
const $ = id => document.getElementById(id)
const [btn, back, front, lid, bear, card, fx] = ['openBtn','boxBack','boxFront','lid','bear','card','fx'].map($)
const boxes = [back, front]
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
const colors = ['#ff9fbf','#ffffff','#5cc8f5','#ffe08a','#c9b8ff']
const ease = 'cubic-bezier(.34,1.4,.5,1)'
const wait = ms => new Promise(r => setTimeout(r, ms))
const play = (el, kf, o) => el.animate(kf, { fill: 'forwards', ...o }).finished
const both = (kf, o) => Promise.all(boxes.map(b => play(b, kf, o)))

function burst(x, y, n = 44) {
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span'), heart = Math.random() < .4
    s.textContent = heart ? '❤' : ''
    Object.assign(s.style, { left: x + 'px', top: y + 'px', color: colors[i % 5], fontSize: 10 + Math.random() * 12 + 'px' })
    if (!heart) Object.assign(s.style, { width: '9px', height: '14px', background: colors[i % 5], borderRadius: '2px' })
    fx.appendChild(s)
    const a = -Math.PI / 2 + (Math.random() - .5) * 2.4, d = 120 + Math.random() * 220
    s.animate([
      { transform: 'translate(0,0) rotate(0)', opacity: 1 },
      { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) rotate(${Math.random() * 540}deg)`, opacity: 1, offset: .55 },
      { transform: `translate(${Math.cos(a) * d * 1.15}px,${Math.sin(a) * d + 260}px) rotate(720deg)`, opacity: 0 }
    ], { duration: 1600 + Math.random() * 900, easing: 'ease-out' }).onfinish = () => s.remove()
  }
}

function drift() {
  if (reduce) return
  setInterval(() => {
    const s = document.createElement('span')
    s.textContent = ['🌷','💙','✨','🌸'][Math.floor(Math.random() * 4)]
    Object.assign(s.style, { left: Math.random() * 100 + 'vw', top: '-30px', fontSize: 14 + Math.random() * 14 + 'px', opacity: .8 })
    fx.appendChild(s)
    s.animate([{ transform: 'translate(0,0) rotate(0)' }, { transform: `translate(${(Math.random() - .5) * 120}px,${innerHeight + 60}px) rotate(300deg)` }],
      { duration: 9000 + Math.random() * 5000, easing: 'linear' }).onfinish = () => s.remove()
  }, 900)
}

// floating bubbles and twinkling stars
const amb = document.createElement('div'); amb.className = 'ambient'; amb.setAttribute('aria-hidden', 'true')
const rnd = (a, b) => a + Math.random() * (b - a)
for (let i = 0; i < 16; i++) { const b = document.createElement('b'); b.style.cssText = `--x:${rnd(0,96)}%;--s:${rnd(14,44)}px;--d:${rnd(12,24)}s;--dl:${-rnd(0,20)}s;--dx:${rnd(-60,60)}px`; amb.appendChild(b) }
for (let i = 0; i < 22; i++) { const s = document.createElement('i'); s.textContent = '✦'; s.style.cssText = `--x:${rnd(2,96)}%;--y:${rnd(2,92)}%;--s:${rnd(8,18)}px;--dl:${-rnd(0,3)}s`; amb.appendChild(s) }
document.body.prepend(amb)

// the gift drops in and settles, like the reference animation
both([
  { transform: 'translateY(-320px) rotate(-6deg)', opacity: 0, offset: 0 },
  { transform: 'translateY(0) scale(1.06,.92)', opacity: 1, offset: .5 },
  { transform: 'translateY(-26px) scale(.98,1.04) rotate(3deg)', opacity: 1, offset: .68 },
  { transform: 'translateY(0) scale(1.02,.97)', opacity: 1, offset: .84 },
  { transform: 'translateY(0) scale(1)', opacity: 1, offset: 1 }
], { duration: 1200, easing: 'ease-in-out' })

let opened = false
// a small wiggle every few seconds invites a tap
const hint = setInterval(() => boxes.forEach(b => b.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-3deg)' }, { transform: 'rotate(3deg)' }, { transform: 'rotate(-2deg)' }, { transform: 'rotate(0)' }], { duration: 700 })), 3800)
btn.addEventListener('click', async () => {
  if (opened) return
  opened = true
  clearInterval(hint)
  document.body.classList.add('opened')
  btn.classList.add('hide')
  await both([{ transform: 'rotate(0)' }, { transform: 'rotate(-4deg)' }, { transform: 'rotate(4deg)' }, { transform: 'rotate(-3deg)' }, { transform: 'rotate(3deg)' }, { transform: 'rotate(0)' }], { duration: 600 })
  const r = lid.getBoundingClientRect()
  play(lid, [{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: 'translate(-60px,-110px) rotate(-32deg)', opacity: 0 }], { duration: 800, easing: 'ease-out' })
  burst(r.left + r.width / 2, r.top + 20)
  await wait(400)
  bear.style.opacity = 1
  await play(bear, [
    { transform: 'translateY(0) scale(.38)' },
    { transform: 'translateY(-110px) scale(.65)', offset: .55 },
    { transform: 'translateY(-150px) scale(1)' }
  ], { duration: 1300, easing: ease })
  burst(innerWidth / 2, bear.getBoundingClientRect().top + 120, 30)
  await wait(250)
  both([{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(50px) scale(.85)' }], { duration: 700 })
  await play(bear, [{ transform: 'translateY(-150px)' }, { transform: 'translateY(0)' }], { duration: 700, easing: ease })
  card.classList.add('show')
  setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'start' }), 500)
  drift()
})
