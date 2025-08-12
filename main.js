var aboutPage = document.getElementById("aboutme");
var home = document.getElementById("home");
var headerNav = document.getElementById("mainMenu");

function scrollingto(t) {
  for (let i = 0; i < headerNav.children.length; i++) {
    if (headerNav.children[i].classList.contains("active"))
      headerNav.children[i].classList.remove("active");
  }
  console.log(t);
  t.classList.add("active");
}
function goto(e) {
  for (let i = 0; i < headerNav.children.length; i++) {
    if (headerNav.children[i].classList.contains("active"))
      headerNav.children[i].classList.remove("active");
  }

  e.target.classList.add("active");
  console.log(e.target);
}
window.onscroll = function () {
  console.log(window.scrollY);
  if (window.scrollY < 525) scrollingto(home);
  if (window.scrollY >= 525) {
    scrollingto(aboutPage);
    console.log("about");
  }
};
