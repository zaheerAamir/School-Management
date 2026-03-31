import express from "express"
import routes from "./src/route.js";

const PORT = 8080;

const app = express()

app.use(express.json())

app.listen(PORT, () => {
  routes(app)
  console.log(`Server running on port: ${PORT}`)
})
