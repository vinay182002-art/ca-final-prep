export function triggerHaptic(type: "light" | "medium" | "heavy" = "light") {
  if (typeof window === "undefined") return;

  const enabled = localStorage.getItem("haptics-enabled");
  if (enabled === "false") return;

  if ("vibrate" in navigator) {
    switch (type) {
      case "light":
        navigator.vibrate(10);
        break;
      case "medium":
        navigator.vibrate(20);
        break;
      case "heavy":
        navigator.vibrate([30, 20, 30]);
        break;
    }
  }
}
