import { readFileSync, existsSync } from 'node:fs';
import { strict as assert } from 'node:assert';

function testRootPackageJsonDeclaresAllWorkspaces() {
  const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
  assert(Array.isArray(pkg.workspaces), 'package.json doit définir un tableau workspaces');
  assert(pkg.workspaces.includes('web'), 'workspace web manquant');
  assert(pkg.workspaces.includes('mobile'), 'workspace mobile manquant');
  assert(pkg.workspaces.includes('backend'), 'workspace backend manquant');
  assert(pkg.workspaces.includes('extensions'), 'workspace extensions manquant');
}

function testEachSubProjectHasPackageJson() {
  for (const dir of ['web', 'mobile', 'backend', 'extensions']) {
    assert(existsSync(`${dir}/package.json`), `${dir}/package.json manquant`);
  }
}

function testGitignoreExists() {
  assert(existsSync('.gitignore'), '.gitignore manquant');
}

function testReadmeExists() {
  assert(existsSync('README.md'), 'README.md manquant');
}

testRootPackageJsonDeclaresAllWorkspaces();
testEachSubProjectHasPackageJson();
testGitignoreExists();
testReadmeExists();
console.log('Tous les tests de scaffolding passent.');
