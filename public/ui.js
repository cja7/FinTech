function icon(name, className = "") {
  return `<svg class="icon ${className}" aria-hidden="true"><use href="./assets/icons.svg#${name}"></use></svg>`;
}
function ring(value, total, label) {
  const fraction = Math.max(0, Math.min(100, value / total * 100));
  return `<span class="ring" role="img" aria-label="${label}">
    <svg viewBox="0 0 100 100" aria-hidden="true"><circle class="ring-track" cx="50" cy="50" r="42"/>
    <circle class="ring-ink" cx="50" cy="50" r="42" pathLength="100" stroke-dasharray="${fraction} 100" opacity="${value ? 1 : 0}" transform="rotate(-90 50 50)"/></svg>
    <span aria-hidden="true"><b>${value}</b><small>/${total}</small></span>
  </span>`;
}

export { icon, ring };
