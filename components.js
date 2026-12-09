async function loadSiteComponents() {
  const response = await fetch("/components.html");
  if (!response.ok) {
    throw new Error(`Failed to load shared site components: ${response.status}`);
  }

  const markup = await response.text();
  const components = new DOMParser().parseFromString(markup, "text/html");
  const header = components.querySelector(".site-header");
  const footer = components.querySelector(".site-footer");
  const headerPlaceholder = document.getElementById("site-header");
  const footerPlaceholder = document.getElementById("site-footer");

  if (!header || !footer || !headerPlaceholder || !footerPlaceholder) {
    throw new Error("Shared site components or page placeholders are missing.");
  }

  headerPlaceholder.replaceWith(document.importNode(header, true));
  footerPlaceholder.replaceWith(document.importNode(footer, true));
}

loadSiteComponents().catch((error) => {
  console.error(error);
});
