import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 p-8">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>液态玻璃 · Liquid Glass</CardTitle>
          <CardDescription>
            Vite + React + Tailwind CSS + shadcn/ui
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            这是一个用 shadcn/ui 组件搭建的示例卡片。原来的纯 HTML/CSS 液态玻璃演示保留在{' '}
            <code className="rounded bg-muted px-1 py-0.5">legacy/liquid-glass.html</code>。
          </p>
        </CardContent>
        <CardFooter className="flex gap-2">
          <Button onClick={() => setCount((c) => c + 1)}>
            Count is {count}
          </Button>
          <Button variant="outline" onClick={() => setCount(0)}>
            Reset
          </Button>
        </CardFooter>
      </Card>
    </main>
  )
}

export default App
