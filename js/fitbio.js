function fitbio() {

    const box = document.querySelector(".Bio");
    const text = box.querySelector("p");

    let min = 4;
    let max = 100;
    let best = min;

    // Available space inside the box
    const availableHeight = box.clientHeight-20;
    const availableWidth = box.clientWidth;

    while (max - min > 0.1) {

        let mid = (min + max) / 2;

        text.style.fontSize = mid + "px";

        let dimensions = text.getBoundingClientRect();

        if (
            dimensions.height <= availableHeight &&
            dimensions.width <= availableWidth
        ) {
            best = mid;
            min = mid;
        }
        else {
            max = mid;
        }
    }

    text.style.fontSize = best + "px";

    console.log("Available height:", availableHeight);
    console.log("Actual text height:", text.getBoundingClientRect().height);
    console.log("Final font size:", best);
}

window.addEventListener("pageshow", fitbio);
window.addEventListener("resize", fitbio);