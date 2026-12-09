import React from 'react'
import { createRoot } from 'react-dom/client'
import { Button } from '../src/components/button'
import { Badge } from '../src/components/badge'
import { Card, CardContent, CardHeader, CardTitle } from '../src/components/card'
import './app.css'

function Demo() {
  return (
    <div className="dark min-h-screen bg-background p-8 text-foreground">
      <div className="mx-auto max-w-2xl space-y-6">
        <h1 className="text-2xl font-bold">@excelify/ui — render proof</h1>
        <p className="text-muted-foreground">
          These are the shared components, compiled from the package into a plain Vite app.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="secondary">Secondary</Button>
          <Button size="sm">Small</Button>
          <Button variant="destructive">Destructive</Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Card from the package</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Tokens resolve:</span>
            <Badge>badge</Badge>
            <span className="size-4 rounded-sm bg-brand" />
            <span className="size-4 rounded-sm bg-brand-ink" />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<Demo />)
