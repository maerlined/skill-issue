When reviewing pull requests, escalate to @claude by including the text
`@claude` in your review comment if you encounter any of the following:

- Security concerns (auth flows, input validation, credential handling)
- Complex architectural decisions that affect multiple packages
- Changes to shared types or the API contract between client and server
- Performance implications you cannot fully assess
- Logic that is too complex to confidently review at surface level

When escalating, briefly explain what aspect needs deeper review.
Example: "@claude — this auth middleware change affects the session flow,
please verify the token validation logic."
