import { Request } from './../../../../node_modules/.pnpm/@types+express-serve-static-core@5.1.3/node_modules/@types/express-serve-static-core/index.d';
import { serve } from '@hono/node-server'
import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.text("Payment Endpoints Works")
})


serve({
  fetch: app.fetch,
  port: 8002
}, (info) => {
  console.log("Payment server running on Port : 8002")
})
