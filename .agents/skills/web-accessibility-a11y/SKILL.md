---
name: web-accessibility-a11y
description: "Rules, checklists, and implementation patterns for Web Accessibility (WCAG 2.2 Level AA compliance), screen reader support, keyboard navigation, ARIA roles, focus management, color contrast, and inclusive public service design. Use this skill when building or auditing web interfaces for accessibility."
---

# Web Accessibility (A11y) & Inclusive Design Skill

Engineering guidelines for ensuring public-service-grade digital accessibility in compliance with **WCAG 2.2 Level AA**.

## 1. Golden Rules of Accessibility

1. **Semantic HTML Over ARIA**: Always prefer native elements (`<button>`, `<a>`, `<nav>`, `<main>`, `<dialog>`, `<label>`, `<input>`) over `<div onClick=...>` with ARIA attributes.
2. **Every Interactive Element Must Be Keyboard Accessible**:
   - Focusable via `Tab` / `Shift+Tab`.
   - Actionable via `Enter` and/or `Space`.
   - Modals and drawers must close on `Escape`.
   - Never suppress outline (`outline: none`) without providing an explicit, highly visible custom focus ring (`focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`).
3. **Contrast Ratio Standards (WCAG AA)**:
   - Regular body text (< 18pt or < 14pt bold): minimum **4.5:1** contrast ratio against background.
   - Large text (>= 18pt or >= 14pt bold): minimum **3:1** contrast ratio.
   - Interactive UI components & graphical borders: minimum **3:1** contrast ratio.
   - Do NOT rely on color alone to convey state or validation errors (combine color with icons and descriptive text).

## 2. Forms & User Inputs
- **Explicit Labels**:
  Every `<input>`, `<select>`, and `<textarea>` must have an associated `<label>` with matching `htmlFor` and `id`:
  ```tsx
  <div className="space-y-1">
    <label htmlFor="user-email" className="text-sm font-semibold text-foreground">
      Alamat Email <span className="text-destructive" aria-hidden="true">*</span>
      <span className="sr-only">(wajib diisi)</span>
    </label>
    <input
      id="user-email"
      type="email"
      required
      aria-describedby={error ? "email-error" : "email-hint"}
      aria-invalid={!!error}
      className="..."
    />
    {hint && <p id="email-hint" className="text-xs text-muted-foreground">{hint}</p>}
    {error && <p id="email-error" className="text-xs text-destructive font-medium" role="alert">{error}</p>}
  </div>
  ```
- **Live Regions for Dynamic Feedback**:
  Use `aria-live="polite"` for non-critical status updates, and `role="alert"` (`aria-live="assertive"`) for critical form errors.

## 3. Modals & Dialogs
- **Focus Trapping**: When a modal or dialog opens, keyboard focus must be trapped inside the modal.
- **Background inert**: Background content must be marked with `inert` or `aria-hidden="true"`.
- **Return Focus**: Upon closing, focus must return to the trigger element that opened the dialog.
- Prefer native HTML `<dialog>` with `dialogRef.showModal()`, or well-tested accessible primitives (Radix UI, Headless UI).

## 4. Screen Readers & Icons
- **Icon Buttons**:
  Buttons with only an SVG/icon MUST include an accessible label:
  ```tsx
  <button type="button" aria-label="Tutup jendela navigasi" className="...">
    <X className="w-5 h-5" aria-hidden="true" />
  </button>
  ```
- **Decorative Images & Icons**:
  Always add `aria-hidden="true"` to decorative icons, or `alt=""` to purely decorative images.
- **Skip Links**:
  Provide a skip link at the top of the page allowing keyboard users to jump directly to the main content:
  ```tsx
  <a
    href="#main-content"
    className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:shadow-lg"
  >
    Lewati ke Konten Utama
  </a>
  ```

## 5. Touch Targets & Responsive Scaling
- Minimum interactive touch target: **44x44px** (or 48x48px for primary mobile targets).
- Ensure pages can be zoomed up to 200% without horizontal scrolling or breaking layouts (`meta name="viewport"` must never have `user-scalable=no` or `maximum-scale=1.0`).
