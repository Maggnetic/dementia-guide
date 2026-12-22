// Runs before the page is drawn, so saved larger text does not jump.
try {
  const size = localStorage.getItem("text-size");
  if (size) document.documentElement.dataset.textSize = size;
} catch {
  // Storage is blocked: the page keeps its normal size.
}
