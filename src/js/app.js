import { initNavigation } from "./navigation.js";
import { initTheme } from "./theme.js";
import { initDialog } from "./dialog.js";
import { initSelectTrigger } from "./selects/selectBudget.js";

initNavigation();
initTheme();

const dialog = initDialog();

initSelectTrigger(dialog.openDialog);