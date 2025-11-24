# Setup Guide - Get Your Agent Running

Follow these steps to test your Smart Code Analyzer before submitting to CoreSpeed.

## Step 1: Get Your Anthropic API Key

1. Go to https://console.anthropic.com/
2. Sign in or create an account
3. Navigate to "API Keys"
4. Click "Create Key"
5. Copy your API key (starts with `sk-ant-`)

## Step 2: Configure Environment

Create your `.env` file:

```bash
cp .env.example .env
```

Edit the `.env` file and add your API key:

```env
ANTHROPIC_API_KEY=sk-ant-your_actual_key_here
```

## Step 3: Test the Agent

Try these commands to make sure everything works:

### Test 1: Help Command (No API key needed)
```bash
deno task start help
```

You should see the help menu with all available commands.

### Test 2: Analyze Example Project
```bash
deno task start analyze ./example-project
```

Watch as the agent:
- Explores the project files
- Analyzes the Calculator and UserService classes
- Identifies the TODO comment
- Provides code quality insights

### Test 3: Generate Documentation
```bash
deno task start docs ./example-project
```

The agent will create a `DOCUMENTATION.md` file in the example-project folder.

### Test 4: Custom Task
```bash
deno task start task ./example-project "Find all TODO comments"
```

The agent will search through files and list any TODOs it finds.

## Common Issues

### Issue: "ANTHROPIC_API_KEY not found"

**Solution**: Make sure you:
1. Created the `.env` file (not `.env.example`)
2. Added your actual API key
3. The key starts with `sk-ant-`

### Issue: "command not found: deno"

**Solution**: Install Deno first:

**Mac/Linux:**
```bash
curl -fsSL https://deno.land/x/install/install.sh | sh
```

**Windows:**
```powershell
irm https://deno.land/install.ps1 | iex
```

Then restart your terminal.

### Issue: Permission errors

**Solution**: The `deno.json` already has `--allow-all` configured, so this shouldn't happen. If it does, run:
```bash
deno run --allow-all main.ts help
```

## Next Steps

Once everything is working:

1. ✅ **Create GitHub Repository**
   - See [SUBMISSION_CHECKLIST.md](SUBMISSION_CHECKLIST.md)

2. ✅ **Record Demo Video**
   - See [DEMO.md](DEMO.md)

3. ✅ **Submit to CoreSpeed**
   - Send GitHub link + demo video to Noah

## Testing Tips

- The example project has intentional issues (like a TODO comment) to showcase the agent's analysis capabilities
- Try running the agent on THIS project (the core-speed folder itself) to see it analyze its own code
- The agent streams responses in real-time, so you'll see it think and work

## Questions?

Check the other documentation files:
- [README.md](README.md) - Full project documentation
- [QUICK_START.md](QUICK_START.md) - 3-minute quickstart
- [DEMO.md](DEMO.md) - Demo recording guide
- [SUBMISSION_CHECKLIST.md](SUBMISSION_CHECKLIST.md) - Submission steps
