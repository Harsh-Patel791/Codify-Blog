function openSidebar() {
    document.getElementById("sidebar").style.left = "0";
    document.querySelector(".content").style.marginLeft = "250px";
    document.querySelector(".open-btn").style.display = "none";
    document.querySelector(".close-btn").style.display = "block";
  }
  
  function closeSidebar() {
    document.getElementById("sidebar").style.left = "-250px";
    document.querySelector(".content").style.marginLeft = "0";
    document.querySelector(".open-btn").style.display = "block";
    document.querySelector(".close-btn").style.display = "none";
  }
  




