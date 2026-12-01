```javascript
import { ref, reactive, onMounted, onUnmounted, defineComponent } from "vue";
import sourceMap from "source-map";
import * as monaco from "monaco-editor";
import editorWorker from "monaco-editor/esm/vs/editor/editor.worker?worker";
import jsonWorker from "monaco-editor/esm/vs/language/json/json.worker?worker";
import cssWorker from "monaco-editor/esm/vs/language/css/css.worker?worker";
import htmlWorker from "monaco-editor/esm/vs/language/html/html.worker?worker";
import tsWorker from "monaco-editor/esm/vs/language/typescript/ts.worker?worker";

let editor;

// @ts-ignore
self.MonacoEnvironment = {
  getWorker(_: any, label: string) {
    if (label === "json") {
      return new jsonWorker();
    }
    if (label === "css" || label === "scss" || label === "less") {
      return new cssWorker();
    }
    if (label === "html" || label === "handlebars" || label === "razor") {
      return new htmlWorker();
    }
    if (label === "typescript" || label === "javascript") {
      return new tsWorker();
    }
    return new editorWorker();
  },
};

// @ts-ignore
sourceMap.SourceMapConsumer.initialize({
  "lib/mappings.wasm": "/mappings.wasm",
});

export default defineComponent({
  name: "App",
  setup() {
    const contents = ref();
    const rowNumber = ref(1);
    const colNumber = ref(570);

    onMounted(() => {
      editor = monaco.editor.create(code, {
        value: '',
        language: "javascript",
      });
    });

    onUnmounted(() => {
      editor.dispose();
    });

    
    return { contents, rowNumber, colNumber };
  },
  methods: {
    async convert() {
      const consumer = await new sourceMap.SourceMapConsumer(this.contents);
      const results = consumer.originalPositionFor({
        line: this.rowNumber,
        column: this.colNumber,
      });
      const codes = consumer.sourceContentFor(results.source);
			
      // set value
      editor.setValue(codes);

      // scroll to line
      editor.revealLine(results.line + 10);

      // highlight
      editor.deltaDecorations(editor.getModel().getAllDecorations(), [
        {
          range: new monaco.Range(
            results.line,
            results.column,
            results.line,
            results.column
          ),
          options: {
            isWholeLine: true,
            className: "highlight",
            marginClassName: "highlight",
          },
        },
      ]);
    },
  },
});

```

refs:

https://github.com/joeyguo/noerror

https://github.com/joeyguo/js-beautify-sourcemap

https://github.com/hucheng91/fe-error-sourcemap