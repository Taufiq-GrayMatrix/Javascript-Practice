require("dotenv").config({ quiet: true });            // 1
const express = require("express");
const { z } = require("zod");

const envSchema = z.object({                          // 2
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.url("DATABASE_URL must be a valid URL"),
  JWT_SECRET: z.string().min(10, "JWT_SECRET must be at least 10 characters"),
});

const result = envSchema.safeParse(process.env);      // 3

if (!result.success) {
  console.error("Invalid environment variables:");
  result.error.issues.forEach((issue) => {
    console.error("-", issue.path[0], ":", issue.message);   // 4
  });
  process.exit(1);                                     // 5
}

const env = result.data;                               // 6

const app = express();

app.get("/", (req, res) => {
  res.json({ port: env.PORT, typeOfPort: typeof env.PORT });
});

app.listen(env.PORT, () => {
  console.log(`Server running on http://localhost:${env.PORT}`);
});
