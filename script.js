const btnChoose = document.getElementById("btn-choose");
const input = document.getElementById("video-input");
const video = document.getElementById("video");
const video_name = document.getElementById("video_name");

const edit_section = document.getElementById("edit-section");

let currentObjectUrl = null;

btnChoose.addEventListener("click", () => {
    input.click();
});

input.addEventListener("change", () => {
    const file = input.files?.[0];
    if (!file) return;

    if (currentObjectUrl) {
        URL.revokeObjectURL(currentObjectUrl);
    }

    currentObjectUrl = URL.createObjectURL(file);
    video.src = currentObjectUrl;
    video.load();

    if (edit_section) {
        edit_section.style.display = "block";
    }

    if (video_name) {
        video_name.textContent = file.name;
    }
});

