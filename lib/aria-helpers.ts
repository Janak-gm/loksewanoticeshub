export function getAriaLabel(textEn: string, textNe: string, lang: 'en' | 'ne'): string {
  return lang === 'en' ? textEn : textNe
}

export function getAriaLive(priority: 'polite' | 'assertive' = 'polite'): 'polite' | 'assertive' {
  return priority
}

export function getAriaExpanded(isOpen: boolean): boolean {
  return isOpen
}

export function getAriaPressed(isPressed: boolean): boolean {
  return isPressed
}

export function getAriaChecked(isChecked: boolean): boolean {
  return isChecked
}

export function getAriaDisabled(isDisabled: boolean): boolean {
  return isDisabled
}

export function getAriaHidden(isHidden: boolean): boolean {
  return isHidden
}

export function getLabelId(baseId: string): string {
  return `${baseId}-label`
}

export function getDescriptionId(baseId: string): string {
  return `${baseId}-description`
}

export function getErrorId(baseId: string): string {
  return `${baseId}-error`
}

export function getAriaDescribedBy(...ids: (string | undefined)[]): string | undefined {
  const validIds = ids.filter(Boolean)
  return validIds.length > 0 ? validIds.join(' ') : undefined
}
