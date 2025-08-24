onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");

    const titles = ('Happy Birthdayyy Huda').split('');
    const titleElement = document.getElementById('title');
    let index = 0;

    // Create a new Audio object
    const audio = new Audio('images/lagu.mp3');

    function appendTitle() {
      if (index < titles.length) {
        titleElement.innerHTML += titles[index];
        index++;

        // Play the audio only when the very first character is added
        if (index === 1) {
          audio.play();
        }

        setTimeout(appendTitle, 150);
      }
    }

    appendTitle();

    clearTimeout(c);
  }, 3000);
};