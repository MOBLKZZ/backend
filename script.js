const dropdownBtns = document.querySelectorAll('.dropdown-toggle');
const themeSwitch = document.querySelector("#themeSwitch");

const saveTheme = localStorage.getItem("saveTheme");

if (saveTheme !== null) {
  themeSwitch.checked = (saveTheme === "true");
} else {
  if (window.matchMedia('(prefers-color-scheme: dark)').matches && themeSwitch) {
    themeSwitch.checked = true;
  }
}

dropdownBtns.forEach((dropdownBtn) => {
  const dropdownContainer = dropdownBtn.closest('.dropdown');
  const dropdownItems = dropdownContainer.querySelectorAll('.dropdown-item');
  
  dropdownItems.forEach(item => {
    item.addEventListener('click', function(e) {
      const inputGroups = document.querySelectorAll('.qr-input-group');
      e.preventDefault(); 
      
      dropdownItems.forEach(i => i.classList.remove('active'));
      this.classList.add('active');
      
      const selectType = item.dataset.type;
      
      inputGroups.forEach((grup) => grup.classList.add("d-none"));
      
      const targetInput = document.querySelector(`#input-${selectType}`);
      if (targetInput) targetInput.classList.remove("d-none");
      
      dropdownBtn.innerHTML = this.innerHTML;
    });
  });
});

themeSwitch.addEventListener("change", () => {
  localStorage.setItem("saveTheme", themeSwitch.checked);
});

window.addEventListener("load", () => {
  document.body.classList.remove("no-transition");
});
