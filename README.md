# Mode Fluency

**Know which mode you're in when you work with AI.**

Free guides, videos and tools for people who use AI at work every day and still get burned, and for the teams that have to show they did something about it. Everything here is free. Made by [Henrique Jr. Sanchez](https://www.linkedin.com/in/henriquejsanchez). Website: [modefluency.com](https://modefluency.com).

## Start here

Pick the door that fits you today.

| If you… | Start with | Time |
|---|---|---|
| use ChatGPT, Claude, Gemini or Copilot and want to get reliably better | **[AI @ Workplace](#learn-ai--workplace)**, the video series, six levels from 101 to 601 | 20–95 min per level |
| want to know what is actually going wrong in how you (or your team) work with AI | **[The Mode Fluency Diagnostic](#diagnose-run-it-with-your-own-agent)**, run with your own AI | 10 min interview, or a full audit |
| build agents, workflows or custom bots | **[The frameworks](#understand-the-frameworks)**: the Stack and the guide to specifying work | an evening |

## Learn: AI @ Workplace

A video series that assumes you already know how to do your job and teaches you how to do more and better with AI. Each level builds on the last.

| Level | For | What you learn | Watch | Slides |
|---|---|---|---|---|
| **101** | absolute beginners | what an LLM is, how to write a prompt, what to look out for | [video](https://www.youtube.com/watch?v=jljFm4YPHO8) | [PDF](AI%20101%20%40%20Workplace.pdf) |
| **201** | regular chatbot users | prompt systems, workflows, task decomposition, quality control | [video](https://www.youtube.com/watch?v=WVDDf8IlG6E) | [PDF](AI%20201%20%40%20Workplace%202026.pdf) · [templates](https://drive.google.com/drive/folders/1bltRycYpeBnKVlTjlSZhwFEI1KKc-bRe) |
| **301** | advanced users | custom bots, context engineering, from chatbots to agents, the eval mindset | [video](https://youtu.be/R2p5aFcb0lY) | [PDF](AI%20301%20%40%20Workplace%202026.pdf) |
| **401** | agent users | the agent harness, deterministic tools, skills and MCP, loops, the translation barrier | [video](https://youtu.be/p6nMtu7iH1g) | [PDF](AI%20401%20%40%20Workplace%202026.pdf) |
| **501** | agent users going hands-free | workflows, loops and goals, what to write down before you walk away, tokenomics, local inference, diagnostic questions | [video](https://youtu.be/t5IAq8ljyhQ) | [PDF](AI%20501%20%40%20Workplace.pdf) |
| **601** | agent users adding more agents | when more agents help, orchestration patterns, lights on vs lights off, jagged models, keeping many parts to one purpose | [video](https://youtu.be/OTdUoiUhgwA) | [PDF](AI%20601%20%40%20Workplace.pdf) |

**The Fourteen Stances:** [video](https://www.youtube.com/watch?v=-8YbK8ec7P0) · [presentation you can step through](https://modefluency.com/talk/stances/)

Short on time? **[The six modules in one document](AI%20%40%20Workplace%20-%20distilled.pdf)** (34 pages, also at [modefluency.com](https://modefluency.com/ai-at-workplace-distilled.pdf)): read it in about 40 minutes, or give it to your AI assistant and discuss your own work against it.

## Diagnose: run it with your own agent

**The Mode Fluency Diagnostic** is a free skill you install in your own AI (Claude Code first; Codex, Cursor, Copilot and plain chat too). It asks you questions or reads your workflow and repo, tells you which *stance* you are in, which *layer* is holding you back, and the one guardrail to adopt. With your approval it can also fix things.

- [Install and run it](skills/mode-fluency-diagnostic/) (60 seconds for Claude Code)
- [Prompt pack](skills/mode-fluency-diagnostic/PROMPT_PACK.md) if you cannot install skills: paste into any chatbot
- [See an example report](skills/mode-fluency-diagnostic/examples/)

Three words you will meet: a **stance** is what you expect from the AI (an oracle? a genie? an executor?); a **layer** is what you must supply for that expectation to hold (instructions, information, purpose, doubt…); a **mode** is where you are on both at once. Knowing which mode you're in is the whole skill.

## Understand: the frameworks

- **[Mode Confusion](https://modefluency.com/calculator-problem)** *(essay)*: what calculators and cockpits teach about working with AI, and why the skill is knowing which mode you are in.
- **[The Fourteen Stances](THE_FOURTEEN_STANCES.md)** ([on the site](https://modefluency.com/stances.html)): the fourteen things people expect from an AI, each with its failure mode and its one rule.
- **[The AI-Human Engineering Stack](The%20AI-Human%20Engineering%20Stack.pdf)** ([as a web page](The-AI-Human-Engineering-Stack.md)): five layers (what to do, know, want, doubt, become), two meta-functions (how to know, where to run) and the lexical substrate they are all written in (how to say it). The architecture of delegating work to a machine.
- **[The Stack as a paper](https://doi.org/10.5281/zenodo.24692534)** *(preprint, November 2026; also [on SSRN](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7772281))*: the short, citable statement of the same framework, with eight hypotheses, each with the result that would count against it.
- **[The Mode Fluency Matrix](MODE_FLUENCY_MATRIX.md)**: which layer carries each stance, and the guardrail that follows.
- **[The Complete Guide to Specifying Work for AI](The%20Complete%20Guide%20to%20Specifying%20Work%20for%20AI.pdf)**: how to write the work down so the machine does what you meant (Intent Doc, Minimal Viable Spec, PRD).
- Diagrams: [the Stack](figures/aies-stack-v2.png) · [layer attribution](figures/aies-layer-attribution.png) · [context engineering in an agentic loop](figures/aies-context-engineering.png)

For practitioners who want the raw instruments behind the diagnostic: [Agent Audit Protocol](AI-Human-Stack-Agent-Audit-Protocol.md) · [Component Reference Map](AI-Human-Stack-Component-Reference-Map.md).

## Work with me

Everything here is free to read and use. For your own team I take on a small number of engagements at a time, scoped in writing: a **Mode Fluency Assessment** of how your team works with AI, and **AI @ Workplace workshops** run on your own workflows. Write to hello@modefluency.com.

## Credits and lineage

This work builds on Anthropic's AI Fluency framework (the 4Ds), Ethan Mollick's *Co-Intelligence*, Nate B. Jones's intent engineering, Andrej Karpathy's agentic and context engineering, Felix Rieseberg's four kinds of ambition, and the human-LLM archetypes literature.

## License and citation

Code and skills are MIT ([LICENSES/MIT.txt](LICENSES/MIT.txt)). Documents, slides and videos are CC BY-SA 4.0 ([LICENSES/CC-BY-SA-4.0.txt](LICENSES/CC-BY-SA-4.0.txt)). Cite as: Sanchez, H. J. (2026). *Mode Fluency*. github.com/hjasanchez/agentic-engineering. For the Stack, cite the paper: Sanchez, H. (2026). *The AI-Human Engineering Stack: Five layers, two meta-functions and a lexical substrate for directing agentic work*. Zenodo. https://doi.org/10.5281/zenodo.24692534
