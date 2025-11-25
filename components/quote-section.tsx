"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Upload, Send } from "lucide-react"

export function QuoteSection() {
  const [fileName, setFileName] = useState<string | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name)
    }
  }

  return (
    <section id="quote" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-3">Get Started</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
              Request a Quote
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Fill out the form below and our team will get back to you within 24 hours
            </p>
          </div>

          <form className="bg-card rounded-2xl p-8 lg:p-10 border border-border shadow-lg">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="John Doe" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="company">Company Name</Label>
                <Input id="company" placeholder="Your Company" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" placeholder="+91 98765 43210" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="john@company.com" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="product">Product Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select product type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="flexo">Flexo Printed Labels</SelectItem>
                    <SelectItem value="bopp">Waterproof BOPP Labels</SelectItem>
                    <SelectItem value="high-finish">High-Finish Labels</SelectItem>
                    <SelectItem value="wraparound">Wraparound Labels</SelectItem>
                    <SelectItem value="multi-layer">Multi-Layer Labels</SelectItem>
                    <SelectItem value="barcode">Barcode/Logistics Labels</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="quantity">Order Quantity</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select quantity range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5k">5,000 - 10,000</SelectItem>
                    <SelectItem value="10k">10,000 - 50,000</SelectItem>
                    <SelectItem value="50k">50,000 - 100,000</SelectItem>
                    <SelectItem value="100k">100,000 - 500,000</SelectItem>
                    <SelectItem value="500k">500,000+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="sm:col-span-2 space-y-2">
                <Label>Upload Artwork (Optional)</Label>
                <div className="relative">
                  <input
                    type="file"
                    id="artwork"
                    className="sr-only"
                    accept=".pdf,.ai,.eps,.jpg,.png"
                    onChange={handleFileChange}
                  />
                  <label
                    htmlFor="artwork"
                    className="flex items-center justify-center gap-3 w-full h-32 border-2 border-dashed border-border rounded-xl cursor-pointer hover:border-accent/50 hover:bg-secondary/50 transition-colors"
                  >
                    <Upload className="w-6 h-6 text-muted-foreground" />
                    <div className="text-center">
                      {fileName ? (
                        <p className="text-sm font-medium text-foreground">{fileName}</p>
                      ) : (
                        <>
                          <p className="text-sm font-medium text-foreground">Click to upload or drag and drop</p>
                          <p className="text-xs text-muted-foreground mt-1">PDF, AI, EPS, JPG, PNG (max 10MB)</p>
                        </>
                      )}
                    </div>
                  </label>
                </div>
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full mt-8 bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
            >
              Submit Request
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
