# NPM Trusted Publisher Setup

This package uses NPM's Trusted Publishers feature for secure, token-free publishing from GitHub Actions.

## Setup Instructions

### 1. Go to NPM Package Settings

Visit: https://www.npmjs.com/package/@karmalicious/karma-api-js/access

(If package doesn't exist yet, you'll need to publish v0.1.0 manually first time)

### 2. Configure Trusted Publisher

1. Click on "Publishing access" or "Trusted publishers" section
2. Click "Add trusted publisher"
3. Fill in the details:
   - **Provider**: GitHub Actions
   - **GitHub Organization**: `karmadev`
   - **Repository**: `karma-api-js`
   - **Workflow**: `publish.yml`
   - **Environment**: (leave empty)

### 3. Save Configuration

Click "Add" to save the trusted publisher configuration.

## How It Works

- ✅ No NPM tokens needed in GitHub secrets
- ✅ GitHub generates short-lived tokens automatically via OIDC
- ✅ Includes provenance attestations for supply chain security
- ✅ Only the specified workflow can publish
- ✅ Audit trail of all publishes

## First Time Publishing

For the very first publish (v0.1.0), you may need to:

1. Manually publish once using an NPM token:
   ```bash
   npm login
   npm publish --access public
   ```

2. Then set up the trusted publisher as described above

3. All subsequent releases will use the trusted publisher

## Publishing New Versions

Simply create and push a git tag:

```bash
git tag v0.1.1
git push origin v0.1.1
```

GitHub Actions will automatically:
1. Fetch the latest OpenAPI spec from production
2. Generate the SDK
3. Build TypeScript
4. Publish to NPM with provenance

## References

- [NPM Trusted Publishers Documentation](https://docs.npmjs.com/trusted-publishers)
- [GitHub OIDC Documentation](https://docs.github.com/en/actions/deployment/security-hardening-your-deployments/about-security-hardening-with-openid-connect)
