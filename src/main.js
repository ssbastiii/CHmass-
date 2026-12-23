
import './css/style.css'
import './js/counter.js'

document.querySelector('#app').innerHTML = `
  <main class="christmas-home">

    <!-- HERO SECTION -->
    <section class="hero">
      <div class="snow"></div>

      <p class="welcome-text">A LITTLE CHRISTMAS SURPRISE</p>

      <h1>
        Merry Christmas,
        <span>My Favorite Person ♡</span>
      </h1>

      <p class="subtitle">
        A little website made with love, just for you.
      </p>

      <button id="open-surprise">
        Open Your Christmas Surprise ♡
      </button>
    </section>

    <!-- CHRISTMAS COUNTDOWN -->
    <section class="countdown-section">

      <p class="welcome-text">
        THE MOST WONDERFUL TIME OF THE YEAR
      </p>

      <h2>Counting Down to Christmas</h2>

      <p class="countdown-subtitle">
        Every second brings us closer to a little more magic.
      </p>

      <div class="countdown-container">

        <div class="countdown-box">
          <span id="days">00</span>
          <small>Days</small>
        </div>

        <div class="countdown-box">
          <span id="hours">00</span>
          <small>Hours</small>
        </div>

        <div class="countdown-box">
          <span id="minutes">00</span>
          <small>Minutes</small>
        </div>

        <div class="countdown-box">
          <span id="seconds">00</span>
          <small>Seconds</small>
        </div>

      </div>
    </section>

    <!-- OUR LITTLE MEMORIES -->
    <section class="memories-section">

      <p class="welcome-text">
        A COLLECTION OF LITTLE MOMENTS
      </p>

      <h2>Our Little Memories ♡</h2>

      <p class="countdown-subtitle">
        Every picture holds a story worth remembering.
      </p>

      <div class="gallery-container">

        <div class="polaroid">
          <img
            src="/images/957155927_1856828702220481_6397032365399650871_n.png"
            alt="Our first memory"
          >
          <p>Cute ka dari ♡</p>
        </div>

        <div class="polaroid">
          <img
            src="/images/958083155_1235788485439485_355346527634001895_n.png"
            alt="A special memory"
          >
          <p>Peace sign geng HAHAHA♡</p>
        </div>

        <div class="polaroid">
          <img
            src="/images/a232702b-2ae7-4c02-9f8b-27949df61670.png"
            alt="A happy memory"
          >
          <p>The picture Gab and I took ♡</p>
        </div>

        <div class="polaroid">
          <img
            src="/images/758677471_1587935520012051_6965493748321948171_n.png"
            alt="A beautiful memory"
          >
          <p>The Future Nurse ♡</p>
        </div>

      </div>
    </section>

    <!-- PHOTO LIGHTBOX -->
    <div id="photo-lightbox" class="lightbox">

      <button
        id="close-lightbox"
        class="close-lightbox"
        aria-label="Close photo"
      >
        &times;
      </button>

      <img
        id="lightbox-image"
        src=""
        alt="Our special memory"
      >

      <p id="lightbox-caption"></p>

    </div>

    <!-- SECRET LOVE LETTER -->
    <div id="letter-modal" class="letter-modal">

      <div class="letter-card">

        <button
          id="close-letter"
          class="letter-close"
          aria-label="Close letter"
        >
          &times;
        </button>

        <div class="letter-envelope">💌</div>

        <p class="welcome-text">
          A LITTLE MESSAGE FOR YOU
        </p>

        <h2>To My Favorite Person ♡</h2>

        <div id="love-letter-text"></div>

        <p class="letter-signature">
          With all my love, always ♡
        </p>

      </div>
    </div>

    <!-- BACKGROUND MUSIC -->
    <audio
      id="bg-music"
      src="/music/christmas-love.mp3"
      preload="auto"
      loop
    ></audio>

    <!-- MUSIC BUTTON -->
    <button
      id="music-toggle"
      class="music-toggle"
      type="button"
    >
      🎵 Play Music
    </button>

  </main>
`

// ======================================
// ELEMENTS
// ======================================

const openLetter = document.querySelector('#open-surprise')
const letterModal = document.querySelector('#letter-modal')
const closeLetter = document.querySelector('#close-letter')
const letterText = document.querySelector('#love-letter-text')

// ======================================
// CHRISTMAS LOVE LETTER
// ======================================

const loveMessage = `Merry Christmas, langgg! ❤️

I just want you to know how thankful I am to have you.

You make ordinary days feel special, and every little moment with you becomes a memory I want to keep forever.

I hope you never forget how precious you are to me. I am so proud of you and everything you are working hard for.

Someday, I hope to see you wearing that nurse uniform and achieving all your dreams.

Shinggg, I want you to remember that it's okay to take a break and rest when you need to. Okay???

I may have nothing to offer, but I can spoil you with food HAHAHA. You can request anything you want, and I will do my best to cook it for you. I want to see you happy and satisfied.

I may be hard-headed sometimes, pero gahi jd kog ulo bisag unsaon HAHAHA. Pasensya.

I promise I'll look after myself, but I want you to look after yourself too. Okay???

Also, Shing, don't feel pressured, okay? No need to reciprocate, okay??? Unsaon ko manang reciproacte kong ikaw mismo walay freedom, All I do is shinggg is a little way you can escape bisag gamay lang. I just want to make you happy langgg in my own way. I just want to see you smile langgg.

You have silent battles nga dili nimo gina-saba, so please let me do things my own way to make you happy langgg. All feelings are valid, and I will always be here to listen, always. Okayyyyy???

If you feel sad or lonely, remember naa ang BH ni GAB. Didto ta mag-saba-saba og mangaon og lami. Ikaw lang palit og Sprite HAHAHA.

I know it feels too random nga mag-send-send ko nimo ani, but I just want to thank you for everything.

November 25, 2026. I never expected you to surprise me together with GAB and CAT. I was so very happy that day. It was my first time being surprised on my birthday, even though 25 pa. 

Also, keep fighting, langgg haaa. Ang mo-give up, i-unfriend. HAHAHA.

Thank you for your life, Shinggg. I am so grateful to have you in my life. Thank you for sunshine, thank you for rain. JAHAHAHAHAHA.

Thank you for everything, langgg.

Thank you for being you.

This Christmas, I wish you happiness, peace, and endless blessings.

Lab U langgggg! ❤️`

let typingTimer

// ======================================
// CHRISTMAS BACKGROUND MUSIC
// ======================================

const music = document.querySelector('#bg-music')
const musicToggle = document.querySelector('#music-toggle')

// Set music volume
music.volume = 0.5

// Load the audio file
music.load()

// PLAY MUSIC
async function playMusic() {

  try {

    musicToggle.textContent = '⏳ Loading Music...'

    await music.play()

    musicToggle.textContent = '🎵 Pause Music'

    console.log('Christmas music is playing!')

  } catch (error) {

    console.error('MUSIC ERROR:', error)

    musicToggle.textContent = '❌ Try Again'

    if (error.name === 'NotSupportedError') {
      console.error('The audio format is not supported.')
    }

  }

}

// PAUSE MUSIC
function pauseMusic() {

  music.pause()

  musicToggle.textContent = '🎵 Play Music'

}

// MUSIC BUTTON
musicToggle.addEventListener('click', () => {

  if (music.paused) {
    playMusic()
  } else {
    pauseMusic()
  }

})

// UPDATE BUTTON WHEN MUSIC STARTS
music.addEventListener('play', () => {

  musicToggle.textContent = '🎵 Pause Music'

})

// UPDATE BUTTON WHEN MUSIC PAUSES
music.addEventListener('pause', () => {

  musicToggle.textContent = '🎵 Play Music'

})

// AUDIO ERROR DETECTION
music.addEventListener('error', () => {

  console.error('Cannot load Christmas music.')

  console.error(
    'Audio error code:',
    music.error ? music.error.code : 'Unknown'
  )

  musicToggle.textContent = '❌ Music Unavailable'

})

// ======================================
// OPEN LOVE LETTER
// ======================================

openLetter.addEventListener('click', () => {

  // Start music after clicking the surprise button
  if (music.paused) {
    playMusic()
  }

  // Show love letter
  letterModal.classList.add('active')

  letterText.textContent = ''

  let index = 0

  clearInterval(typingTimer)

  // Typing animation
  typingTimer = setInterval(() => {

    if (index < loveMessage.length) {

      letterText.textContent += loveMessage[index]

      index++

    } else {

      clearInterval(typingTimer)

    }

  }, 35)

})

// CLOSE LOVE LETTER
function hideLetter() {

  letterModal.classList.remove('active')

  clearInterval(typingTimer)

}

closeLetter.addEventListener('click', hideLetter)

letterModal.addEventListener('click', (event) => {

  if (event.target === letterModal) {
    hideLetter()
  }

})

// ======================================
// CREATE FALLING SNOWFLAKES
// ======================================

const snowContainer = document.querySelector('.snow')

for (let i = 0; i < 60; i++) {

  const snowflake = document.createElement('span')

  snowflake.classList.add('snowflake')

  snowflake.innerHTML = '❄'

  snowflake.style.left = Math.random() * 100 + '%'

  snowflake.style.animationDuration =
    (5 + Math.random() * 10) + 's'

  snowflake.style.animationDelay =
    Math.random() * 10 + 's'

  snowflake.style.fontSize =
    (8 + Math.random() * 12) + 'px'

  snowContainer.appendChild(snowflake)

}

// ======================================
// CHRISTMAS COUNTDOWN
// ======================================

const christmasDate = new Date(
  'December 25, 2026 00:00:00'
).getTime()

function updateCountdown() {

  const now = new Date().getTime()

  const difference = christmasDate - now

  if (difference <= 0) {

    document.querySelector('#days').textContent = '00'
    document.querySelector('#hours').textContent = '00'
    document.querySelector('#minutes').textContent = '00'
    document.querySelector('#seconds').textContent = '00'

    return

  }

  const days = Math.floor(
    difference / (1000 * 60 * 60 * 24)
  )

  const hours = Math.floor(
    (difference / (1000 * 60 * 60)) % 24
  )

  const minutes = Math.floor(
    (difference / (1000 * 60)) % 60
  )

  const seconds = Math.floor(
    (difference / 1000) % 60
  )

  document.querySelector('#days').textContent =
    String(days).padStart(2, '0')

  document.querySelector('#hours').textContent =
    String(hours).padStart(2, '0')

  document.querySelector('#minutes').textContent =
    String(minutes).padStart(2, '0')

  document.querySelector('#seconds').textContent =
    String(seconds).padStart(2, '0')

}

updateCountdown()

setInterval(updateCountdown, 1000)

// ======================================
// CLICKABLE POLAROID PHOTOS
// ======================================

const polaroids = document.querySelectorAll('.polaroid')

const lightbox = document.querySelector('#photo-lightbox')

const lightboxImage = document.querySelector('#lightbox-image')

const lightboxCaption = document.querySelector('#lightbox-caption')

const closeLightbox = document.querySelector('#close-lightbox')

// OPEN PHOTO
polaroids.forEach((polaroid) => {

  polaroid.addEventListener('click', () => {

    const image = polaroid.querySelector('img')

    const caption = polaroid.querySelector('p')

    lightboxImage.src = image.src

    lightboxCaption.textContent = caption.textContent

    lightbox.classList.add('active')

    document.body.style.overflow = 'hidden'

  })

})

// CLOSE PHOTO
function hideLightbox() {

  lightbox.classList.remove('active')

  document.body.style.overflow = ''

}

closeLightbox.addEventListener('click', hideLightbox)

lightbox.addEventListener('click', (event) => {

  if (event.target === lightbox) {
    hideLightbox()
  }

})

// ======================================
// ESCAPE KEY
// ======================================

document.addEventListener('keydown', (event) => {

  if (event.key === 'Escape') {

    hideLightbox()

    hideLetter()

  }

})
