// Add JavaScript to handle button click and toggle sidebar visibility
const sidebar = document.querySelector('.sidebar');
const showSidebarBtn = document.getElementById('showSidebarBtn');

showSidebarBtn.addEventListener('click', () => {
  sidebar.classList.toggle('show');
});
