const ALBUMS = {
    all:        { count: 8, label: "Life at Itumeleng Carlys" },
    graduation: { count: 4, label: "Graduation" },
};

function showAlbum() {
    const grid = document.getElementById("album");
    const album = ALBUMS[grid.dataset.album];
    if (!album) {
        grid.textContent = "Photo coming soon.";
        return;
    }
    for (let n = 1; n <= album.count; n++) {
        const img = document.createElement("img");
        img.src = `photos/${grid.dataset.album}/${n}.jpg`;
        img.alt = `${album.label}, photo ${n} of ${album.count}`;
        img.loading = "lazy";
        grid.appendChild(img);
    }
}

showAlbum();
document.getElementById("year-now").textContent = new Date().getFullYear();