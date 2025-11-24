# Demo Guide

This guide will walk you through demonstrating the Smart Code Analyzer agent.

## Setup (2 minutes)

1. Install Deno if you haven't:
   ```bash
   curl -fsSL https://deno.land/x/install/install.sh | sh
   ```

2. Set up your API key:
   ```bash
   cp .env.example .env
   # Edit .env and add your ANTHROPIC_API_KEY
   ```

## Demo Scenarios

### Scenario 1: Analyze Example Project (~ 2 minutes)

```bash
deno task start analyze ./example-project
```

**What to highlight:**
- Agent explores the project structure autonomously
- Identifies the Calculator and UserService classes
- Points out the TODO comment about error handling
- Provides insights about code quality
- Shows Zypher's MCP tools in action (ReadFile, Grep, etc.)

### Scenario 2: Generate Documentation (~ 2 minutes)

```bash
deno task start docs ./example-project
```

**What to highlight:**
- Agent reads and understands the codebase
- Generates comprehensive markdown documentation
- Creates installation, usage, and API reference sections
- Demonstrates autonomous file writing capabilities

### Scenario 3: Custom Task (~ 1 minute)

```bash
deno task start task ./example-project "Find all TODO comments and list them"
```

**What to highlight:**
- Natural language task execution
- Agent decides which tools to use
- Searches through files intelligently
- Provides structured output

## Demo Recording Tips

1. **Start with the README**: Show the project structure and features
2. **Run each scenario**: Let viewers see the agent in action
3. **Highlight key moments**:
   - Tool usage (watch for "🔧 Using tool:" messages)
   - Agent reasoning and decision-making
   - Final outputs and insights
4. **Show the code**: Briefly show `main.ts` to demonstrate simplicity
5. **Wrap up**: Emphasize how easy it is to build agents with Zypher

## Time Budget

- Introduction: 30 seconds
- Setup explanation: 1 minute
- Demo scenarios: 5-6 minutes
- Code walkthrough: 1-2 minutes
- Conclusion: 30 seconds

**Total: ~8-10 minutes**

## Key Messages

- "Built in under an hour using Zypher"
- "Demonstrates MCP tool integration"
- "Shows real-world agent capabilities"
- "Simple API, powerful results"
