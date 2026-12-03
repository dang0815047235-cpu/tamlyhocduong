<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep Gemini requests in authenticated server functions; counseling conversations and the API key must never enter the browser bundle.
- Resolve booking choices via the approved-teacher database function on each booking and refresh the list periodically, so revoked teachers cannot accept new requests.
- Keep account activity on the authenticated account route and query each person's check-ins and appointments with their signed-in session, so private history stays scoped to its owner.
- Weekly reports are generated server-side by a bounded, locked job (cron route + teacher-triggered server fn) using the admin client; chat logs are owner-only and never readable by teachers directly.
- Keep public emergency reports in a same-origin-validated server function and mount their launcher in the root layout so it remains available before sign-in.
