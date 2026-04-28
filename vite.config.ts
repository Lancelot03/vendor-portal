// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// export default defineConfig({
//   plugins: [react()],

//   server: {
//     proxy: {
//       '/sap': {
//         target: 'https://npsap01.namdhariseeds.com:44310',
//         changeOrigin: true,
//         secure: false
//       }
//     }
//   }
// })

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import type { Plugin, ViteDevServer } from "vite";

function anthropicProxyPlugin(): Plugin {
  return {
    name: "anthropic-proxy",
    configureServer(server: ViteDevServer) {
      server.middlewares.use("/api/chat", async (req: any, res: any) => {
        if (req.method !== "POST") {
          res.statusCode = 405;
          res.end("Method not allowed");
          return;
        }

        const chunks: Buffer[] = [];
        for await (const chunk of req) chunks.push(chunk as Buffer);
        const body = Buffer.concat(chunks).toString();

        const apiKey = process.env.ANTHROPIC_API_KEY;
        if (!apiKey) {
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: "ANTHROPIC_API_KEY is not set in .env" }));
          return;
        }

        try {
          const upstream = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-api-key": apiKey,
              "anthropic-version": "2023-06-01",
            },
            body,
          });

          const data = await upstream.json();
          res.statusCode = upstream.status;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify(data));
        } catch (err) {
          res.statusCode = 502;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: "Failed to reach Anthropic API" }));
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), anthropicProxyPlugin()],
  server: {
    proxy: {
      "/sap": {
        target: "https://npsap01.namdhariseeds.com:44310",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});