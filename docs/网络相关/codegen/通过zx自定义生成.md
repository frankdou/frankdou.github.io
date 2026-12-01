```js
#!/usr/bin/env zx
const args = require("args")
const prettier = require("prettier")

args.option("input", "swagger源文件", "./swagger.json").option(
    "output",
    "输出地址",
    "./src/services/index.ts",
)

const { input, output } = args.parse(process.argv)

// 动态生成services文件
const apis = await fs.readJson(input)

const paths = apis?.paths || []
const funcs = []
const defines = Object.keys(paths)
const result = defines.reduce(
    (acc, path, idx) => {
        const target = paths[path]

        Object.keys(target).forEach((method) => {
            const getFuncName = (url) => {
                // Remove the initial slash if present
                let cleanUrl = url.startsWith("/") ? url.substring(1) : url

                // Replace dynamic parameters (anything in {}) with their name
                cleanUrl = cleanUrl.replace(
                    /{([^}]+)}/g,
                    (match, param) => param,
                )

                // Split by slashes
                const parts = cleanUrl.split("/")

                // Process each part
                return parts
                    .map((part, index) => {
                        // Handle hyphenated and underscore-separated parts
                        // Split by both hyphens and underscores
                        const segments = part.split(/[-_]/)

                        return segments
                            .map((segment, segIndex) => {
                                // If this is the first segment of the first part, keep it lowercase
                                if (index === 0 && segIndex === 0) {
                                    return segment.toLowerCase()
                                }
                                // Otherwise capitalize the first letter
                                return (
                                    segment.charAt(0).toUpperCase() +
                                    segment.slice(1).toLowerCase()
                                )
                            })
                            .join("")
                    })
                    .join("")
            }
            const funcName = getFuncName(`/${method}/${path}`)

            funcs.push(funcName)

            acc += `
            // ${target[method]?.summary}
            // ${target[method]?.externalDocs?.description ?? ""}
            export const ${funcName} = (options:any) => request({
                method: "${method}",
                url: \`${path.replace(/{/g, "${options.")}\`,
                ...options,
            })
        `

            if (idx === defines?.length - 1) {
                acc += `
                export default {
                    ${funcs.join(",")}
                }
            `
            }
        })

        return acc
    },
    `
    // 动态生成，请勿手动创建
    import request from './request'

    `,
)

const formattedResult = await prettier.format(result, {
    parser: "typescript",
    semi: false,
    // singleQuote: true,
    printWidth: 80,
    tabWidth: 4,
})

fs.writeFile(output, formattedResult, {}, function (err) {
    if (err) throw err
    console.log("services文件，生成成功")
})

```