import Document, { Html, Head, Main, NextScript } from "next/document"; // Document imports

// Export with html lang for accessibility
export default class MerchWithDocument extends Document {
  render() {
    return (
      // Export page with explicit en lang
      <Html lang="en">
        {/* Inject head */}
        <Head>
          {/* Flag embedded mode before first paint. The page is static, so
              the server never sees the query string. */}
          <script
            dangerouslySetInnerHTML={{
              __html: `if (new URLSearchParams(location.search).has("embedded")) document.documentElement.dataset.embedded = "";`,
            }}
          />
        </Head>
        <body>
          {/* Inject body + scripts */}
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
