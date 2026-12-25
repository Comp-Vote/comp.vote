import "styles/global.scss"; // Global styles
import { Analytics } from 'node_modules/@vercel/analytics/dist/react/index.js';

// Application
export default function CompVote({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <Analytics />
    </>
  );
}
