const photos = document.querySelectorAll(".photo");

photos.forEach((photo, index) => {

    setTimeout(() => {

        photo.classList.add("show");

    }, 500 + index * 500);

});