import React, { useEffect, useRef, useState } from "react"
import { Highlight, themes } from "prism-react-renderer"

// Copies text to the clipboard, with a fallback for non-HTTPS pages.
async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text)
  }
  const textarea = document.createElement("textarea")
  textarea.value = text
  textarea.setAttribute("readonly", "")
  textarea.style.position = "fixed"
  textarea.style.opacity = "0"
  document.body.appendChild(textarea)
  textarea.select()
  const ok = document.execCommand("copy")
  document.body.removeChild(textarea)
  if (!ok) throw new Error("Copy failed")
}

const iconProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
}

const CopyIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="3" width="13" height="13" rx="2" />
    <path d="M16 9h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2v-3" />
  </svg>
)

const CheckIcon = () => (
  <svg {...iconProps}>
    <path d="M4 12l5 5L20 6" />
  </svg>
)

const buttonStyle = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: 4,
  border: 0,
  background: "transparent",
  color: "#e6e6e6",
  font: "14px system-ui, sans-serif",
  cursor: "pointer",
}

export default function CodeBlock({
  code,
  language = "jsx",
  wrap = language === "text", // paragraphs wrap, code scrolls sideways
  maxHeight = 400, // px
}) {
  const [status, setStatus] = useState("idle")
  const [expanded, setExpanded] = useState(false)
  const [overflows, setOverflows] = useState(false)
  const preRef = useRef(null)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  // Only offer "Show all" if the content is taller than the cap.
  // Re-checks on resize, since wrapped text gets taller on narrow screens.
  useEffect(() => {
    const check = () =>
      setOverflows(preRef.current.scrollHeight > maxHeight + 1)
    check()
    window.addEventListener("resize", check)
    return () => window.removeEventListener("resize", check)
  }, [code, wrap, maxHeight])

  const handleCopy = async () => {
    clearTimeout(timer.current)
    try {
      await copyText(code) // always the full text, even when collapsed
      setStatus("copied")
    } catch {
      setStatus("error")
    }
    timer.current = setTimeout(() => setStatus("idle"), 2000)
  }

  return (
    <div
      style={{
        margin: "1.5rem 0",
        border: "1px solid #333",
        borderRadius: 16,
        overflow: "hidden",
        background: "#1e1e1e",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "12px 20px 0",
          color: "#999",
          font: "14px system-ui, sans-serif",
        }}
      >
        <span>{language}</span>
        <button
          type="button"
          onClick={handleCopy}
          style={buttonStyle}
          aria-label="Copy to clipboard"
          title="Copy to clipboard"
        >
          {status === "copied" ? <CheckIcon /> : <CopyIcon />}
          <span aria-live="polite">
            {status === "copied" && "Copied!"}
            {status === "error" && "Copy failed"}
          </span>
        </button>
      </div>

      <Highlight theme={themes.oneDark} code={code} language={language}>
        {({ tokens, getLineProps, getTokenProps }) => (
          <pre
            ref={preRef}
            tabIndex={0}
            style={{
              margin: 0,
              padding: "12px 20px 20px",
              maxHeight: expanded ? "none" : maxHeight,
              overflow: "auto",
              color: "#e6e6e6",
              background: "transparent",
              font: "14px/1.6 ui-monospace, Menlo, Consolas, monospace",
              whiteSpace: wrap ? "pre-wrap" : "pre",
              overflowWrap: wrap ? "anywhere" : "normal",
            }}
          >
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })}>
                {line.map((token, key) => (
                  <span key={key} {...getTokenProps({ token })} />
                ))}
              </div>
            ))}
          </pre>
        )}
      </Highlight>

      {overflows && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          style={{
            ...buttonStyle,
            width: "100%",
            justifyContent: "center",
            padding: 10,
            borderTop: "1px solid #333",
          }}
        >
          {expanded ? "Show less" : "Show all"}
        </button>
      )}
    </div>
  )
}

// import React, { useEffect, useRef, useState } from "react"

// // Copies text to the clipboard, with a fallback for older browsers
// // and non-HTTPS pages (where navigator.clipboard is unavailable).
// async function copyText(text) {
//   if (navigator.clipboard && window.isSecureContext) {
//     return navigator.clipboard.writeText(text)
//   }
//   const textarea = document.createElement("textarea")
//   textarea.value = text
//   textarea.setAttribute("readonly", "")
//   textarea.style.position = "fixed"
//   textarea.style.opacity = "0"
//   document.body.appendChild(textarea)
//   textarea.select()
//   const ok = document.execCommand("copy")
//   document.body.removeChild(textarea)
//   if (!ok) throw new Error("Copy failed")
// }

// const KeyboardIcon = () => (
//   <svg
//     width="20"
//     height="20"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//     aria-hidden="true"
//   >
//     <rect x="2" y="5" width="20" height="14" rx="2" />
//     <path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M8 15h8" />
//   </svg>
// )

// const styles = {
//   wrapper: {
//     margin: "1.5rem 0",
//     borderRadius: 8,
//     overflow: "hidden",
//     background: "#1e1e2e",
//     color: "#e4e4ef",
//   },
//   header: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     padding: "0.4rem 0.75rem",
//     background: "#2a2a3c",
//     fontFamily: "system-ui, sans-serif",
//     fontSize: "0.85rem",
//   },
//   button: {
//     display: "inline-flex",
//     alignItems: "center",
//     gap: "0.4rem",
//     padding: "0.25rem 0.5rem",
//     border: "1px solid #4a4a63",
//     borderRadius: 6,
//     background: "transparent",
//     color: "inherit",
//     font: "inherit",
//     cursor: "pointer",
//   },
//   pre: {
//     margin: 0,
//     padding: "1rem",
//     overflowX: "auto",
//     background: "transparent",
//     color: "inherit",
//     fontSize: "0.9rem",
//     lineHeight: 1.6,
//   },
//   code: {
//     fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
//     whiteSpace: "pre",
//   },
// }

// export default function CodeBlock({ code, title = "JavaScript" }) {
//   const [status, setStatus] = useState("idle") // "idle" | "copied" | "error"
//   const timer = useRef(null)

//   // Clear the pending reset if the component unmounts
//   useEffect(() => () => clearTimeout(timer.current), [])

//   const handleCopy = async () => {
//     clearTimeout(timer.current)
//     try {
//       await copyText(code)
//       setStatus("copied")
//     } catch {
//       setStatus("error")
//     }
//     timer.current = setTimeout(() => setStatus("idle"), 2000)
//   }

//   const label = { idle: "Copy", copied: "Copied!", error: "Copy failed" }[status]

//   return (
//     <div style={styles.wrapper}>
//       <div style={styles.header}>
//         <span>{title}</span>
//         <button
//           type="button"
//           onClick={handleCopy}
//           style={styles.button}
//           title="Copy code to clipboard"
//         >
//           <KeyboardIcon />
//           <span aria-live="polite">{label}</span>
//         </button>
//       </div>
//       <pre style={styles.pre}>
//         <code style={styles.code}>{code}</code>
//       </pre>
//     </div>
//   )
// }
