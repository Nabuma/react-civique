// Texte coréen affiché sous la version française, en plus petit.
function Ko({ children, size = 'text-xs', className = '' }) {
  if (!children) return null
  return <span lang="ko" className={`block leading-snug opacity-80 ${size} ${className}`}>{children}</span>
}

export default Ko
