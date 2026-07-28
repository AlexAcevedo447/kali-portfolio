# Architecture Principles

`kali-portfolio` uses DDD and hexagonal architecture for product code while the Engineering Harness governs development process and validation.

- Keep route adapters thin.
- Keep domain language free from frameworks.
- Add application and domain folders only when real behavior requires them.
- Isolate external services and libraries behind project-owned contracts.
- Prefer explicit names over generic buckets.
- Make architectural decisions visible through ADRs.
- Convert repeated manual rules into executable harness checks over time.
