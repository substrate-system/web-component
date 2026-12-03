export type Attrs = Record<
    string,
    undefined|null|string|number|boolean|(string|number)[]
>

const ESCAPES:Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
}

/**
 * Escape `&`, `<`, `>`, `"` and `'` so a string is safe to put in HTML
 * text content or in a quoted attribute value.
 *
 * @param value The string to escape.
 * @returns {string} The escaped string.
 */
export function escapeHtml (value:string):string {
    return String(value).replace(/[&<>"']/g, ch => ESCAPES[ch])
}

/**
 * Transform an object into an HTML attributes string. The object should be
 * like `{ attributeName: value }`.
 *
 * Values are escaped with `escapeHtml`, so pass raw, unescaped values.
 * `true` produces a bare attribute. `false`, `null`, `undefined` and `''`
 * omit the attribute. Other values, including `0`, are kept. Array items
 * are escaped, then joined with spaces.
 *
 * @param attrs An object for the attributes.
 * @returns {string} A string suitable for use as HTML attributes.
 */
export function toAttributes (attrs:Attrs):string {
    const parts:string[] = []

    for (const k of Object.keys(attrs)) {
        const value = attrs[k]
        if (value === null || value === undefined) continue
        if (value === false || value === '') continue

        if (value === true) {
            parts.push(k)
            continue
        }

        const str = Array.isArray(value) ?
            value.map(v => escapeHtml(String(v))).join(' ') :
            escapeHtml(String(value))

        parts.push(`${k}="${str}"`)
    }

    return parts.join(' ')
}
