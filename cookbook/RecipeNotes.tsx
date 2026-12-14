export const recipeNotes = {
  fontFallback: {
    title: 'How much room does a fallback font need?',
    content: (
      <>
        <p>
          This label is 620 units wide. The name uses <code>Georgia,serif</code> at 52 units.
          In the template editor, replace <code>Georgia</code> with a missing family name
          and keep <code>serif</code> to try the fallback.
        </p>
        <table>
          <caption>Text width in SVG units, rounded to the nearest unit</caption>
          <thead>
            <tr><th scope="col">Place</th><th scope="col">Georgia</th><th scope="col">Fallback serif</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">Flores</th><td>143</td><td>130</td></tr>
            <tr><th scope="row">Northumberland Passenger Terminal</th><td>859</td><td>764–768</td></tr>
            <tr><th scope="row">Empty string</th><td>0</td><td>0</td></tr>
            <tr><th scope="row">São Tomé 港</th><td>292</td><td>273–277</td></tr>
          </tbody>
        </table>
        <p>
          The long name overflowed in every browser we tested. Clearing the field left the
          registration marks in place. A viewer can choose a fallback for just one character,
          so test the scripts your readers use.
        </p>
      </>
    ),
  },
  proportionalSizing: {
    title: 'Calculate a smaller font size for both lines',
    content: (
      <p>
        The horizontal rules span 560 units. After the font loads, measure both lines at the
        original size of 54. If the wider line exceeds 560 units, use{' '}
        <code>54 × 560 / wider line width</code> for both lines. A width of 672 gives a size
        of 45. Leave shorter or empty titles at 54. If the result is too small to read, move
        a word to the other line. The preview uses the size you set in the SVG.
      </p>
    ),
  },
  lineBreaks: {
    title: 'Why the signs may show one line',
    content: (
      <p>
        The cookbook shows a text area because the default contains a line feed. Each sign
        requests <code>white-space: pre-wrap</code>. Firefox drew two lines in our test,
        while Chromium and WebKit drew one. See the{' '}
        <a href="#newline-handling">escaping examples and browser results</a> or try the{' '}
        <a href="#two-line-title">two-line title</a> to position each line explicitly.
      </p>
    ),
  },
  cropComparison: {
    title: 'Compare the crops with a second image',
    content: (
      <p>
        Look for the sun in the 960 × 540 headland. It disappears in the top-left crop,
        stays round in the bottom-right crop and becomes tall and narrow in the stretched
        frame. Switch to the 480 × 660 beacon. The square frames now crop vertically, and
        stretching makes the sun wide and short. All three browsers showed the same changes.
      </p>
    ),
  },
  editorExport: {
    title: 'Check a saved or optimized copy',
    content: (
      <ol>
        <li>Download this template and save a copy in your SVG editor. If you distribute an
          optimized export, check that file too.</li>
        <li>Choose <strong>Edit full template</strong> and paste in each saved SVG. Check that
          “Trip details” still lists Passenger name and Destination in that order, with Panel
          color under “Appearance.” Compare the help text and defaults too.</li>
        <li>Edit and reset each field. If a field disappears, check its <code>data-svt-*</code>{' '}
          hook and the root’s <code>data-svt-version</code>. For changes to labels or groups,
          check the <code>svt:inputs</code> metadata and its namespace. An editor can remove
          a hook or turn text into paths without changing the appearance.</li>
      </ol>
    ),
  },
};
