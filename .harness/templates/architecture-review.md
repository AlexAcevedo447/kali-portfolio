# Architecture Review

- Do dependencies point inward?
- Did the change increase coupling?
- Does each changed module have clear cohesion?
- Is each component or function responsible for one concern?
- Are external dependencies isolated behind project-owned boundaries?
- Are there new or hidden cycles?
- Are components located in the right layer?
- Is server/client rendering chosen intentionally?
- Can infrastructure or third-party details be substituted?
- Are tests or checks sufficient for the changed behavior?
