"use client"

import { Palette } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useColorScheme, type ColorScheme } from "@/components/color-scheme-provider"

const colorSchemes: { value: ColorScheme; label: string; colors: string[] }[] = [
  {
    value: "royal-blue-gold",
    label: "Royal Blue & Gold",
    colors: ["#1A4DFF", "#0A1A33", "#D4AF37"],
  },
  {
    value: "navy-teal",
    label: "Navy, Teal & Silver",
    colors: ["#0E1F33", "#2AA6B6", "#C3C7D0"],
  },
  {
    value: "ultra-premium",
    label: "Black & Champagne",
    colors: ["#000000", "#FFFFFF", "#E6C88F"],
  },
  {
    value: "modern-clean",
    label: "Indigo & Sky Blue",
    colors: ["#3A34FF", "#7EC8FF", "#F5A623"],
  },
  {
    value: "emerald-gold",
    label: "Emerald & Gold",
    colors: ["#007F5F", "#0D0D0D", "#C6A667"],
  },
  {
    value: "professional",
    label: "Slate & Copper",
    colors: ["#3D4654", "#5A6170", "#C87941"],
  },
]

export function ColorSchemeSelector() {
  const { colorScheme, setColorScheme } = useColorScheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-9 w-9">
          <Palette className="h-4 w-4" />
          <span className="sr-only">Select color scheme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        {colorSchemes.map((scheme) => (
          <DropdownMenuItem
            key={scheme.value}
            onClick={() => setColorScheme(scheme.value)}
            className="flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {scheme.colors.map((color, i) => (
                  <div
                    key={i}
                    className="w-4 h-4 rounded-full border border-border"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <span className="text-sm">{scheme.label}</span>
            </div>
            {colorScheme === scheme.value && <div className="w-2 h-2 rounded-full bg-primary" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
