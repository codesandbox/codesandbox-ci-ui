import React from 'react';

const styles = `
  html, body {
    margin: 0;
    min-height: 100vh;
    background-color: #040404;
    color: #fff;
    font-family: "Inter", Roboto, -apple-system, BlinkMacSystemFont, "Segoe UI",
      Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
  main {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    box-sizing: border-box;
  }
  section { max-width: 36rem; }
  h1 { font-size: 2rem; font-weight: 700; margin: 0 0 1rem; }
  p { color: rgba(255, 255, 255, 0.8); line-height: 1.6; margin: 0 0 1rem; }
  a { color: #6CC7F6; }
  code {
    background-color: #242424;
    border-radius: 4px;
    padding: 0.1rem 0.3rem;
    font-size: 0.875em;
  }
`;

const DeprecatedPage = () => (
  <main>
    <style>{styles}</style>
    <section>
      <h1>CodeSandbox CI has been deprecated</h1>
      <p>
        CodeSandbox CI is no longer available. It does not run builds any more,
        and links to previous builds and packages no longer work.
      </p>
      <p>
        If you still have the CodeSandbox CI GitHub App installed, you can
        uninstall it from your{' '}
        <a href="https://github.com/settings/installations">
          GitHub installation settings
        </a>{' '}
        (or your organization&apos;s settings), and remove the{' '}
        <code>.codesandbox/ci.json</code> file from your repository.
      </p>
      <p>Thank you to everyone who used CodeSandbox CI.</p>
    </section>
  </main>
);

export default DeprecatedPage;
