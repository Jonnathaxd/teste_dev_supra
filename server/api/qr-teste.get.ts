export default defineEventHandler((event) => {
  const query = getQuery(event)
// testei pra ver como o server funciona...
console.log(query)
  return {
    message: 'QR API funcionando',
    query
  }
})