const movieTitle = "Inception";
const apiKey = "dd2311aa";

fetch(`http://www.omdbapi.com/?apikey=dd2311aa&t=${movieTitle}`)
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error("Помилка:", error));


