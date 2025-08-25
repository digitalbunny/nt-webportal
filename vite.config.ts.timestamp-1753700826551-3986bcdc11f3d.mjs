// vite.config.ts
import { defineConfig } from "file:///Users/rickychalz/Documents/Projects/iPFSoftwares/Notify%20Africa/notify-web-portal/node_modules/.pnpm/vite@5.4.16_@types+node@20.17.30_lightningcss@1.30.1/node_modules/vite/dist/node/index.js";
import { reactRouter } from "file:///Users/rickychalz/Documents/Projects/iPFSoftwares/Notify%20Africa/notify-web-portal/node_modules/.pnpm/@react-router+dev@7.6.1_@react-router+serve@7.6.1_react-router@7.6.1_react-dom@19.1.0_r_6f67864846e71e5b27d632a41018a930/node_modules/@react-router/dev/dist/vite.js";
import tailwindcss from "file:///Users/rickychalz/Documents/Projects/iPFSoftwares/Notify%20Africa/notify-web-portal/node_modules/.pnpm/@tailwindcss+vite@4.1.1_vite@5.4.16_@types+node@20.17.30_lightningcss@1.30.1_/node_modules/@tailwindcss/vite/dist/index.mjs";
import tsconfigPaths from "file:///Users/rickychalz/Documents/Projects/iPFSoftwares/Notify%20Africa/notify-web-portal/node_modules/.pnpm/vite-tsconfig-paths@5.1.4_typescript@5.8.2_vite@5.4.16_@types+node@20.17.30_lightningcss@1.30.1_/node_modules/vite-tsconfig-paths/dist/index.js";
var vite_config_default = defineConfig({
  plugins: [reactRouter(), tailwindcss(), tsconfigPaths()],
  server: {
    allowedHosts: [
      ".ngrok-free.app"
      // Allows any ngrok subdomain. This is the simplest option.
      // Or, if you have a specific ngrok subdomain, you can list it directly:
      // 'YOUR_NGROK_SUBDOMAIN.ngrok-free.app',
    ],
    // Add this section for ngrok
    hmr: {
      // Configure HMR to work with ngrok's secure websocket
      clientPort: 443,
      // Ngrok uses standard HTTPS port for its tunnels
      host: "YOUR_NGROK_SUBDOMAIN.ngrok-free.app",
      // Replace with your actual ngrok URL
      protocol: "wss"
    },
    host: "0.0.0.0",
    // This makes Vite listen on all network interfaces
    port: 3e3
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvVXNlcnMvcmlja3ljaGFsei9Eb2N1bWVudHMvUHJvamVjdHMvaVBGU29mdHdhcmVzL05vdGlmeSBBZnJpY2Evbm90aWZ5LXdlYi1wb3J0YWxcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIi9Vc2Vycy9yaWNreWNoYWx6L0RvY3VtZW50cy9Qcm9qZWN0cy9pUEZTb2Z0d2FyZXMvTm90aWZ5IEFmcmljYS9ub3RpZnktd2ViLXBvcnRhbC92aXRlLmNvbmZpZy50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vVXNlcnMvcmlja3ljaGFsei9Eb2N1bWVudHMvUHJvamVjdHMvaVBGU29mdHdhcmVzL05vdGlmeSUyMEFmcmljYS9ub3RpZnktd2ViLXBvcnRhbC92aXRlLmNvbmZpZy50c1wiO2ltcG9ydCB7IGRlZmluZUNvbmZpZyB9IGZyb20gXCJ2aXRlXCI7XG5pbXBvcnQgeyByZWFjdFJvdXRlciB9IGZyb20gXCJAcmVhY3Qtcm91dGVyL2Rldi92aXRlXCI7XG5pbXBvcnQgdGFpbHdpbmRjc3MgZnJvbSBcIkB0YWlsd2luZGNzcy92aXRlXCI7XG5pbXBvcnQgdHNjb25maWdQYXRocyBmcm9tIFwidml0ZS10c2NvbmZpZy1wYXRoc1wiO1xuXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoe1xuICAgIHBsdWdpbnM6IFtyZWFjdFJvdXRlcigpLCB0YWlsd2luZGNzcygpLCB0c2NvbmZpZ1BhdGhzKCldLFxuICAgIHNlcnZlcjoge1xuICAgICAgICBhbGxvd2VkSG9zdHM6IFtcbiAgICAgICAgICAgICcubmdyb2stZnJlZS5hcHAnLCAvLyBBbGxvd3MgYW55IG5ncm9rIHN1YmRvbWFpbi4gVGhpcyBpcyB0aGUgc2ltcGxlc3Qgb3B0aW9uLlxuICAgICAgICAgICAgLy8gT3IsIGlmIHlvdSBoYXZlIGEgc3BlY2lmaWMgbmdyb2sgc3ViZG9tYWluLCB5b3UgY2FuIGxpc3QgaXQgZGlyZWN0bHk6XG4gICAgICAgICAgICAvLyAnWU9VUl9OR1JPS19TVUJET01BSU4ubmdyb2stZnJlZS5hcHAnLFxuICAgICAgICBdLFxuICAgICAgICAvLyBBZGQgdGhpcyBzZWN0aW9uIGZvciBuZ3Jva1xuICAgICAgICBobXI6IHtcbiAgICAgICAgICAgIC8vIENvbmZpZ3VyZSBITVIgdG8gd29yayB3aXRoIG5ncm9rJ3Mgc2VjdXJlIHdlYnNvY2tldFxuICAgICAgICAgICAgY2xpZW50UG9ydDogNDQzLCAvLyBOZ3JvayB1c2VzIHN0YW5kYXJkIEhUVFBTIHBvcnQgZm9yIGl0cyB0dW5uZWxzXG4gICAgICAgICAgICBob3N0OiAnWU9VUl9OR1JPS19TVUJET01BSU4ubmdyb2stZnJlZS5hcHAnLCAvLyBSZXBsYWNlIHdpdGggeW91ciBhY3R1YWwgbmdyb2sgVVJMXG4gICAgICAgICAgICBwcm90b2NvbDogJ3dzcycsXG4gICAgICAgIH0sXG4gICAgICAgIGhvc3Q6ICcwLjAuMC4wJywgLy8gVGhpcyBtYWtlcyBWaXRlIGxpc3RlbiBvbiBhbGwgbmV0d29yayBpbnRlcmZhY2VzXG4gICAgICAgIHBvcnQ6IDMwMDAsXG4gICAgfSxcbn0pOyJdLAogICJtYXBwaW5ncyI6ICI7QUFBdWEsU0FBUyxvQkFBb0I7QUFDcGMsU0FBUyxtQkFBbUI7QUFDNUIsT0FBTyxpQkFBaUI7QUFDeEIsT0FBTyxtQkFBbUI7QUFFMUIsSUFBTyxzQkFBUSxhQUFhO0FBQUEsRUFDeEIsU0FBUyxDQUFDLFlBQVksR0FBRyxZQUFZLEdBQUcsY0FBYyxDQUFDO0FBQUEsRUFDdkQsUUFBUTtBQUFBLElBQ0osY0FBYztBQUFBLE1BQ1Y7QUFBQTtBQUFBO0FBQUE7QUFBQSxJQUdKO0FBQUE7QUFBQSxJQUVBLEtBQUs7QUFBQTtBQUFBLE1BRUQsWUFBWTtBQUFBO0FBQUEsTUFDWixNQUFNO0FBQUE7QUFBQSxNQUNOLFVBQVU7QUFBQSxJQUNkO0FBQUEsSUFDQSxNQUFNO0FBQUE7QUFBQSxJQUNOLE1BQU07QUFBQSxFQUNWO0FBQ0osQ0FBQzsiLAogICJuYW1lcyI6IFtdCn0K
