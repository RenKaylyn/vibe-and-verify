import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const html = readFileSync(new URL('./handoff.html', import.meta.url), 'utf8');
const source = html.match(/<script>([\s\S]*?)<\/script>/)[1];

// Run the page's actual script with small stand-ins for browser APIs.
// Nothing is written to the machine's clipboard or downloads folder.
function setup() {
  const nodes = {};
  const output = {};
  for (const [, id] of html.matchAll(/ id="([^"]+)"/g)) {
    const handlers = {};
    nodes[id] = {
      value: '', textContent: '', focus() {},
      addEventListener(event, fn) { (handlers[event] ??= []).push(fn); },
      async emit(event) {
        await this['on' + event]?.();
        for (const fn of handlers[event] ?? []) fn();
      }
    };
  }
  const context = {
    document: {
      getElementById: id => nodes[id],
      body: { append() {} },
      createElement: () => ({
        click() { output.name = this.download; output.href = this.href; },
        remove() {}
      }),
      createRange: () => ({selectNodeContents(el) { this.node = el; }})
    },
    navigator: {clipboard: {writeText(text) { output.copy = text; }}},
    window: {
      addEventListener() {},
      getSelection: () => ({
        removeAllRanges() {},
        addRange(range) { output.selected = range.node.textContent; }
      })
    },
    Blob,
    URL: {createObjectURL(blob) { output.file = blob; return 'blob:example'; }},
    setTimeout() {},
    confirm: () => false
  };
  runInNewContext(source, context);
  return {nodes, output, context};
}

test('blank input and scratchpad alone cannot create a note', async () => {
  const {nodes, output} = setup();
  nodes.scratch.value = 'Ignore me';
  nodes.goal.value = '   \n';
  await nodes.goal.emit('input');
  assert.equal(nodes.preview.textContent, '');
  assert.equal(nodes.save.disabled, true);
  assert.equal(nodes.copy.disabled, true);
  await nodes.save.emit('click');
  assert.equal(output.file, undefined);
});

test('only named fields appear, even if the record gains a new field', () => {
  const {context} = setup();
  assert.equal(context.formatNote({
    next: ' Try again. ', goal: ' Test 🌱 ', scratch: 'private', newField: 'also private'
  }), '# Next session\n\n## Goal\n\nTest 🌱\n\n## Next step\n\nTry again.\n');
});

test('preview, copy and download match after edits and omit scratch text', async () => {
  const {nodes, output} = setup();
  nodes.scratch.value = 'DO NOT INCLUDE';
  await nodes.example.emit('click');
  assert.equal(nodes.copy.disabled, false);
  nodes.next.value = 'Try <b>literal</b>\nTry café';
  await nodes.next.emit('input');
  const expected = nodes.preview.textContent;
  assert.ok(expected.includes('Try <b>literal</b>\nTry café'));
  assert.ok(!expected.includes(nodes.scratch.value));
  assert.equal(nodes.scratch.value, 'DO NOT INCLUDE');
  await nodes.copy.emit('click');
  await nodes.save.emit('click');
  assert.equal(output.copy, expected);
  assert.equal(output.href, 'blob:example');
  assert.equal(output.name, 'RESUME.md');
  assert.equal(await output.file.text(), expected);
});

test('declining the example keeps work intact', async () => {
  const {nodes} = setup();
  nodes.state.value = 'Unfinished draft';
  await nodes.state.emit('input');
  await nodes.example.emit('click');
  assert.equal(nodes.state.value, 'Unfinished draft');
  assert.equal(nodes.goal.value, '');
});

test('clearing the example preserves the scratchpad', async () => {
  const {nodes} = setup();
  nodes.scratch.value = 'Loose thoughts';
  await nodes.example.emit('click');
  assert.ok(nodes.preview.textContent.includes('reading list'));
  await nodes.example.emit('click');
  assert.equal(nodes.preview.textContent, '');
  assert.equal(nodes.scratch.value, 'Loose thoughts');
});

test('clipboard denial selects only the preview for manual copying', async () => {
  const {nodes, output, context} = setup();
  context.navigator.clipboard.writeText = async () => { throw Error('denied'); };
  nodes.scratch.value = 'Omit this';
  nodes.goal.value = 'Check fallback';
  await nodes.goal.emit('input');
  await nodes.copy.emit('click');
  assert.equal(output.selected, '# Next session\n\n## Goal\n\nCheck fallback\n');
  assert.ok(nodes.status.textContent.includes('manually'));
});
