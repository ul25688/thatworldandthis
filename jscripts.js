/*Joke - Page 1 Script*/
  const jokeButton1 = document.getElementById('jokeButton1');
  const jokeText1 = document.getElementById('jokeText1');

  if (jokeButton1 && jokeText1) {
    async function getJokePage1() {
      try {
        const response = await fetch('https://icanhazdadjoke.com/', {
          headers: { 'Accept': 'application/json' }
        });
        const data = await response.json();
        jokeText1.textContent = data.joke;
      } catch (error) {
        jokeText1.textContent = "Oops! Could not fetch a joke.";
        console.error(error);
      }
    }

    jokeButton1.addEventListener('click', getJokePage1);
  };

/*Joke - Page 2 Script*/
// Check if this page has the dad joke elements
  const searchButton = document.getElementById('searchButton');
  const searchInput = document.getElementById('searchInput');
  const jokeList = document.getElementById('jokeList');

  if (searchButton && searchInput && jokeList) {
    // Only run this code if the elements exist (i.e., webpage 2)
    let currentPage = 1; // Start from page 1
    const limit = 5; // 5 jokes per page

    async function fetchJokes(term, page = 1) {
      const url = `https://icanhazdadjoke.com/search?term=${encodeURIComponent(term)}&limit=${limit}&page=${page}`;
      try {
        const response = await fetch(url, {
          headers: { 'Accept': 'application/json' }
        });
        const data = await response.json();
        displayJokes(data.results);
      } catch (error) {
        console.error('Error fetching jokes:', error);
      }
    }

    function displayJokes(jokes) {
      jokeList.innerHTML = '';
      if (jokes.length === 0) {
        jokeList.innerHTML = '<p>No jokes found 😢</p>';
        return;
      }
      const ul = document.createElement('ul'); // Create a list
      ul.className = 'jokeListItems'; // add a class for styling
      jokes.forEach(joke => {
        const li = document.createElement('li');
        li.textContent = joke.joke;
        ul.appendChild(li);
  });

  jokeList.appendChild(ul);
}

    // Event listener for search button
    searchButton.addEventListener('click', () => {
      currentPage = 1; // Reset to page 1 for a new search
      const term = searchInput.value.trim();
      if (term) {
        fetchJokes(term, currentPage);
      } else {
        alert('Please enter a keyword to search.');
      }
    });
}

/*Joke - Page 3 Script*/
const jokeButton3 = document.getElementById('jokeButton3');
const jokeText3 = document.getElementById('jokeText3');
const jokeImage = document.getElementById('jokeImage');

  if (jokeButton3 && jokeText3 && jokeImage) {
    jokeButton3.addEventListener('click', () => {
      fetch('https://icanhazdadjoke.com/', {
        headers: { 'Accept': 'application/json' }
      })
      .then(res => res.json())
      .then(data => {
        // Update joke text
        jokeText3.textContent = data.joke;

        // Update joke image
        jokeImage.src = `https://icanhazdadjoke.com/j/${data.id}.png`;
        jokeImage.style.display = "block";
      })
      .catch(error => {
        jokeText3.textContent = "Oops! Something went wrong.";
        jokeImage.src = "";
        jokeImage.style.display = "none";
        console.error(error);
      });
    });
  };
