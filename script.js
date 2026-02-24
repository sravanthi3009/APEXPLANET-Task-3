// Image Carousel
let images = [
    "https://picsum.photos/400/250?1",
    "https://picsum.photos/400/250?2",
    "https://picsum.photos/400/250?3"
];

let index = 0;

function nextImage() {
    index++;
    if (index >= images.length) {
        index = 0;
    }
    document.getElementById("carouselImage").src = images[index];
}

function prevImage() {
    index--;
    if (index < 0) {
        index = images.length - 1;
    }
    document.getElementById("carouselImage").src = images[index];
}


// Fetch API Example
function getJoke() {
    fetch("https://official-joke-api.appspot.com/random_joke")
        .then(response => response.json())
        .then(data => {
            document.getElementById("joke").innerText =
                data.setup + " - " + data.punchline;
        })
        .catch(error => {
            document.getElementById("joke").innerText =
                "Failed to fetch joke.";
        });
}
