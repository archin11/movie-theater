const movies = [
  {
    "id": "movie-1",
    "image": "../images/11.webp",
    "name": "Во все тяжкие (сериал 2008 – 2013)",
    "description": "Школьный учитель химии Уолтер Уайт узнаёт, что болен раком лёгких."
  },
  {
    "id": "movie-2",
    "image": "../images/22.webp",
    "name": "Лучше звоните Солу (сериал 2015 – 2022)",
    "description": "История об испытаниях и невзгодах, которые приходится преодолеть Солу Гудману..."
  },
  {
    "id": "movie-3",
    "image": "../images/33.webp",
    "name": "El Camino: Во все тяжкие (2019)",
    "description": "Джесси Пинкман сбежал от неонацистов. Не зная, куда ему податься, он скрывается от полиции, похитителей и прошлого."
  },
  {
    "id": "movie-4",
    "image": "../images/film10.webp",
    "name": "1+1 (2011)",
    "description": "Аристократ на коляске нанимает в сиделки бывшего заключенного. Искрометная французская комедия с Омаром Си"
  },
  {
    "id": "movie-5",
    "image": "../images/film2.webp",
    "name": "Остров проклятых (2009)",
    "description": "Триллер о снах и подсознании."
  },
  {
    "id": "movie-6",
    "image": "../images/film3.webp",
    "name": "Терминатор 2: Судный день",
    "description": "Жидкий киборг, ядерный апокалипсис и культово"
  },
  {
    "id": "movie-7",
    "image": "../images/film4.webp",
    "name": "Волк с Уолл-стрит (2013)",
    "description": "Восхождение циника-гедониста на бизнес-олимп 1980-х. Блистательный тандем Леонардо ДиКаприо и Мартина Скорсезе"
  },
  {
    "id": "movie-8",
    "image": "../images/film5.webp",
    "name": "Крестный отец (1972)",
    "description": "В семье крупного нью-йоркского мафиози наметился кризис. Революция в гангстерском кино и начало большого эпоса"
  },
  {
    "id": "movie-9",
    "image": "../images/film6.webp",
    "name": "Большой куш (2000)",
    "description": "На охоту за крупным алмазом выходят цыгане, евреи и местные головорезы. Криминальная Англия глазами Гая Ричи."
  },
  {
    "id": "movie-10",
    "image": "../images/film7.webp",
    "name": "Хатико: Самый верный друг (2008)",
    "description": "Преданный пес каждый день встречает хозяина на вокзале, что бы ни случилось. История, которая потрясла мир"
  },
  {
    "id": "movie-11",
    "image": "../images/film8.webp",
    "name": "Темный рыцарь (2008)",
    "description": "Бэтмен поднимает ставки в войне с криминалом."
  },
  {
    "id": "movie-12",
    "image": "../images/film9.webp",
    "name": "Шрэк (2001)",
    "description": "Жил да был в сказочном государстве большой зеленый великан по имени Шрэк"
  }
];
function renderMovies() {
    const row = document.querySelector('.movie-row');
    if (!row) return;
    for (const movie of movies) {
        const col = document.createElement('div');
        col.className = 'col';
        col.innerHTML = `<div class="card h-100 mv-one movie-card"><img class="card-img-top"><div class="card-body"><h5 class="card-title"></h5><p class="card-text collapsed"></p><div class="movie-rating"><div class="star-rating">${[1,2,3,4,5].map(n => `<span class="star" data-rating="${n}">★</span>`).join('')}</div><span class="rating-text">Rate this movie</span></div><p><a href="../tickets/ticket_sale.html">Tickets page</a></p><button class="btn btn-danger btn-sm toggle-description">Show More</button></div></div>`;
        const image = col.querySelector('img'); image.src = movie.image; image.alt = movie.name;
        col.querySelector('.card-title').textContent = movie.name;
        col.querySelector('.card-text').textContent = movie.description;
        col.querySelector('.star-rating').dataset.movie = movie.id;
        row.appendChild(col);
    }
}
document.addEventListener('DOMContentLoaded', function() {
    renderMovies();
    initializeStarRatings();
    initializeDescriptionToggles();
});

function initializeStarRatings() {
    const starRatings = document.querySelectorAll('.star-rating');

    starRatings.forEach(ratingContainer => {
        const stars = ratingContainer.querySelectorAll('.star');
        const ratingText = ratingContainer.parentElement.querySelector('.rating-text');
        const movieId = ratingContainer.dataset.movie;

        let currentRating = 0;

        stars.forEach(star => {
            star.addEventListener('click', function() {
                currentRating = parseInt(this.dataset.rating);
                updateStarDisplay();
                updateRatingText();
                saveRating(movieId, currentRating);
            });

            star.addEventListener('mouseenter', function() {
                highlightStars(parseInt(this.dataset.rating));
            });
        });

        ratingContainer.addEventListener('mouseleave', function() {
            updateStarDisplay();
        });

        function updateStarDisplay() {
            stars.forEach(star => {
                const starRating = parseInt(star.dataset.rating);
                star.classList.remove('active');

                if (starRating <= currentRating) {
                    star.classList.add('rated');
                } else {
                    star.classList.remove('rated');
                }
            });
        }

        function highlightStars(rating) {
            stars.forEach(star => {
                const starRating = parseInt(star.dataset.rating);
                star.classList.remove('active');

                if (starRating <= rating) {
                    star.classList.add('active');
                }
            });
        }

        function updateRatingText() {
            const ratingTexts = {
                1: 'Poor (1/5)',
                2: 'Fair (2/5)',
                3: 'Good (3/5)',
                4: 'Very Good (4/5)',
                5: 'Excellent (5/5)'
            };
            ratingText.textContent = ratingTexts[currentRating] || 'Rate this movie';
        }

        function saveRating(movieId, rating) {
            localStorage.setItem(`movie_rating_${movieId}`, rating);
        }

        const savedRating = localStorage.getItem(`movie_rating_${movieId}`);
        if (savedRating) {
            currentRating = parseInt(savedRating);
            updateStarDisplay();
            updateRatingText();
        }
    });
}


function initializeDescriptionToggles() {
    const toggleButtons = document.querySelectorAll('.toggle-description');

    toggleButtons.forEach(button => {
        const card = button.closest('.movie-card');
        const description = card.querySelector('.card-text');


        button.addEventListener('click', function(e) {
            e.stopPropagation();

            if (description.classList.contains('collapsed')) {
                description.classList.remove('collapsed');
                description.classList.add('expanded');
                button.textContent = 'Show Less';
            } else {
                description.classList.remove('expanded');
                description.classList.add('collapsed');
                button.textContent = 'Show More';
            }
        });
    });
}
