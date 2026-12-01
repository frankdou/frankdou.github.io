检索增强生成（Retrieval-Augmented Generation，简称 RAG）是一种优化大型语言模型输出的技术，它通过从外部知识源检索相关信息，并将其整合到生成过程中，从而提高生成文本的准确性和相关性。

主要逻辑
- 外部知识库构建与索引
    - 利用向量数据库建立高效的索引，实现语义搜索，以便快速、准确地检索相关信息
    - 模型本身不需要存储所有知识，从而减少了重新训练的成本
- 用户查询与信息检索
    - 当用户提出查询时，系统会分析查询内容，并在向量数据库中检索与查询相关的文本片段
- 信息增强与生成
    - 将检索到的相关信息片段作为上下文，提供给大型语言模型
    - 大型语言模型结合这些外部信息和自身的知识，生成更加准确的回答


node版例子
```js
import { ChatGoogleGenerativeAI } from "@langchain/google-genai"
import { TextLoader } from "langchain/document_loaders/fs/text"
import { JSONLoader } from "langchain/document_loaders/fs/json"
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf"
import { RecursiveCharacterTextSplitter } from "langchain/text_splitter"
import { MemoryVectorStore } from "langchain/vectorstores/memory"
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai"
import * as fs from "fs"
import * as path from "path"
import dotenv from "dotenv"
import readline from "readline"

dotenv.config()

class FileAnalyzer {
    constructor(apiKey) {
        // Initialize Gemini AI model
        this.model = new ChatGoogleGenerativeAI({
            apiKey: apiKey,
            modelName: "gemini-2.0-flash",
        })

        // Initialize embeddings
        this.embeddings = new GoogleGenerativeAIEmbeddings({
            apiKey: apiKey,
        })
    }

    async loadDocument(filePath) {
        const fileExtension = path.extname(filePath).toLowerCase()
        let loader

        switch (fileExtension) {
            case ".txt":
                loader = new TextLoader(filePath)
                break
            case ".pdf":
                // Updated PDF loader
                loader = new PDFLoader(filePath, {
                    // Optional parsing configuration
                    // parsedItemSeparator: "\n",
                    // pdfjs: {
                    //     // Optional configurations for pdf.js
                    //     cMapUrl: "/cmaps/",
                    //     cMapPacked: true,
                    // },
                })
                break
            case ".json":
                loader = new JSONLoader(filePath)
                break
            default:
                throw new Error(`Unsupported file type: ${fileExtension}`)
        }

        return await loader.load()
    }

    async createVectorStore(documents) {
        // Split documents into smaller chunks
        const textSplitter = new RecursiveCharacterTextSplitter({
            chunkSize: 1000,
            chunkOverlap: 200,
        })

        const splitDocs = await textSplitter.splitDocuments(documents)

        // Create vector store
        return await MemoryVectorStore.fromDocuments(splitDocs, this.embeddings)
    }

    async queryDocuments(vectorStore, question) {
        // Perform similarity search
        const results = await vectorStore.similaritySearch(question, 3)

        // Prepare context for the model
        const context = results.map((doc) => doc.pageContent).join("\n\n")

        // Create prompt with context and question
        const prompt = `
      Context:
      ${context}

      Question: ${question}

      Please provide a detailed and accurate answer based on the given context.Please respond in the language used for the question.
    `

        // Generate response using Gemini AI
        const response = await this.model.invoke(prompt)

        return response.content
    }

    async analyzeFile(filePath, question) {
        try {
            // Load the document
            const documents = await this.loadDocument(filePath)

            // Create vector store
            const vectorStore = await this.createVectorStore(documents)

            // Query the documents
            const answer = await this.queryDocuments(vectorStore, question)

            return answer
        } catch (error) {
            console.error("Error analyzing file:", error)
            throw error
        }
    }
}

// Example usage
async function main() {
    // Check if file path is provided as a command-line argument
    if (process.argv.length < 3) {
        console.error("Usage: node script.js <file_path>")
        process.exit(1)
    }

    const filePath = process.argv[2]

    // Validate file exists
    if (!fs.existsSync(filePath)) {
        console.error(`File not found: ${filePath}`)
        process.exit(1)
    }

    // Replace with your actual Google AI API key
    const apiKey = process.env.GOOGLE_API_KEY

    if (!apiKey) {
        throw new Error("Please set GOOGLE_API_KEY environment variable")
    }

    const analyzer = new FileAnalyzer(apiKey)

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: 'Ask a question about the document (or type "exit" to quit): ',
    })

    // Print initial instructions
    console.log(`\nAnalyzing file: ${filePath}`)
    console.log("Type your questions about the document.\n")

    // Prompt for questions
    rl.prompt()

    // Handle user questions
    rl.on("line", async (question) => {
        // Check for exit command
        if (question.toLowerCase() === "exit") {
            rl.close()
            return
        }

        try {
            // Analyze document and get answer
            const answer = await analyzer.analyzeFile(filePath, question)
            console.log("\n--- Answer ---")
            console.log(answer)
            console.log("---------------\n")
        } catch (error) {
            console.error("Error:", error.message)
        }

        // Prompt for next question
        rl.prompt()
    })

    // Handle readline close
    rl.on("close", () => {
        console.log("\nThank you for using the document analyzer!")
        process.exit(0)
    })
}

// Run the main function
main().catch(console.error)
```

```js
node --inspect index.js xxx.pdf
```