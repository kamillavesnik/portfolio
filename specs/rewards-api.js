function openLinkedSection() {
  const section = document.getElementById(location.hash.slice(1));
  if (section instanceof HTMLDetailsElement) {
    section.open = true;
    section.scrollIntoView();
  }
}

window.addEventListener('hashchange', openLinkedSection);
openLinkedSection();
