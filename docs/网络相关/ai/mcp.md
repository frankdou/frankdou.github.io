传统的 LLM 主要依赖于预训练数据和用户输入的上下文，功能局限于生成文本或回答问题。

而 MCP 的出现，相当于给这些模型增加了一个“外部接口”，让它们可以动态访问和管理外部资源，从而从单纯的对话工具转变为能够执行复杂任务的“智能代理”。

它让开发者可以轻松地将 LLM 连接到数据库、文件系统、API、搜索引擎，甚至是物理设备，而无需为每种工具重新设计模型。

通俗来讲，一定程度上可以理解为自然语言 +  微服务（或小程序）。

具体流程
1. 意图识别与任务分解
	1. 用户输入一个请求，模型通过自然语言理解，判断这是一个需要执行动作的任务，而不仅仅是回答问题
	2. 模型将任务分解为多个步骤
2. 通过 MCP 请求外部资源
	1. 模型根据任务需求，通过 MCP 调用合适的外部工具或服务
	2. 同时根据输入的请求或者MCP配置，将参数传入外部工具或服务
3. 执行动作并验证
	1. 外部系统根据请求完成任务
	2. 模型可能会检查执行结果是否符合预期
	3. 如果执行失败，模型通过 MCP 接收错误信息，试调整策略或通知用户
4. 生成反馈
	1. 模型将执行结果整合成自然语言反馈

例如，输入“安排明天上午 10 点的会议”，模型会：
- 理解时间和意图
- 通过 MCP 调用日历工具创建事件
- 执行动作后，模型可以处理外部反馈，动态调整行为。比如，如果日历工具返回“时间冲突”，模型可能建议其他时间

mcp server示例
- resource
	- 通常指的是数据或信息
- tools
	- 用来执行特定任务的功能或服务
```typescript
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js"
import { z } from "zod"

const NWS_API_BASE = "https://api.weather.gov"
const USER_AGENT = "weather-app/1.0"

// 创建mcp server实例
const server = new McpServer({
    name: "weather",
    version: "1.0.0",
    capabilities: {
        resources: {},
        tools: {},
    },
})

// 天气接口调用
async function makeNWSRequest<T>(url: string): Promise<T | null> {
    const headers = {
        "User-Agent": USER_AGENT,
        Accept: "application/geo+json",
    }

    try {
        const response = await fetch(url, { headers })
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
        }
        return (await response.json()) as T
    } catch (error) {
        console.error("Error making NWS request:", error)
        return null
    }
}

interface AlertFeature {
    properties: {
        event?: string
        areaDesc?: string
        severity?: string
        status?: string
        headline?: string
    }
}

// 天气预警数据格式化
function formatAlert(feature: AlertFeature): string {
    const props = feature.properties
    return [
        `Event: ${props.event || "Unknown"}`,
        `Area: ${props.areaDesc || "Unknown"}`,
        `Severity: ${props.severity || "Unknown"}`,
        `Status: ${props.status || "Unknown"}`,
        `Headline: ${props.headline || "No headline"}`,
        "---",
    ].join("\n")
}

interface ForecastPeriod {
    name?: string
    temperature?: number
    temperatureUnit?: string
    windSpeed?: string
    windDirection?: string
    shortForecast?: string
}

interface AlertsResponse {
    features: AlertFeature[]
}

interface PointsResponse {
    properties: {
        forecast?: string
    }
}

interface ForecastResponse {
    properties: {
        periods: ForecastPeriod[]
    }
}

// 天气预警工具注册，供mcp客户端使用
server.tool(
    "get-alerts",
    // 描述供大模型确定判断是否调用该函数
    "Get weather alerts for a state",
    {
        state: z
            .string()
            .length(2)
            .describe("Two-letter state code (e.g. CA, NY)"),
    },
    async ({ state }) => {
        const stateCode = state.toUpperCase()
        const alertsUrl = `${NWS_API_BASE}/alerts?area=${stateCode}`
        const alertsData = await makeNWSRequest<AlertsResponse>(alertsUrl)

        if (!alertsData) {
            return {
                content: [
                    {
                        type: "text",
                        text: "Failed to retrieve alerts data",
                    },
                ],
            }
        }

        const features = alertsData.features || []
        if (features.length === 0) {
            return {
                content: [
                    {
                        type: "text",
                        text: `No active alerts for ${stateCode}`,
                    },
                ],
            }
        }

        const formattedAlerts = features.map(formatAlert)
        const alertsText = `Active alerts for ${stateCode}:\n\n${formattedAlerts.join(
            "\n"
        )}`

        return {
            content: [
                {
                    type: "text",
                    text: alertsText,
                },
            ],
        }
    }
)

// 天气预测工具注册，供mcp客户端使用
server.tool(
    "get-forecast",
    "Get weather forecast for a location",
    {
        latitude: z
            .number()
            .min(-90)
            .max(90)
            .describe("Latitude of the location"),
        longitude: z
            .number()
            .min(-180)
            .max(180)
            .describe("Longitude of the location"),
    },
    async ({ latitude, longitude }) => {
        // Get grid point data
        const pointsUrl = `${NWS_API_BASE}/points/${latitude.toFixed(
            4
        )},${longitude.toFixed(4)}`
        const pointsData = await makeNWSRequest<PointsResponse>(pointsUrl)

        if (!pointsData) {
            return {
                content: [
                    {
                        type: "text",
                        text: `Failed to retrieve grid point data for coordinates: ${latitude}, ${longitude}. This location may not be supported by the NWS API (only US locations are supported).`,
                    },
                ],
            }
        }

        const forecastUrl = pointsData.properties?.forecast
        if (!forecastUrl) {
            return {
                content: [
                    {
                        type: "text",
                        text: "Failed to get forecast URL from grid point data",
                    },
                ],
            }
        }

        // Get forecast data
        const forecastData = await makeNWSRequest<ForecastResponse>(forecastUrl)
        if (!forecastData) {
            return {
                content: [
                    {
                        type: "text",
                        text: "Failed to retrieve forecast data",
                    },
                ],
            }
        }

        const periods = forecastData.properties?.periods || []
        if (periods.length === 0) {
            return {
                content: [
                    {
                        type: "text",
                        text: "No forecast periods available",
                    },
                ],
            }
        }

        // Format forecast periods
        const formattedForecast = periods.map((period: ForecastPeriod) =>
            [
                `${period.name || "Unknown"}:`,
                `Temperature: ${period.temperature || "Unknown"}°${
                    period.temperatureUnit || "F"
                }`,
                `Wind: ${period.windSpeed || "Unknown"} ${
                    period.windDirection || ""
                }`,
                `${period.shortForecast || "No forecast available"}`,
                "---",
            ].join("\n")
        )

        const forecastText = `Forecast for ${latitude}, ${longitude}:\n\n${formattedForecast.join(
            "\n"
        )}`

        return {
            content: [
                {
                    type: "text",
                    text: forecastText,
                },
            ],
        }
    }
)

async function main() {
    const transport = new StdioServerTransport()
    await server.connect(transport)
    console.error("Weather MCP Server running on stdio")
}

main().catch((error) => {
    console.error("Fatal error in main():", error)
    process.exit(1)
})

```

claude客户端，fnm配置
```json
{
    "mcpServers": {
		...
        "puppeteer": {
            "command": "sh",
            "args": [
                "-c",
                "eval \"$(fnm env --use-on-cd)\" && npx -y @modelcontextprotocol/server-puppeteer"
            ]
        }
        ...
    }
}
```

openrouter不支持工具调用，但cline、roo code支持的缘故
https://github.com/nanbingxyz/5ire/issues/126#issuecomment-2735334462


##### Function Calling
Function Calling 是一种让大模型执行特定任务的机制，它允许大模型将自然语言请求转换为具体的函数调用，由应用调用外部工具，并返回结果。

其工作原理是：当用户发出提问时，应用会将集成的函数列表作为上下文发送给大模型。大模型根据用户输入判断应调用的函数，并生成相应的调用参数。随后，应用执行该函数并将结果发送给大模型，作为补充信息供其生成最终的总结或回答。

MCP 是在 Function Calling 的基础上做了进一步的升级和抽象，目的是让应用更加简单、高效、安全地对接外部资源，更好地为大模型补充上下文信息。

ref:
https://modelcontextprotocol.io/quickstart/server
