// Movie Data
var movies = [
    {
        id: 1,
        title: "Harry Potter and the Philosopher's Stone",
        year: 2001,
        director: "Chris Columbus",
        runtime: "152 min",
        category: "early",
        description: "An orphaned boy enrolls in a school of wizardry, where he learns the truth about himself, his family and the terrible evil that haunts the magical world. Harry Potter discovers his magical heritage on his 11th birthday and begins his education at Hogwarts School of Witchcraft and Wizardry.",
        poster: "images/hp1.webp"
    },
    {
        id: 2,
        title: "Harry Potter and the Chamber of Secrets",
        year: 2002,
        director: "Chris Columbus",
        runtime: "161 min",
        category: "early",
        description: "Harry Potter returns to Hogwarts for his second year, where a mysterious monster petrifies students. With the help of his friends Ron and Hermione, Harry must uncover the secret of the Chamber of Secrets and face the dark forces threatening the school.",
        poster: "images/hp2.webp"
    },
    {
        id: 3,
        title: "Harry Potter and the Prisoner of Azkaban",
        year: 2004,
        director: "Alfonso Cuarón",
        runtime: "142 min",
        category: "early",
        description: "In his third year at Hogwarts, Harry faces the escaped prisoner Sirius Black, who is believed to be after him. As Harry learns more about his past and his parents, he discovers that things are not always what they seem.",
        poster: "images/hp3.webp"
    },
    {
        id: 4,
        title: "Harry Potter and the Goblet of Fire",
        year: 2005,
        director: "Mike Newell",
        runtime: "157 min",
        category: "early",
        description: "Harry is mysteriously entered into the dangerous Triwizard Tournament despite being underage. As he competes in deadly tasks, dark forces begin to gather, leading to the shocking return of Lord Voldemort.",
        poster: "images/hp4.webp"
    },
    {
        id: 5,
        title: "Harry Potter and the Order of the Phoenix",
        year: 2007,
        director: "David Yates",
        runtime: "138 min",
        category: "late",
        description: "With the return of Voldemort now confirmed, Harry and his friends form Dumbledore's Army to prepare for the coming battle. Meanwhile, the Ministry of Magic denies the Dark Lord's return and takes control of Hogwarts.",
        poster: "images/hp5.webp"
    },
    {
        id: 6,
        title: "Harry Potter and the Half-Blood Prince",
        year: 2009,
        director: "David Yates",
        runtime: "153 min",
        category: "late",
        description: "As Voldemort tightens his grip on both the Muggle and wizarding worlds, Harry and Dumbledore work to uncover the secret to defeating him. The discovery of Horcruxes reveals the path to victory, but at a terrible cost.",
        poster: "images/hp6.webp"
    },
    {
        id: 7,
        title: "Harry Potter and the Deathly Hallows – Part 1",
        year: 2010,
        director: "David Yates",
        runtime: "146 min",
        category: "late",
        description: "Harry, Ron, and Hermione set out on a dangerous quest to find and destroy the Horcruxes - the keys to Voldemort's immortality. Without the guidance of their professors or the protection of Hogwarts, the three friends must rely on one another more than ever.",
        poster: "images/hp7.webp"
    },
    {
        id: 8,
        title: "Harry Potter and the Deathly Hallows – Part 2",
        year: 2011,
        director: "David Yates",
        runtime: "130 min",
        category: "late",
        description: "In the epic conclusion, the battle between good and evil forces reaches its climax. Harry must make the ultimate sacrifice as he faces Voldemort in a final confrontation. The fate of the wizarding world hangs in the balance.",
        poster: "images/hp8.webp"
    }
];

// DOM Elements
var moviesGrid = document.querySelector('.movies-grid');
var searchBar = document.getElementById('searchBar');
var filterButtons = document.querySelectorAll('.filter-btn');
var modal = document.getElementById('modal');
var closeModalBtn = document.querySelector('.close');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    displayMovies(movies);
    setupEventListeners();
});

// Display Movies
function displayMovies(moviesToDisplay) {
    moviesGrid.innerHTML = '';
    
    for (var i = 0; i < moviesToDisplay.length; i++) {
        var movie = moviesToDisplay[i];
        var movieCard = document.createElement('div');
        movieCard.classList.add('movie-card');
        movieCard.style.animationDelay = (i * 0.1) + 's';
        movieCard.dataset.category = movie.category;
        
        movieCard.innerHTML = 
            '<img src="' + movie.poster + '" alt="' + movie.title + '" class="movie-poster">' +
            '<div class="movie-info">' +
                '<h3 class="movie-title">' + movie.title + '</h3>' +
                '<p class="movie-year">' + movie.year + ' • ' + movie.runtime + '</p>' +
                '<p class="movie-description">' + movie.description + '</p>' +
            '</div>';
        
        // Use closure to preserve movie value
        (function(currentMovie) {
            movieCard.addEventListener('click', function() {
                openModal(currentMovie);
            });
        })(movie);
        
        moviesGrid.appendChild(movieCard);
    }
}

// Search Functionality
function setupEventListeners() {
    searchBar.addEventListener('input', function(e) {
        var searchTerm = e.target.value.toLowerCase();
        var filteredMovies = [];
        
        for (var i = 0; i < movies.length; i++) {
            if (movies[i].title.toLowerCase().indexOf(searchTerm) !== -1) {
                filteredMovies.push(movies[i]);
            }
        }
        
        displayMovies(filteredMovies);
    });
    
    // Filter Buttons
    for (var i = 0; i < filterButtons.length; i++) {
        filterButtons[i].addEventListener('click', function() {
            // Remove active class from all buttons
            for (var j = 0; j < filterButtons.length; j++) {
                filterButtons[j].classList.remove('active');
            }
            
            // Add active class to clicked button
            this.classList.add('active');
            
            var filter = this.getAttribute('data-filter');
            
            if (filter === 'all') {
                displayMovies(movies);
            } else {
                var filteredMovies = [];
                for (var k = 0; k < movies.length; k++) {
                    if (movies[k].category === filter) {
                        filteredMovies.push(movies[k]);
                    }
                }
                displayMovies(filteredMovies);
            }
        });
    }
}

// Modal Functions
function openModal(movie) {
    document.getElementById('modal-poster').src = movie.poster;
    document.getElementById('modal-title').textContent = movie.title;
    document.getElementById('modal-year').textContent = 'Year: ' + movie.year;
    document.getElementById('modal-director').textContent = 'Director: ' + movie.director;
    document.getElementById('modal-runtime').textContent = 'Runtime: ' + movie.runtime;
    document.getElementById('modal-description').textContent = movie.description;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModalFunc() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

closeModalBtn.addEventListener('click', closeModalFunc);

window.addEventListener('click', function(e) {
    if (e.target === modal) {
        closeModalFunc();
    }
});

// Keyboard support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        closeModalFunc();
    }
});

// Smooth scroll
var anchors = document.querySelectorAll('a[href^="#"]');
for (var i = 0; i < anchors.length; i++) {
    anchors[i].addEventListener('click', function(e) {
        e.preventDefault();
        var targetId = this.getAttribute('href');
        var target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}