"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"

export type ColorScheme =
  | "royal-blue-gold"
  | "navy-teal"
  | "ultra-premium"
  | "modern-clean"
  | "emerald-gold"
  | "professional"

type ColorSchemeProviderProps = {
  children: React.ReactNode
  defaultScheme?: ColorScheme
  storageKey?: string
}

type ColorSchemeProviderState = {
  colorScheme: ColorScheme
  setColorScheme: (scheme: ColorScheme) => void
}

const initialState: ColorSchemeProviderState = {
  colorScheme: "royal-blue-gold",
  setColorScheme: () => null,
}

const ColorSchemeProviderContext = createContext<ColorSchemeProviderState>(initialState)

export function ColorSchemeProvider({
  children,
  defaultScheme = "royal-blue-gold",
  storageKey = "flexoprint-color-scheme",
  ...props
}: ColorSchemeProviderProps) {
  const [colorScheme, setColorScheme] = useState<ColorScheme>(defaultScheme)

  useEffect(() => {
    const stored = localStorage.getItem(storageKey) as ColorScheme
    if (stored) {
      setColorScheme(stored)
    }
  }, [storageKey])

  useEffect(() => {
    const root = window.document.documentElement

    root.classList.remove(
      "theme-navy-teal",
      "theme-ultra-premium",
      "theme-modern-clean",
      "theme-emerald-gold",
      "theme-professional",
    )

    // Add the selected theme class (royal-blue-gold is default, no class needed)
    if (colorScheme === "navy-teal") {
      root.classList.add("theme-navy-teal")
    } else if (colorScheme === "ultra-premium") {
      root.classList.add("theme-ultra-premium")
    } else if (colorScheme === "modern-clean") {
      root.classList.add("theme-modern-clean")
    } else if (colorScheme === "emerald-gold") {
      root.classList.add("theme-emerald-gold")
    } else if (colorScheme === "professional") {
      root.classList.add("theme-professional")
    }
  }, [colorScheme])

  const value = {
    colorScheme,
    setColorScheme: (scheme: ColorScheme) => {
      localStorage.setItem(storageKey, scheme)
      setColorScheme(scheme)
    },
  }

  return (
    <ColorSchemeProviderContext.Provider {...props} value={value}>
      {children}
    </ColorSchemeProviderContext.Provider>
  )
}

export const useColorScheme = () => {
  const context = useContext(ColorSchemeProviderContext)

  if (context === undefined) throw new Error("useColorScheme must be used within a ColorSchemeProvider")

  return context
}
