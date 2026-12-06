export function initQuizModal() {
  const btnOpenModal = document.getElementById("btn-open-modal");
  const btnCloseModal = document.getElementById("btn-close-modal");
  const dialog = document.getElementById("quiz-dialog");

  btnOpenModal.addEventListener("click", () => dialog.showModal())
  btnCloseModal.addEventListener("click", () => dialog.close())
}