# Security policy

## Reporting a vulnerability
If you find a security problem in this website, please report it privately:
open the **Security** tab of this repository and click **Report a vulnerability**.
Please do not open a public issue for security problems.

We aim to reply within 7 days.

## Scope
- The website code in this repository and its deployment.
- The hands-on labs are simulations that run in your browser. They do not connect to any real system.

## What we do
- Dependencies are checked weekly by Dependabot and on every pull request by `npm audit`.
- A software bill of materials (SBOM) is generated on every pull request (see the CI workflow).
- Security headers, including a Content Security Policy, are set in `next.config.mjs`.
