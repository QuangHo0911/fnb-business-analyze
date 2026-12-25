/**
 * Cryptographic SHA-256 helpers for strict HUM-01..06 approval provenance.
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

export function sha256File(absPath) {
  const buf = fs.readFileSync(absPath);
  return crypto.createHash('sha256').update(buf).digest('hex');
}

export function verifyArtifactHashes(projectDir, artifactHashes) {
  const errors = [];
  if (!artifactHashes || typeof artifactHashes !== 'object' || Array.isArray(artifactHashes)) {
    return ['artifactHashes must be a non-empty object mapping relative paths to 64-hex SHA-256 digests.'];
  }
  const entries = Object.entries(artifactHashes);
  if (entries.length === 0) {
    return ['artifactHashes must include at least 1 hashed artifact.'];
  }
  for (const [relPath, expected] of entries) {
    if (path.isAbsolute(relPath) || relPath.startsWith('..') || relPath.includes('\\')) {
      errors.push(`artifactHashes path must be repo-relative POSIX path: "${relPath}"`);
      continue;
    }
    if (typeof expected !== 'string' || !/^[a-f0-9]{64}$/.test(expected)) {
      errors.push(`artifactHashes["${relPath}"] must be a 64-char lowercase hex SHA-256 digest.`);
      continue;
    }
    const full = path.resolve(projectDir, relPath);
    if (!full.startsWith(path.resolve(projectDir) + path.sep)) {
      errors.push(`artifactHashes path escapes projectDir: "${relPath}"`);
      continue;
    }
    if (!fs.existsSync(full) || !fs.statSync(full).isFile()) {
      errors.push(`Hashed artifact missing on disk: "${relPath}"`);
      continue;
    }
    const actual = sha256File(full);
    if (actual !== expected) {
      errors.push(`SHA-256 mismatch for "${relPath}": expected ${expected.slice(0, 12)}…, got ${actual.slice(0, 12)}…`);
    }
  }
  return errors;
}
