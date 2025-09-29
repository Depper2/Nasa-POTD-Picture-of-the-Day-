const apiKey = "UgQMLzhCfCGe5VaiguH7vhKKxmnYRrwDOKz3Y0g9";

document.getElementById("getData").addEventListener("click", async () => {
  const date = document.getElementById("date").value;
  if (!date) {
    alert("Pilih tanggal dulu!");
    return;
  }

  try {
    const res = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${date}`
    );
    const data = await res.json();

    document.getElementById("title").textContent = data.title;
    document.getElementById("dateDisplay").textContent = "Tanggal: " + data.date;
    document.getElementById("desc").textContent =
      data.explanation + (data.copyright ? "\n\n© " + data.copyright : "");

    document.getElementById("media").innerHTML =
      data.media_type === "image"
        ? `<img src="${data.url}" alt="${data.title}" style="max-width:100%; border-radius:10px;"/>`
        : `<iframe src="${data.url}" width="600" height="400" allowfullscreen></iframe>`;
  } catch (error) {
    console.error(error);
    alert("Gagal mengambil data.");
  }
});
