setState
```ts
import { Dispatch, SetStateAction } from "react"

export interface ItemProps {
	...
    setState?: Dispatch<SetStateAction<String[]>>
}
```

forwardRef
```ts
// forwardRef<引用类型, 组件Props类型>
forwardRef<HTMLCanvasElement, PDFViewerProps>((props, ref) => { ... })
```


map
```ts
import type { ElementType } from "react"

type Mappping = Record<string, ElementType | null>

const mappping:Mappping = {
    "beer": Beer,
}
```