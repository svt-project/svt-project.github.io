import type { GuideSection } from './guide-model.ts';

export const appendix: GuideSection = {
  id: 'renderer-notes',
  title: 'Appendix',
  intro: (
    <p>
      These notes cover <a href="https://github.com/svt-project/svt-spec/releases/tag/v1.0.0">SVT 1.0.0</a>.
      We tested the guide in Chromium 159.0.8154.6, Firefox 159.0 and WebKit 27.2 on macOS.
      Check print output, PDF exports and other font installations separately.
    </p>
  ),
  entries: [
    {
      id: 'newline-handling',
      title: 'Newline handling and escaping',
      content: (
        <>
          <p>
            A line feed is one character. A backslash followed by the letter n is two.
            SVT preserves the string it receives. The application chooses the editor and
            the SVG viewer decides where to draw each character.
          </p>
          <table>
            <caption>Entering a break or a literal <code>\n</code></caption>
            <thead>
              <tr><th scope="col">Input</th><th scope="col">Line feed</th><th scope="col">Literal <code>\n</code></th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Text area</th><td>Press Return</td><td>Type <code>\n</code></td></tr>
              <tr><th scope="row">JSON string</th><td><code>"A\nB"</code></td><td><code>"A\\nB"</code></td></tr>
              <tr><th scope="row">SVG source</th><td><code>A&amp;#10;B</code></td><td><code>A\nB</code></td></tr>
            </tbody>
          </table>
          <p>
            Let the JSON or XML parser decode its own syntax once. Pass the resulting string
            directly to SVT. Guessing that every <code>\n</code> means a break could corrupt a
            path like <code>C:\notes</code>. A line feed can survive binding even when the viewer
            draws a single line.
          </p>
          <table>
            <caption>Lines drawn for one embedded line feed with <code>pre</code>, <code>pre-line</code> or <code>pre-wrap</code></caption>
            <thead>
              <tr><th scope="col">Browser</th><th scope="col">Lines</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Chromium 159.0.8154.6</th><td>1</td></tr>
              <tr><th scope="row">Firefox 159.0</th><td>2</td></tr>
              <tr><th scope="row">WebKit 27.2</th><td>1</td></tr>
            </tbody>
          </table>
          <p>
            With <code>white-space: normal</code>, all three browsers drew one line.
            For a reliable break, position the second line with its own <code>tspan</code>{' '}
            and explicit <code>x</code> and <code>y</code> coordinates. All three browsers
            drew two lines with that layout.
          </p>
          <p>
            <strong>Watch this space.</strong>{' '}
            <a href="https://www.w3.org/TR/SVG2/text.html#TextLayoutPreMultiline">SVG 2 §11.6.1</a> describes
            forced line breaks with <code>pre</code> and <code>pre-line</code>. The{' '}
            <a href="https://www.w3.org/TR/SVG2/text.html#TextWhiteSpace">SVG whitespace rules</a> refer to{' '}
            <a href="https://www.w3.org/TR/css-text-3/#white-space-property">CSS Text</a> for <code>pre-wrap</code>.
            The <a href="https://www.w3.org/TR/SVG2/text.html#InlineSize">inline-size property</a> sets
            the available width for wrapping. Retest when your viewer changes.
          </p>
        </>
      ),
    },
    {
      id: 'command-line',
      title: 'Inspect and bind from the command line',
      content: (
        <>
          <p>
            With the <a href="https://github.com/svt-project/svt-dotnet/blob/master/docs/authoring.md#try-a-template-first">SVT .NET CLI</a>{' '}
            installed, save your SVG as <code>template.svg</code>. List its input keys, kinds
            and defaults before preparing replacements.
          </p>
          <pre><code>svt inspect template.svg --format json</code></pre>
          <p>
            For a text input named <code>title</code>, save this request as <code>bindings.json</code>.
            Replace <code>title</code> with a text key from your inventory. Omitted keys retain
            their authored values.
          </p>
          <pre><code>{JSON.stringify({
            bindings: [{ key: 'title', kind: 'text', value: 'North Pier' }],
          }, null, 2)}</code></pre>
          <p>Write the result to a separate file and open it in your target viewer.</p>
          <pre><code>svt bind template.svg --bindings bindings.json --output result.svg</code></pre>
        </>
      ),
    },
  ],
};
