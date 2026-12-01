基础设置
```js
import { BrowserRouter, Routes, Route, Navigate } from "react-router"
import A from "A"
import B from "B"
import C from "C"

createRoot(document.getElementById("root") as HTMLElement).render(
    <BrowserRouter>
        <Routes>
            <Route element={<Index />}>
                <Route path="a" element={<A />} />
                <Route path="b" element={<B />} />
                <Route path="c" element={<C />} />
				
				//默认路由
                <Route path="*" element={<Navigate to="/a" replace />} />
            </Route>
        </Routes>
    </BrowserRouter>
)
```

导航
```js
import { useNavigate } from "react-router"

navigate("xxx")
```

获取当前pathname
```js
const location = useLocation()
console.log(location, "location")
```