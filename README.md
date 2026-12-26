# @verdika/n8n-nodes-verdika

n8n community node for [Verdika](https://verdika.pro): verify an action before an AI agent or a workflow runs it, and keep an auditable record of what happened.

## Installation

In n8n go to **Settings > Community nodes > Install** and enter `@verdika/n8n-nodes-verdika`.

Self-hosted n8n 3.x installs community nodes that n8n has not verified only when `N8N_UNVERIFIED_PACKAGES_ENABLED=true` is set.

## Operations

| Operation | What it does |
| --- | --- |
| Verify Action | Returns `approve`, `review` or `block` with reasons and a `verification_id` |
| Record Resolution | Adds who decided and whether the action ran |
| Record Outcome | Adds whether the action worked |
| Get Record | Reads a verification and its follow-ups |

The node can also be used as a tool by an n8n AI Agent.

## Credentials

Create a key at [verdika.pro](https://verdika.pro) (free trial: 20 verifications in 14 days) and add it to a **Verdika API** credential. Testing the credential does not use a verification.

## Example

1. **Verdika** node, operation *Verify Action*: set the action, an alternative and your evidence.
2. **Switch** node on `{{ $json.verdict }}`: `approve` runs the action, `block` stops it, anything else goes to a person.
3. **Verdika** node, operation *Record Resolution*, with the `verification_id` from step 1.

Treat a failed or timed out verification as "do not run". Verdika checks and records; your workflow enforces the verdict.

## Compatibility

Tested on n8n 3.7.6 and 2.50.7.

## Resources

- [API documentation](https://verdika.pro/en/api.html)
- [n8n community nodes](https://docs.n8n.io/integrations/community-nodes/)

## License

The code in this repository is licensed under the MIT License.

## Trademarks

The Verdika name and logo identify Verdika's own products and services. The MIT License covers the code and does not grant rights to use them.
