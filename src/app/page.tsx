"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export default function StructuredProgrammingPage() {
  // Yeh code type hoga (sirf dikhane ke liye)
  const codeSnippet = `
function showProfile() {
  console.log("Name: Ali -Ahmad");
  console.log("Country: Pakistan");
  console.log("Message: Hello World!");
  console.log("Image: profile");
}

showProfile();
`

  // Typing animation ke liye state
  const [displayedCode, setDisplayedCode] = useState("")
  const [output, setOutput] = useState<{ type: "text" | "image"; value: string }[]>([])

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      setDisplayedCode(codeSnippet.slice(0, i))
      i++
      if (i > codeSnippet.length) {
        clearInterval(interval)
        runCode() // jab pura code type ho jaye to run kare
      }
    }, 40)

    return () => clearInterval(interval)
  }, [])

  // "Fake console" output
  const runCode = () => {
    const logs: { type: "text" | "image"; value: string }[] = []
    const fakeConsole = {
      log: (msg: string) => {
        if (msg.startsWith("Image:")) {
          logs.push({ type: "image", value: "/ali.jpg" }) // 👈 apna image yaha rakho (public/ali.jpg)
        } else {
          logs.push({ type: "text", value: msg })
        }
      },
    }

    try {
      const func = new Function("console", codeSnippet)
      func(fakeConsole)
      setOutput(logs)
    } catch (err) {
      setOutput([{ type: "text", value: "Error: " + String(err) }])
    }
  }

  return (
    <main className="min-h-screen bg-gray-900 text-green-400 font-mono flex flex-col lg:flex-row p-4 gap-4">
      {/* Code Area */}
      <div className="flex-1 bg-black/80 rounded-lg p-4 shadow-lg overflow-auto">
        <h2 className="text-yellow-400 mb-2">// Code</h2>
        <pre>{displayedCode}</pre>
      </div>

      {/* Output Area */}
      <div className="flex-1 bg-black/80 rounded-lg p-4 shadow-lg overflow-auto">
        <h2 className="text-blue-400 mb-2">// Output</h2>
        {output.map((item, i) =>
          item.type === "text" ? (
            <pre key={i}>{item.value}</pre>
          ) : (
            <div key={i} className="my-2">
              <Image
                src={item.value}
                alt="Profile"
                width={200}
                height={200}
                className="rounded-lg border border-green-400"
              />
            </div>
          )
        )}
      </div>
    </main>
  )
}
