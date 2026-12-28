// 在任何工作目录运行。仅抓取主仓库 main，不切分支、不改动工作文件。
const { execFileSync } = require('node:child_process')
const path = require('node:path')

function git(...args) {
  return execFileSync('git', args, {
    cwd: path.resolve(__dirname, '..'),
    encoding: 'utf8', windowsHide: true, timeout: 60000,
    env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
    stdio: ['ignore', 'pipe', 'pipe']
  }).trimEnd()
}

function check() {
  const remotes = git('remote').split(/\r?\n/)
  const canonical = /^(?:https:\/\/github\.com\/|git@github\.com:|ssh:\/\/git@github\.com\/)JelsonWang\/dayu-campus(?:\.git)?\/?$/i
  const remote = ['upstream', 'origin'].find(r =>
    remotes.includes(r) && canonical.test(git('remote', 'get-url', r)))
  if (!remote) throw new Error('未找到指向 JelsonWang/dayu-campus 的 upstream 或 origin。')

  const ref = 'refs/remotes/' + remote + '/main'
  git('fetch', '--no-tags', '--no-recurse-submodules', remote, 'refs/heads/main:' + ref)
  if (git('rev-parse', '--is-shallow-repository') === 'true') {
    throw new Error('浅克隆缺少历史。请先在完整克隆中检查，或补齐历史后重试。')
  }
  const branch = git('branch', '--show-current')
  const status = git('status', '--porcelain=v1')
  console.log('GitHub ' + remote + '/main · ' + git('log', '-1', '--format=%h %s', ref))
  console.log(status ? '工作区有未提交改动，请保留。' : '工作区干净。')

  function compare(local, name) {
    git('merge-base', local, ref)
    const [ahead, behind] = git('rev-list', '--left-right', '--count', local + '...' + ref)
      .split(/\s+/).map(Number)
    const state = behind ? (ahead ? '双方都有新提交' : '主线有更新')
      : (ahead ? '已包含最新主线' : '与主线一致')
    console.log(name + ' · ' + state + ' · 领先 ' + ahead + '，落后 ' + behind)
    if (behind) console.log(git('log', '-5', '--oneline', local + '..' + ref))
  }
  compare('HEAD', '当前 ' + (branch || 'HEAD（分离）'))
  if (branch !== 'main' && git('branch', '--list', 'main', '--format=%(refname)')) {
    compare('refs/heads/main', '本地 main')
  }
}

try {
  check()
} catch (error) {
  const why = error.status !== undefined || error.code
    ? 'Git 操作失败，请核对网络、仓库地址和提交历史。' : error.message
  console.error('主线未核实。' + why)
  process.exitCode = 1
}
