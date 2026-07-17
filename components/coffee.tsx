// Source - https://stackoverflow.com/a/67671946
// Posted by theshubhagrwl
// Retrieved 2026-04-20, License - CC BY-SA 4.0

export default function Coffee() {
  return (
    <a
      className="buyButton"
      target="_blank"
      href="https://www.buymeacoffee.com/quarlesh"
    >
      <img
        className="coffeeImage"
        src="https://cdn.buymeacoffee.com/buttons/bmc-new-btn-logo.svg"
        alt="Buy me a coffee"
      />
      <span className="coffeeButtonText">Buy me a coffee</span>
    </a>
  );
}
