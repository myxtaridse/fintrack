export const initDialog = () => {
  const dialog = document.getElementById("dialog");
  const btnCloseModal = document.getElementById("btn-close-modal");
  const content = document.getElementById("dialog-content");

  const openDialog = (templateId) => {
    const template = document.getElementById(templateId);

    if (!template) return;

    content.replaceChildren(template.content.cloneNode(true));
    dialog.showModal();
  };

  btnCloseModal.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  dialog.addEventListener("close", () => {
    content.replaceChildren();
  });

  return { openDialog };
};