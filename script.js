window.addEventListener("scroll", function() {
  var menuBar = document.querySelector(".menu-bar");
  if (window.scrollY > 200) {
    menuBar.classList.add("show");
  } else {
    menuBar.classList.remove("show");
  }
});

var prevScrollpos = window.pageYOffset;
    window.onscroll = function() {
      var currentScrollPos = window.pageYOffset;
      if (prevScrollpos > currentScrollPos) {
        // Scrolling up
        document.querySelector('.menu-bar').classList.add('show');
      } else {
        // Scrolling down
        document.querySelector('.menu-bar').classList.remove('show');
      }
      prevScrollpos = currentScrollPos;
    };