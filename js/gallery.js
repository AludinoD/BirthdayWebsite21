document.addEventListener('DOMContentLoaded', () => {
  const UNLOCK_KEY = 'bday_21_unlocked';

  // Protect route
  if (sessionStorage.getItem(UNLOCK_KEY) !== 'true') {
    window.location.replace('../index.html');
    return;
  }

  // =========================================================
  // 21 MOMENTS DATA — Replace image paths, dates, titles & notes!
  // =========================================================
  const MOMENTS = [
    {
      num: '01',
      category: 'firsts',
      tag: 'Firsts',
      date: 'The Beginning',
      title: 'Where Our Story Started',
      caption: 'The very first vc we had.',
      story: 'This was our very first VC where we were talking about school stuff. I remember you were helping me understand something and I thought to myself that you were smart and funny.',
      image: '../assets/images/moment-01.jpg'
    },
    {
      num: '02',
      category: 'firsts',
      tag: 'Firsts',
      date: 'First Date',
      title: 'Our Very First Date',
      caption: 'First date we had together, and the first time I went out of the house.',
      story: 'First time I went out the house at all and the very first date we had together. I remember being how scared I was to ask my parents if I could go out with you. Im glad they agreed and everything went well.',
      image: '../assets/images/moment-02.jpg'
    },
    {
      num: '03',
      category: 'firsts',
      tag: 'Firsts',
      date: 'Luckyyy',
      title: 'When we got Lucky',
      caption: 'Our first child.',
      story: 'When I got you Lucky and the very first stuff toy I gave you.',
      image: '../assets/images/moment-03.jpg'
    },
    {
      num: '04',
      category: 'Graduation',
      tag: 'Graduation',
      date: 'Grade 10 Graduation',
      title: 'Our Graduation Together',
      caption: 'The first and last time we graduated together LMAO',
      story: 'The first time we graduated and It was scary taking a picture together because both of our parents were there LMAO.',
      image: '../assets/images/moment-04.jpg'
    },
    {
      num: '05',
      category: 'Date',
      tag: 'Date',
      date: 'Birthday Celebration',
      title: 'Romantic Baka Date',
      caption: 'Well, actually a Birthday celebration with your friends too.',
      story: 'I love the video they took of us here. The way we looked at each other and the way we laughed together was really nice. Kinikilig ako kapag napapanood ko un.',
      image: '../assets/images/moment-05.jpg'
    },
    {
      num: '06',
      category: 'Firsts',
      tag: 'Firsts',
      date: 'First Dinner Date',
      title: 'Your 18th Birthday',
      caption: 'Our Actual Dinner Date for your Birthday.',
      story: 'This is also the first time ive had like fine dining LMAOOO, and Im glad I got to experience it with you. I remember prior to this day I was nervous on what to eat and order cuz I never had something like this before.',
      image: '../assets/images/moment-06.jpg'
    },
    {
      num: '07',
      category: 'firsts',
      tag: 'Firsts',
      date: 'First Valentines',
      title: 'Our First Valentines Date',
      caption: 'First Time I asked you out on a date.',
      story: 'This was technically our first time kse nung una di kita tinanong cuz I was scared kse crush lang naman kita nun and I didnt know if you would say yes. So the following year I asked you out na.',
      image: '../assets/images/moment-07.jpg'
    },
    {
      num: '08',
      category: 'Firsts',
      tag: 'Firsts',
      date: 'Global Village Date',
      title: 'First (Family) Outing',
      caption: 'The very first outing we had together with your mom.',
      story: 'First Date natin kasama mom mo, and I was nervous cuz she had to pick me up and I was scared cuz I didnt really know her yet that well, tapos nasama sa outing LMAO.',
      image: '../assets/images/moment-08.jpg'
    },
    {
      num: '09',
      category: 'Birthday',
      tag: 'Birthday',
      date: '19th Birthday',
      title: 'Your 19th Birthday',
      caption: 'Birthday Celebration with your Family.',
      story: 'Another year with you that I got to celebrate with you. First time ko din kumain sa Cheesecake Factory and dko rin alam kung anong oorderin ko LMAOO, but im glad I got to celebrate your birthday with you.',
      image: '../assets/images/moment-09.jpg'
    },
    {
      num: '10',
      category: 'Firsts',
      tag: 'Firsts',
      date: 'First Picnic Date',
      title: 'Our First Picnic Date',
      caption: 'First Picnic Date natin sa Zabeel Park',
      story: 'I remember watching a show with you and we also painted together. Did we get to finish it? I dont remember LMAOOO. But the date was fun and it was nice. This was the time when you told me I had Freckles.',
      image: '../assets/images/moment-10.jpg'
    },
    {
      num: '11',
      category: 'Firsts',
      tag: 'Firsts',
      date: 'Beach Date',
      title: 'First Time at the Beach Together',
      caption: 'Sea, Sun, Sand, and Sunburn',
      story: 'First Beach date we ever had together. It was a really fun experience with you because we planned it for a while and di tyo sure kung papayagan ako LMAO. In the end it was nice but nagka sunburn tayo LMAOOOO.',
      image: '../assets/images/moment-11.jpg'
    },
    {
      num: '12',
      category: 'Firsts',
      tag: 'Firsts',
      date: 'META Foundation Day',
      title: 'When I brought you at META Foundation Day',
      caption: 'First time I brought you to an event at my school.',
      story: 'The first time my friends saw you and the first time you saw them. It was really nice introducing you to them and it was nice spending the day with you.',
      image: '../assets/images/moment-12.jpg'
    },
    {
      num: '13',
    category: 'Graduation',
      tag: 'Graduation',
      date: 'FEU Graduation',
      title: 'Your Graduation Day',
      caption: 'SHS Graduation Day',
      story: 'I got to experience your graduation day and I got to celebrate it with you. Im really proud of you for making it this far.',
      image: '../assets/images/moment-13.jpg'
    },
    {  
      num: '14',
      category: 'Date',
      tag: 'Date',
      date: 'Last Library Date',
      title: 'Our Last Date before the Philippines',
      caption: 'Before LDR',
      story: 'This day was kind of sad and fun at the same time, because we knew na this was gonna be the start of our LDR, so we made the most out of it.',
      image: '../assets/images/moment-14.jpg'
    },
    {
      num: '15',
      category: 'Date',
      tag: 'Date',
      date: 'First Mindoro Trip',
      title: 'First Time you went to Mindoro',
      caption: 'Your first trip to Mindoro with us',
      story: 'I remember we planned it and we were scared kase baka di tayo payagan. I was really surprised when your mom agreed to let you stay in Mindoro for almost 2 weeks. I really enjoyed your stay and we got a glimpse of how our life would be if we lived together.',
      image: '../assets/images/moment-15.jpg'
    },
    {
      num: '16',
      category: 'Date',
      tag: 'Date',
      date: 'Dinner Date with Parents',
      title: 'First Time our Parents Met',
      caption: 'Parents meeting for the first time.',
      story: 'This was honestly a scary moment for me because I wasnt sure if our parents would like each other or if they would get along. But I was happy that both your mom and my mom got along and had conversations, while we were just enjoying each others company.',
      image: '../assets/images/moment-16.jpg'
    },
    {
      num: '17',
      category: 'Valentines',
      tag: 'Valentines',
      date: 'First Flowers from LDR',
      title: 'LDR Valentines Day',
      caption: 'Flowers from another country.',
      story: 'The first time I sent you flowers while were LDR. I was really nervous because what if it didnt arrive or you couldnt get it. But I was really happy when I saw you received it.',
      image: '../assets/images/moment-17.jpg'
    },
    {
      num: '18',
      category: 'firsts',
      tag: 'Firsts',
      date: 'Surprise',
      title: 'You Surprised Me',
      caption: 'Ding-Dong',
      story: 'I was honestly surprised to see you standing outside my door. I never expected you to come and I was so shocked and happy to see you.',
      image: '../assets/images/moment-18.jpg'
    },
    {
      num: '19',
      category: 'Date',
      tag: 'Date',
      date: 'Second Mindoro Trip',
      title: 'Second Time you went to Mindoro',
      caption: 'The second time',
      story: 'Im really glad you were able to come to Mindoro again, even if you were having doubts about it. I was really glad I got to spend a week with you.',
      image: '../assets/images/moment-19.jpg'
    },
    {
      num: '20',
      category: 'Date',
      tag: 'Date',
      date: 'Last Airport Date',
      title: 'Last Date before LDR again',
      caption: 'Back to LDR',
      story: 'This one is pretty sad considering that its gonna be awhile before we see each other again. But im glad I got to see you before we left. Malapit na ulit lods uuwi ka na ulit sakin.',
      image: '../assets/images/moment-20.jpg'
    }, 
    {
      num: '21',
      category: 'chapter21',
      tag: 'Chapter 21 • Nov 30',
      date: 'November 30 • 21st Birthday',
      title: 'Happy 21st Birthday, My Love',
      caption: 'Here’s to Chapter 21 - may this year bring you everything your heart dreams of.',
      story: 'Happy 21st Birthday My love! No matter where this new chapter takes you, know that I will always be right beside you, loving you endlessly and cheering you on through every single moment. I love you so much baby!',
      image: '../assets/images/moment-21.jpg',
      isFinale: true
    }
  ];

  // DOM References
  const momentsGrid = document.getElementById('momentsGrid');
  const filterChips = document.querySelectorAll('.filter-chip');
  const viewedCounter = document.getElementById('viewedCounter');
  const backBtn = document.getElementById('backBtn');
  const bottomBackBtn = document.getElementById('bottomBackBtn');

  // Lightbox References
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const polaroidCard = document.getElementById('polaroidCard');
  const lbIndexBadge = document.getElementById('lbIndexBadge');
  const lbCloseBtn = document.getElementById('lbCloseBtn');
  const lbImage = document.getElementById('lbImage');
  const lbPlaceholder = document.getElementById('lbPlaceholder');
  const lbPhNumber = document.getElementById('lbPhNumber');
  const lbDate = document.getElementById('lbDate');
  const lbTitle = document.getElementById('lbTitle');
  const lbCaption = document.getElementById('lbCaption');
  const lbBackTag = document.getElementById('lbBackTag');
  const lbBackTitle = document.getElementById('lbBackTitle');
  const lbStory = document.getElementById('lbStory');
  const lbFlipBtn = document.getElementById('lbFlipBtn');
  const lbFlipLabel = document.getElementById('lbFlipLabel');
  const lbPrevBtn = document.getElementById('lbPrevBtn');
  const lbNextBtn = document.getElementById('lbNextBtn');

  let currentFilter = 'all';
  let activeFilteredList = [...MOMENTS];
  let currentLightboxIdx = 0;
  let isFlipped = false;

  // Scroll Reveal Observer
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  function renderMoments(filter) {
    currentFilter = filter;
    activeFilteredList =
      filter === 'all'
        ? [...MOMENTS]
        : MOMENTS.filter((m) => m.category === filter);

    viewedCounter.textContent =
      filter === 'all'
        ? '21 Memories'
        : `${activeFilteredList.length} of 21 Memories`;

    momentsGrid.innerHTML = '';

    activeFilteredList.forEach((moment, idx) => {
      const card = document.createElement('article');
      card.className = `moment-card${moment.isFinale ? ' is-finale' : ''}`;
      card.style.transitionDelay = `${Math.min(idx * 45, 270)}ms`;

      card.innerHTML = `
        <div class="moment-photo-box">
          <img src="${moment.image}" alt="${moment.title}" loading="lazy" />
          <div class="card-placeholder hidden">
            <span class="card-placeholder-num">#${moment.num}</span>
            <span class="card-placeholder-text">${moment.image.replace('../', '')}</span>
          </div>
          <span class="moment-number-pill">MOMENT ${moment.num}</span>
          <span class="moment-tag-pill">${moment.tag}</span>
        </div>
        <div class="moment-meta">
          <span class="moment-date">${moment.date}</span>
          <h2 class="moment-title">${moment.title}</h2>
          <p class="moment-caption">${moment.caption}</p>
          <span class="moment-read-more">Tap to open &amp; flip note &rarr;</span>
        </div>
      `;

      // Graceful fallback if photo file hasn't been added yet
      const imgEl = card.querySelector('img');
      const phEl = card.querySelector('.card-placeholder');
      imgEl.addEventListener('error', () => {
        imgEl.classList.add('hidden');
        phEl.classList.remove('hidden');
      });

      card.addEventListener('click', () => openLightbox(idx));
      momentsGrid.appendChild(card);
      revealObserver.observe(card);
    });
  }

  // Filter Pills
  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      filterChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      renderMoments(chip.dataset.filter);
    });
  });

  // =========================================================
  // LIGHTBOX VIEWER & 3D POLAROID FLIP
  // =========================================================
  function populateLightbox(index) {
    currentLightboxIdx = index;
    const item = activeFilteredList[currentLightboxIdx];
    if (!item) return;

    // Reset flip state smoothly when changing slides
    isFlipped = false;
    polaroidCard.classList.remove('is-flipped');
    lbFlipLabel.textContent = 'Flip for Note';

    lbIndexBadge.textContent = `Moment ${item.num} / 21`;
    lbDate.textContent = item.date;
    lbTitle.textContent = item.title;
    lbCaption.textContent = item.caption;
    lbBackTag.textContent = `Moment ${item.num} • ${item.tag}`;
    lbBackTitle.textContent = item.title;
    lbStory.textContent = item.story;

    // Reset image vs placeholder
    lbImage.classList.remove('hidden');
    lbPlaceholder.classList.add('hidden');
    lbPhNumber.textContent = `#${item.num}`;
    lbImage.src = item.image;
    lbImage.alt = item.title;

    lbImage.onerror = () => {
      lbImage.classList.add('hidden');
      lbPlaceholder.classList.remove('hidden');
    };
  }

  function openLightbox(index) {
    populateLightbox(index);
    lightboxBackdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightboxBackdrop.classList.add('hidden');
    document.body.style.overflow = '';
  }

  lbFlipBtn.addEventListener('click', () => {
    isFlipped = !isFlipped;
    polaroidCard.classList.toggle('is-flipped', isFlipped);
    lbFlipLabel.textContent = isFlipped ? 'Show Photo' : 'Flip for Note';
  });

  // Also allow tapping the Polaroid card directly to flip it
  polaroidCard.addEventListener('click', () => {
    isFlipped = !isFlipped;
    polaroidCard.classList.toggle('is-flipped', isFlipped);
    lbFlipLabel.textContent = isFlipped ? 'Show Photo' : 'Flip for Note';
  });

  lbPrevBtn.addEventListener('click', () => {
    const nextIdx =
      (currentLightboxIdx - 1 + activeFilteredList.length) %
      activeFilteredList.length;
    populateLightbox(nextIdx);
  });

  lbNextBtn.addEventListener('click', () => {
    const nextIdx = (currentLightboxIdx + 1) % activeFilteredList.length;
    populateLightbox(nextIdx);
  });

  lbCloseBtn.addEventListener('click', closeLightbox);

  lightboxBackdrop.addEventListener('click', (e) => {
    if (e.target === lightboxBackdrop) {
      closeLightbox();
    }
  });

  // Keyboard Navigation inside Lightbox
  window.addEventListener('keydown', (e) => {
    if (lightboxBackdrop.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lbPrevBtn.click();
    if (e.key === 'ArrowRight') lbNextBtn.click();
    if (e.key === ' ') {
      e.preventDefault();
      lbFlipBtn.click();
    }
  });

  // Smooth Exit Navigation
  function handleExit(e, href) {
    e.preventDefault();
    document.body.classList.add('page-exiting');
    setTimeout(() => {
      window.location.href = href;
    }, 300);
  }

  backBtn.addEventListener('click', (e) => handleExit(e, backBtn.getAttribute('href')));
  bottomBackBtn.addEventListener('click', (e) => handleExit(e, bottomBackBtn.getAttribute('href')));

  // Initial Render
  renderMoments('all');
});