// i am nood.
const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = input.value
    console.log("user searched:", query)
});
async function search(query) {
    const url = "https://commons.wikimedia.org/w/api.php?action=query&generator=search" +
    "&gsrsearch=" + encodeURIComponent(query) +
    "&gsrnamespace=6&gsrlimit=12&prop=imageinfo&iiprop=url&iiurlwidth=300&format=json&origin=*";

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("HTTPS " + response.status);
        const data = await response.json();
        console.log(data);

    }
}
function render(items) {
    const results = document.getElementById("results");
    results.innerHTML = "";

    items.forEach((item) => {
        const card = document.createElement("article");
        card.className = "card";

        const img = document.createElement("img");
        img.src = item.imageInfo[0].thumburl;
        img.alt = item.title;

        const caption = document.createElement("p");
        caption.textContent = item.title;

        card.appendChild(img);
        card.appendChild(caption);
        results.appendChild(card);
        
    });
}