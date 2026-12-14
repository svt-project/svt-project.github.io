import { LinkedHeading } from './GuideNavigation.tsx';

export function RendererNotes({ interactive }: { interactive: boolean }) {
  return (
    <section className="renderer-notes" aria-labelledby="renderer-notes">
      <LinkedHeading as="h2" id="renderer-notes" title="Checking a template" interactive={interactive} />
      <p>
        These recipes use <a href="https://github.com/svt-project/svt-spec/releases/tag/v1.0.0">SVT 1.0.0</a>.
        The observations below come from Chromium 159.0.8154.6, Firefox 159.0, and WebKit 27.2 on macOS.
        Print, PDF export, and other font installations need their own visual check.
      </p>
      <LinkedHeading as="h3" id="newline-handling" title="Newline handling and escaping" interactive={interactive} />
      <p>
        In the <a href="#multiline-input">harbor notice</a>, both signs contain a line feed
        between “Board at” and “East Pier.” The SVG spells that character <code>&amp;#10;</code>.
        The cookbook offers a text area because the default contains a break. SVT 1.0 leaves
        the choice of editor to the application.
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
        <caption>Lines per sign with <code>pre</code>, <code>pre-line</code> or <code>pre-wrap</code></caption>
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
        With <code>white-space: normal</code>, all three drew one line. With a positioned{' '}
        <code>tspan</code> on the second line, all three drew two lines. For a reliable break, use
        the <a href="#two-line-title">two-line title</a> with a separate key and position
        for each line. Check the result in your export tool too.
      </p>
      <p>
        <strong>Watch this space.</strong>{' '}
        <a href="https://www.w3.org/TR/SVG2/text.html#TextLayoutPreMultiline">SVG 2 §11.6.1</a> describes
        forced line breaks with <code>pre</code> and <code>pre-line</code>. The{' '}
        <a href="https://www.w3.org/TR/SVG2/text.html#TextWhiteSpace">SVG whitespace rules</a> refer to{' '}
        <a href="https://www.w3.org/TR/css-text-3/#white-space-property">CSS Text</a> for <code>pre-wrap</code>.
        The <a href="https://www.w3.org/TR/SVG2/text.html#InlineSize">inline-size property</a> sets
        the available width for wrapping. Retest the signs when your viewer changes.
      </p>
      <h3>Leave room for font fallback</h3>
      <p>
        In the <a href="#text-anchor">centered label</a>, the name uses <code>Georgia,serif</code> at
        52 units. The label is 620 units wide. Here are the measured text advances, rounded to the
        nearest SVG unit. To try the fallback in the template editor, replace <code>Georgia</code>
        with a missing family name and keep <code>serif</code>.
      </p>
      <table>
        <caption>Width of the same binding with two font choices</caption>
        <thead><tr><th scope="col">Place</th><th scope="col">Georgia</th><th scope="col">Fallback serif</th></tr></thead>
        <tbody>
          <tr><th scope="row">Flores</th><td>143</td><td>130</td></tr>
          <tr><th scope="row">Northumberland Passenger Terminal</th><td>859</td><td>764–768</td></tr>
          <tr><th scope="row">Empty string</th><td>0</td><td>0</td></tr>
          <tr><th scope="row">São Tomé 港</th><td>292</td><td>273–277</td></tr>
        </tbody>
      </table>
      <p>
        The long name overflowed in every run. Clearing the field removed the lettering and left
        the registration marks in place. A renderer can select another font for an individual glyph,
        so check names that use the scripts your readers will enter.
      </p>
      <h3>Scale a long title proportionally</h3>
      <p>
        For the <a href="#two-line-title">two-line sign</a>, the space between the ends of the
        rules is 560 units. An application can measure both lines at 54 units after the font loads.
        When the wider line exceeds 560 units, set the shared font size to{' '}
        <code>54 × 560 / wider line width</code>. A width of 672 gives a size of 45. Leave
        shorter or empty titles at 54. If the result is too small to read, change the break.
        This fitting step belongs to the application. The SVG preview uses the size you specify.
      </p>
      <h3>Check the crop with a second image</h3>
      <p>
        In the <a href="#align-image">corner comparison</a>, all three renderers cropped the
        960 × 540 headland horizontally and the 480 × 660 beacon vertically. The headland sun
        disappeared in the top-left crop and stayed round in the bottom-right crop. Stretching
        the whole headland made the sun tall and narrow. The same stretch made the beacon sun
        wide and short.
      </p>
      <h3>Check an editor save and export</h3>
      <ol>
        <li>
          Download the <a href="recipes/organize-form-fields.svg" download>grouped form template</a>.
          Save a copy in your SVG editor. If you distribute an optimized export, check that file too.
        </li>
        <li>
          Paste each saved file into the <a href="#organize-form-fields">grouped form’s template editor</a>.
          Compare the fields, their labels, defaults, help text, and order with the original.
          The passenger and destination fields belong under “Trip details” and the panel color under “Appearance.”
        </li>
        <li>
          Bind each field and reset it. If a field is missing, inspect its <code>data-svt-*</code> attribute
          and the root’s <code>data-svt-version</code>. If a label or group changed, compare the
          <code>svt:inputs</code> metadata and its namespace. A visually identical export can lose a
          hook or convert editable text to paths.
        </li>
      </ol>
      <p>
        To inspect the input inventory and bind a downloaded template from the command line,
        see the <a href="https://github.com/svt-project/svt-dotnet/blob/master/docs/authoring.md#try-a-template-first">.NET authoring walkthrough</a>.
      </p>
    </section>
  );
}
