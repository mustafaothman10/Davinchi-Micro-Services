// ESM
import Fastify from 'fastify'

const fastify = Fastify({
  logger: true
})

fastify.get('/', async (request, reply) => {
  reply.send("Main Department Endpoints Works")
})

/**
 * Run the server!
 */
const start = async () => {
  try {
    await fastify.listen({ port: 8001 })
    console.log("Main Departement server running on Port : 8001")
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}
start()