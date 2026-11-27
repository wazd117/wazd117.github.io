
import { useState } from 'react'

import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  Badge
} from '@frutiger.js/react'

export default function App() {

  const [count, setCount] = useState(0)

  return (
    <main
      className="fj-bg-aero"
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: '24px',
        boxSizing: 'border-box'
      }}
    >

      <Card
        variant="glass"
        style={{ width: '100%', maxWidth: '480px' }}
      >

        <CardHeader>
          <CardTitle>AeroSpace</CardTitle>
          <Badge variant="nature">Online</Badge>
        </CardHeader>

        <CardContent>
          <h2>Welcome to my digital world.</h2>

          <p>
            Explore. Learn. Create.
          </p>

          <p>
            Button clicked: {count}
          </p>
        </CardContent>

        <CardFooter>
          <Button
            variant="aero"
            onClick={() => setCount(count + 1)}
          >
            Explore my world
          </Button>

          <Button
            variant="success"
            onClick={() => setCount(0)}
          >
            Reset
          </Button>
        </CardFooter>

      </Card>

    </main>
  )
}
