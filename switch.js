let light_mode = true;
function toggleStylesheet() {
    var stylesheet = document.getElementById("themeStylesheet");
    if(light_mode = true){
        light_mode = false;
    } else {
        light_mode = true;
    }
    if (stylesheet.href.includes("styles.css")) {
        stylesheet.href = "styles-dark.css";
    } else {
        stylesheet.href = "styles.css";
    }
}