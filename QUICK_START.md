# Quick Start - Smart Code Analyzer

Get up and running in 3 minutes!

## Step 1: Install Deno (if needed)

**Mac/Linux:**
```bash
curl -fsSL https://deno.land/x/install/install.sh | sh
```

**Windows:**
```powershell
irm https://deno.land/install.ps1 | iex
```

Verify installation:
```bash
deno --version
```

## Step 2: Set Up API Key

1. Get your Anthropic API key from [console.anthropic.com](https://console.anthropic.com/)

2. Create `.env` file:
   ```bash
   cp .env.example .env
   ```

3. Edit `.env` and add your key:
   ```
   ANTHROPIC_API_KEY=sk-ant-xxxxx
   ```

## Step 3: Run the Agent!

### Try the example project:

```bash
# Analyze the example codebase
deno task start analyze ./example-project
```

That's it! The agent will:
- Explore the project structure
- Analyze the code quality
- Identify potential issues
- Provide actionable insights

### Other commands:

```bash
# Generate documentation
deno task start docs ./example-project

# Custom task
deno task start task ./example-project "Find all TODO comments"

# See all options
deno task start help
```

## Troubleshooting

**Error: ANTHROPIC_API_KEY not found**
- Make sure you created the `.env` file
- Check that your API key is correct

**Deno command not found**
- Restart your terminal after installing Deno
- Add Deno to your PATH

**Permission errors**
- The agent needs `--allow-all` permissions (already set in `deno.json`)

## Next Steps

- Read [README.md](README.md) for full documentation
- Check [DEMO.md](DEMO.md) for demo recording guide
- Explore [main.ts](main.ts) to see how it's built
- Try analyzing your own projects!
