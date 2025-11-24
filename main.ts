import {
  ZypherAgent,
  createZypherContext,
  AnthropicModelProvider,
} from "@corespeed/zypher";

// Load environment variables (silently fail if .env doesn't exist)
import { load } from "https://deno.land/std@0.224.0/dotenv/mod.ts";
try {
  await load({ export: true, allowEmptyValues: true });
} catch {
  // .env file not found, will check for API key later
}

/**
 * Smart Code Analyzer Agent
 *
 * This agent demonstrates Zypher's capabilities by analyzing code,
 * generating documentation, and providing intelligent insights about
 * your codebase.
 */
class CodeAnalyzerAgent {
  private agent!: ZypherAgent;
  private context!: Awaited<ReturnType<typeof createZypherContext>>;
  private provider: AnthropicModelProvider;
  private workspacePath: string;

  constructor(workspacePath: string) {
    this.workspacePath = workspacePath;
  }

  async initialize() {
    console.log("🚀 Initializing Smart Code Analyzer Agent...\n");

    // Create Zypher context
    this.context = await createZypherContext(this.workspacePath);

    // Set up Anthropic as the LLM provider
    const apiKey = Deno.env.get("ANTHROPIC_API_KEY");
    if (!apiKey) {
      throw new Error(
        "ANTHROPIC_API_KEY not found. Please set it in your .env file."
      );
    }

    this.provider = new AnthropicModelProvider({ apiKey });

    // Create the agent - Zypher has built-in tools automatically
    this.agent = new ZypherAgent(this.context, this.provider);

    console.log("✅ Agent initialized successfully!");
    console.log(`📁 Workspace: ${this.workspacePath}\n`);
  }

  async analyzeCodebase() {
    console.log("🔍 Starting codebase analysis...\n");
    console.log("─".repeat(60));

    const task = `
You are a smart code analyzer. Please analyze this codebase and provide:

1. **Project Structure Overview**: Identify the main files and their purposes
2. **Code Quality Assessment**: Look for potential issues, anti-patterns, or improvements
3. **Technology Stack**: Identify the frameworks, libraries, and tools being used
4. **Documentation Status**: Check if there's adequate documentation
5. **Key Insights**: Provide 3-5 actionable insights or recommendations

Start by exploring the directory structure, then examine key files.
Format your response in a clear, structured way with sections.
    `.trim();

    const observable = this.agent.runTask(task, "claude-sonnet-4-20250514");

    // Subscribe to the observable
    observable.subscribe({
      next: (event: any) => {
        if (event.type === "text") {
          Deno.stdout.writeSync(new TextEncoder().encode(event.content));
        } else if (event.type === "tool_use") {
          console.log(`\n🔧 Using tool: ${event.name}`);
        }
      },
      error: (error: Error) => {
        console.error("\n❌ Error:", error.message);
      },
      complete: () => {
        console.log("\n" + "─".repeat(60));
        console.log("✅ Analysis complete!\n");
      },
    });
  }

  async generateDocumentation(outputFile = "DOCUMENTATION.md") {
    console.log("📝 Generating documentation...\n");
    console.log("─".repeat(60));

    const task = `
Please generate comprehensive documentation for this codebase.

Create a file called "${outputFile}" that includes:

1. **Project Overview**: What this project does and its purpose
2. **Installation**: Step-by-step setup instructions
3. **Usage**: How to use the main features with examples
4. **Architecture**: Brief explanation of how the code is organized
5. **API Reference**: If applicable, document key functions/classes

Explore the codebase first, then create well-structured markdown documentation.
Make it professional and easy to understand for new developers.
    `.trim();

    const observable = this.agent.runTask(task, "claude-sonnet-4-20250514");

    observable.subscribe({
      next: (event: any) => {
        if (event.type === "text") {
          Deno.stdout.writeSync(new TextEncoder().encode(event.content));
        } else if (event.type === "tool_use") {
          console.log(`\n🔧 Using tool: ${event.name}`);
        }
      },
      error: (error: Error) => {
        console.error("\n❌ Error:", error.message);
      },
      complete: () => {
        console.log("\n" + "─".repeat(60));
        console.log(`✅ Documentation generated: ${outputFile}\n`);
      },
    });
  }

  async runCustomTask(taskDescription: string) {
    console.log("🤖 Running custom task...\n");
    console.log("─".repeat(60));
    console.log(`Task: ${taskDescription}\n`);

    const observable = this.agent.runTask(
      taskDescription,
      "claude-sonnet-4-20250514"
    );

    observable.subscribe({
      next: (event: any) => {
        if (event.type === "text") {
          Deno.stdout.writeSync(new TextEncoder().encode(event.content));
        } else if (event.type === "tool_use") {
          console.log(`\n🔧 Using tool: ${event.name}`);
        }
      },
      error: (error: Error) => {
        console.error("\n❌ Error:", error.message);
      },
      complete: () => {
        console.log("\n" + "─".repeat(60));
        console.log("✅ Task complete!\n");
      },
    });
  }
}

// CLI Interface
async function main() {
  console.clear();
  console.log("╔═══════════════════════════════════════════════════════════╗");
  console.log("║         Smart Code Analyzer - Powered by Zypher          ║");
  console.log("╚═══════════════════════════════════════════════════════════╝");
  console.log();

  const args = Deno.args;
  const command = args[0] || "help";
  const workspacePath = args[1] || Deno.cwd();

  if (command === "help" || command === "-h" || command === "--help") {
    printHelp();
    return;
  }

  try {
    const analyzer = new CodeAnalyzerAgent(workspacePath);
    await analyzer.initialize();

    switch (command) {
      case "analyze": {
        await analyzer.analyzeCodebase();
        break;
      }

      case "docs": {
        const outputFile = args[2] || "DOCUMENTATION.md";
        await analyzer.generateDocumentation(outputFile);
        break;
      }

      case "task": {
        if (!args[2]) {
          console.error("❌ Error: Please provide a task description");
          console.log('Example: deno task start task "Add error handling to main.ts"');
          Deno.exit(1);
        }
        await analyzer.runCustomTask(args.slice(2).join(" "));
        break;
      }

      default:
        console.error(`❌ Unknown command: ${command}`);
        printHelp();
        Deno.exit(1);
    }
  } catch (error) {
    if (error instanceof Error) {
      console.error("\n❌ Error:", error.message);
    } else {
      console.error("\n❌ Error:", String(error));
    }
    Deno.exit(1);
  }
}

function printHelp() {
  console.log("Usage: deno task start <command> [workspace-path] [options]\n");
  console.log("Commands:");
  console.log("  analyze [path]              Analyze codebase and provide insights");
  console.log("  docs [path] [output-file]   Generate documentation (default: DOCUMENTATION.md)");
  console.log('  task [path] "description"   Run a custom task');
  console.log("  help                        Show this help message\n");
  console.log("Examples:");
  console.log("  deno task start analyze");
  console.log("  deno task start analyze ./my-project");
  console.log("  deno task start docs ./my-project API.md");
  console.log('  deno task start task "Find all TODO comments and create a summary"');
  console.log();
}

// Run the CLI
if (import.meta.main) {
  await main();
}
