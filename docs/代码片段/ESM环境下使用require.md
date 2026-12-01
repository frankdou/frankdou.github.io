```ts
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

let app;
try {
    app = require('electron/main').app;
} catch {
    app = null;
}
```