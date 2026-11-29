# google-cloud-networking-observability

Investigates Google Cloud networking issues by analyzing GCP logs, metrics, and control-plane diagnostics. Use when troubleshooting Cloud Load Balancing, VPC Flow Logs (traffic analysis, packet drops, Private Service Connect, serverless egress, or cost estimation), Firewall Rules Logging, Cloud NAT, Cloud IDS and Firewall Threat Logs, network latency/RTT and Cloud VPN metrics, or Network Management Connectivity Tests. Don't use for generic VM administration or non-networking tasks.

This plugin packages the [`google-cloud-networking-observability`](skills/google-cloud-networking-observability/SKILL.md) skill from
[google/skills](https://github.com/google/skills/tree/main/skills/cloud/google-cloud-networking-observability) so it can be installed on its own. It is generated
by [Skills Hub](https://skillshub.space/skills/google-cloud-networking-observability/) and follows the
[Agent Plugins](https://agent-plugins.org) specification.

## Install

GitHub Copilot CLI:

```sh
copilot plugin marketplace add samueltauil/skills-hub
copilot plugin install google-cloud-networking-observability@skills-hub
```

VS Code (with `chat.plugins.enabled` turned on): [install with one click](https://vscode.dev/redirect?url=vscode%3A%2F%2Fchat-plugin%2Finstall%3Fsource%3Dsamueltauil%252Fskills-hub%26plugin%3Dgoogle-cloud-networking-observability),
or add the `samueltauil/skills-hub` marketplace from the Agent Customizations editor and
search for `google-cloud-networking-observability`.

## License

Apache-2.0. See [LICENSE](LICENSE). The skill content belongs to its original authors at
[google/skills](https://github.com/google/skills).
