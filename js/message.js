document.addEventListener('DOMContentLoaded', () => {
  const UNLOCK_KEY = 'bday_21_unlocked';


  if (sessionStorage.getItem(UNLOCK_KEY) !== 'true') {
    window.location.replace('../index.html');
    return;
  }

  const envelopeView = document.getElementById('envelopeView');
  const letterView = document.getElementById('letterView');
  const openLetterBtn = document.getElementById('openLetterBtn');
  const resealBtn = document.getElementById('resealBtn');
  const backBtn = document.getElementById('backBtn');

  let isTransitioning = false;

  // Smooth transition between Envelope and Open Letter
  function switchCard(fromView, toView) {
    if (isTransitioning) return;
    isTransitioning = true;

    fromView.classList.remove('is-active', 'is-entering');
    fromView.classList.add('is-leaving');

    setTimeout(() => {
      fromView.classList.add('hidden');
      fromView.classList.remove('is-leaving');

      toView.classList.remove('hidden');
      void toView.offsetWidth;
      toView.classList.add('is-entering', 'is-active');

      setTimeout(() => {
        toView.classList.remove('is-entering');
        isTransitioning = false;
      }, 550);
    }, 340);
  }

  openLetterBtn.addEventListener('click', () => {
    switchCard(envelopeView, letterView);
  });

  resealBtn.addEventListener('click', () => {
    switchCard(letterView, envelopeView);
  });

  // Smooth page transition back to 3-option hub
  backBtn.addEventListener('click', (e) => {
    e.preventDefault();
    document.body.classList.add('page-exiting');
    setTimeout(() => {
      window.location.href = backBtn.getAttribute('href');
    }, 300);
  });
});