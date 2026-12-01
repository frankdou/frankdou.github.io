```js
import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'
// swc
import react from '@vitejs/plugin-react-swc'

// tailwindcss
import tailwindcss from '@tailwindcss/vite'

// markdown
import { plugin as markdown } from "vite-plugin-markdown";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), markdown({ mode: 'markdown'})],
})
```


