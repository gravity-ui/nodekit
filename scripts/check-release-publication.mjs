import {execFileSync} from 'node:child_process';
import {appendFileSync, readFileSync} from 'node:fs';

const {name, version} = JSON.parse(readFileSync('package.json', 'utf8'));
const stableVersion = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
if (name !== '@gravity-ui/nodekit' || !stableVersion.test(version)) {
    throw new Error('Expected a stable @gravity-ui/nodekit version');
}

const tags = execFileSync('git', ['tag', '--points-at', process.env.GITHUB_SHA], {
    encoding: 'utf8',
})
    .trim()
    .split('\n');
if (!tags.includes(`v${version}`)) {
    console.info('This commit is not tagged for release');
    process.exit(0);
}

const tarball = process.argv[2];
if (tarball) {
    const packed = JSON.parse(execFileSync('tar', ['-xOzf', tarball, 'package/package.json']));
    if (packed.name !== name || packed.version !== version) {
        throw new Error(`Expected the tarball to contain ${name}@${version}`);
    }
}

const registry = `https://registry.npmjs.org/${encodeURIComponent(name)}`;
const response = await fetch(`${registry}/${version}`, {signal: AbortSignal.timeout(30000)});
if (response.status === 200) {
    console.info(`${name}@${version} is already published`);
    process.exit(0);
}
if (response.status !== 404) {
    throw new Error(`Cannot verify npm version: HTTP ${response.status}`);
}

const latestResponse = await fetch(`${registry}/latest`, {signal: AbortSignal.timeout(30000)});
if (!latestResponse.ok) {
    throw new Error(`Cannot verify npm latest: HTTP ${latestResponse.status}`);
}
const {version: latest} = await latestResponse.json();
if (!stableVersion.test(latest)) {
    throw new Error(`Expected a stable npm latest version, got ${latest}`);
}
const targetParts = version.split('.').map(BigInt);
const latestParts = latest.split('.').map(BigInt);
const difference = targetParts.findIndex((part, index) => part !== latestParts[index]);
if (difference === -1 || targetParts[difference] < latestParts[difference]) {
    throw new Error(`Refusing to replace npm latest ${latest} with ${version}`);
}

appendFileSync(process.env.GITHUB_OUTPUT, 'publish=true\n');
