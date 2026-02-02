


class CircularTicker {

    // Constructor that creates the ticker
    // selector: container element selector
    // headlines: array of news headlines
    // speed: pixels per frame to scroll (default: 0.5)
    constructor(selector, headlines, speed = 0.5) {
        this.root = document.querySelector(selector); // main container
        if (!this.root) return; // stop if the container is not found

        this.tracks = this.root.querySelectorAll(".ticker-track"); // all tracks inside the container
        this.speed = speed; // scroll speed

        this.populateTracks(headlines); // fill the tracks with headlines
        this.resetPositions(); // set initial positions for scrolling
        this.animate(); // start the animation loop
    }

    // Populates each track with headline items
    populateTracks(headlines) {
        this.tracks.forEach(track => {
            headlines.forEach(text => {
                const item = document.createElement("div");
                item.className = "news-item"; // apply item styles for the ticker
                item.textContent = text;
                track.appendChild(item);
            });
        });
    }

    // Resets track positions for circular animation
    resetPositions() {
        this.trackWidth = this.tracks[0].offsetWidth; // measure track width

        // Start positions for multiple tracks (stacked copies for smooth loop)
        this.positions = [
            0, // first track starts at 0
            this.trackWidth // second track starts immediately after first
        ];
    }

    // Handles the animation loop using requestAnimationFrame
    animate() {
        const tick = () => {
            for (let i = 0; i < this.tracks.length; i++) {
                this.positions[i] -= this.speed; // move track left

                // When a track fully exits left, move it to the right for circular loop
                if (this.positions[i] <= -this.trackWidth) {
                    this.positions[i] += this.trackWidth * 2;
                }

                // Apply transform to move the track
                this.tracks[i].style.transform =
                    `translateX(${this.positions[i]}px)`;
            }

            requestAnimationFrame(tick); // recursive loop
        };

        requestAnimationFrame(tick); // start loop
    }
}

// DOM content loaded: initializes ticker and duplicates headlines
document.addEventListener("DOMContentLoaded", () => {
    const headlines = [
        "Apple unveils next-gen AI chips",
        "OpenAI releases new reasoning model",
        "Major cybersecurity breach reported",
        "Quantum computing milestone achieved",
        "Tech stocks rally amid innovation boom"
    ];

    const track = document.querySelector(".news-track"); // select the track container
    if (!track) return; // exit if track not found

    // Create and append headline elements
    headlines.forEach(text => {
        const item = document.createElement("div");
        item.className = "news-item";
        item.textContent = text;
        track.appendChild(item);
    });

    // Duplicate content once for smooth continuous loop
    track.innerHTML += track.innerHTML;
});

// Learn more / show less toggle for article cards
document.querySelectorAll('.learn-more').forEach(button => {
    button.addEventListener('click', () => {
        const card = button.closest('.article-card'); // find the parent article card
        const isOpen = card.classList.toggle('active'); // toggle active class

        // Update button text based on state
        button.textContent = isOpen ? 'Show less' : 'Learn more';
    });
});
