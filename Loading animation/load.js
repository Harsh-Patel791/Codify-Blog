window.addEventListener("load", function () {
    var loaderContainer = document.getElementById("loaderContainer");
    if (loaderContainer) {
        setTimeout(function() {
            loaderContainer.style.display = "none";
        }, 2000); // Hide loader after 2 seconds
    }
});