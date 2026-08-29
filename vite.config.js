import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// If you rename the GitHub repo, update `base` below to match:
// it must be "/your-repo-name/" for a project page.
export default defineConfig({
  plugins: [react()],
  base: "/manawalea-client-tracker/",
});
