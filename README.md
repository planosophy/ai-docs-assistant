# AI Docs Assistant — powered by Backprompter

**Give your documentation site an AI assistant in minutes. No backend, no vector database, nothing to host.**

[Backprompter](https://backprompter.com) makes this easy: set up an agent in the UI, upload your docs, and you're almost done — the only thing left is pasting one snippet into your site.

<!-- TODO: demo GIF here -->

## Setup

1. **Sign in** to [Backprompter](https://backprompter.com) and create an app.
2. **Add your documentation files.** Open **Manage App Files** and upload your docs — Markdown or HTML files both work (you can also add individual page URLs). Then select the uploaded files and click **Index for Search** to add them to your app's knowledge base. (Large files are indexed automatically on upload.)
3. **Create the agent.** Either build your own in the UI, or start from the ready-made one here: **Create Agent → Upload JSON** → select [`agent/converse.json`](agent/converse.json). Set the agent's **RAG** setting as **Knowledge Base** so it answers from your indexed docs. Update other settings as you wish, and then Save.
4. **Deploy.** Open the Deploy modal to get your **App ID**. Your assistant is already live at `https://bptr-chat.web.app/#/<your-app-id>` — try it.
5. **Embed it** in your docs site (below).

## Embed in your site

### One script tag (any site)

Copy [`widget/backprompter-widget.js`](widget/backprompter-widget.js) into your site's static assets, then add:

```html
<script src="/backprompter-widget.js" data-app-id="YOUR_APP_ID"></script>
```

That's it — a floating chat bubble appears bottom-right. Options: `data-color`, `data-position="left|right"`, `data-label`, `data-title`, `data-width`, `data-height` (chat window size in px; default 480×780, clamped to the viewport).

### No static assets? Paste-in snippet

Use [`snippets/floating-widget.html`](snippets/floating-widget.html) — self-contained, paste before `</body>`. For the chat rendered inside a page instead of a bubble, use [`snippets/inline-iframe.html`](snippets/inline-iframe.html).

### Framework notes

- **Docusaurus** — put the widget in `static/`, then in `docusaurus.config.js`: `scripts: [{ src: '/backprompter-widget.js', 'data-app-id': 'YOUR_APP_ID', defer: true }]`
- **MkDocs** — put it in `docs/js/`, list it under `extra_javascript:`, and set the id in a tiny `docs/js/bp-config.js`: `window.BACKPROMPTER_APP_ID = "YOUR_APP_ID";` (listed before the widget)
- **VitePress** — put it in `public/`, add both to `head` in `.vitepress/config.js` (a config script setting `window.BACKPROMPTER_APP_ID`, then the widget script)
- **Jekyll / GitHub Pages / plain HTML** — paste the snippet into your layout before `</body>`

## Access & cost

The assistant runs on **your** Backprompter app, on your configured model and limits. Don't want it fully public? Backprompter supports secret-based or email-based sign-in and paid access — see the [docs](https://backprompter.com/docs.html).

## License

MIT
