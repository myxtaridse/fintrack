export const initSelectTrigger = (openDialog) => {
  const selectTrigger = document.getElementById("budget-select-trigger");
  const selectDesktop = document.getElementById("budget-select-panel");

  if (!selectTrigger || !selectDesktop) return;

  const mobile = window.matchMedia("(max-width: 767px)");

  selectTrigger.addEventListener("click", () => {
    if (mobile.matches) {
      openDialog("budget-select-dialog-template");
      return;
    }

    selectDesktop.classList.toggle("hidden");
  });
};


