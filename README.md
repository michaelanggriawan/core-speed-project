# Smart Code Analyzer 🔍

An intelligent AI agent built with **Zypher** (CoreSpeed's agent framework) that analyzes codebases, generates documentation, and provides actionable insights about your code.

## 🎯 What It Does

This agent demonstrates the power of Zypher by:

- **Analyzing codebases** - Explores your project structure and identifies key files
- **Assessing code quality** - Finds potential bugs, anti-patterns, and improvement opportunities
- **Generating documentation** - Creates comprehensive markdown documentation automatically
- **Custom tasks** - Executes any code-related task you describe in natural language

## 🚀 Features

- **Dynamic Reasoning**: Uses Claude Sonnet 4 to intelligently analyze code
- **MCP Tool Integration**: Leverages Zypher's built-in tools (Read, Write, Edit, Bash, Grep)
- **Interactive CLI**: Simple command-line interface for easy usage
- **Flexible**: Works with any codebase in any programming language
- **Production-Ready**: Built on Zypher's production-grade agent framework

## 📋 Prerequisites

- **Deno** (v1.40 or higher) - [Install Deno](https://deno.land/manual/getting_started/installation)
- **Anthropic API Key** - [Get your API key](https://console.anthropic.com/)

## ⚙️ Installation

1. **Clone this repository**
   ```bash
   git clone <your-repo-url>
   cd core-speed
   ```

2. **Set up your API key**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your Anthropic API key:
   ```
   ANTHROPIC_API_KEY=your_actual_api_key_here
   ```

3. **Install dependencies** (automatic on first run)
   ```bash
   deno task start help
   ```

## 🎮 Usage

### Analyze a Codebase

Analyze your project structure, identify issues, and get recommendations:

```bash
# Analyze current directory
deno task start analyze

# Analyze a specific project
deno task start analyze ./example-project
```

**Output includes:**
- Project structure overview
- Technology stack identification
- Code quality assessment
- Documentation status
- Actionable insights and recommendations

### Generate Documentation

Automatically create comprehensive documentation for any project:

```bash
# Generate DOCUMENTATION.md in current directory
deno task start docs

# Generate for a specific project with custom filename
deno task start docs ./example-project API.md
```

The agent will:
- Explore your codebase
- Understand the project architecture
- Create well-structured markdown documentation
- Include installation, usage, and API reference

### Run Custom Tasks

Execute any code-related task in natural language:

```bash
# Find and summarize all TODOs
deno task start task "Find all TODO comments and create a summary"

# Add error handling
deno task start task "Add try-catch error handling to all async functions"

# Refactor code
deno task start task "Refactor the calculator.ts to use a functional approach"
```

## 📁 Project Structure

```
core-speed/
├── main.ts              # Main agent implementation
├── deno.json            # Deno configuration and dependencies
├── .env.example         # Environment variables template
├── README.md            # This file
└── example-project/     # Sample project for testing
    ├── src/
    │   ├── calculator.ts
    │   └── user.ts
    └── main.ts
```

## 🏗️ How It Works

The Smart Code Analyzer is built on Zypher's agent framework:

1. **Initialization**: Creates a Zypher context and connects to Anthropic's Claude
2. **Tool Registration**: Registers MCP tools (Read, Write, Edit, Bash, Grep)
3. **Task Execution**: Runs tasks using Claude Sonnet 4 with streaming responses
4. **Dynamic Actions**: The agent decides which tools to use based on the task

### Key Technologies

- **Zypher Agent Framework**: Production-ready agent infrastructure
- **Claude Sonnet 4**: Latest Anthropic LLM for reasoning and planning
- **Model Context Protocol (MCP)**: Standardized tool integration
- **Deno**: Modern TypeScript runtime

## 🧪 Try It Out

Test the agent with the included example project:

```bash
# Analyze the example project
deno task start analyze ./example-project

# Generate documentation for it
deno task start docs ./example-project

# Find potential issues
deno task start task ./example-project "Review the code and suggest improvements"
```

## 🎬 Demo Video

> [Link to demo video will be here]

Watch how the Smart Code Analyzer explores codebases, generates insights, and creates documentation autonomously.

## 🛠️ Development

### Running in Development Mode

```bash
deno task dev
```

This enables file watching and auto-restart on changes.

### Project Commands

```bash
deno task start    # Run the agent
deno task dev      # Run with file watching
deno task test     # Run tests
```

## 🌟 Why Zypher?

This project showcases Zypher's key strengths:

- **Simple API**: Create powerful agents with minimal code
- **MCP Integration**: Seamless tool integration through standardized protocol
- **Production Ready**: Built-in error handling, timeouts, and concurrency safety
- **Flexible**: Works with multiple LLM providers (Anthropic, OpenAI)
- **Developer Experience**: Streaming events, git checkpoints, and interceptors

## 📚 Learn More

- [Zypher Documentation](https://zypher.corespeed.io)
- [CoreSpeed Platform](https://corespeed.io)
- [Model Context Protocol](https://modelcontextprotocol.io)
- [Anthropic Claude](https://www.anthropic.com/claude)

## 📝 License

MIT License - Feel free to use this for your own projects!

## 🤝 Built For

**CoreSpeed Technical Assessment** - Demonstrating proficiency with the Zypher agent framework.

---

Built with ❤️ using Zypher by CoreSpeed
