import React from 'react';
import { AppProps } from 'next/app';
import Head from 'next/head';

export default function CodeSandboxCI({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>CodeSandbox CI (deprecated)</title>
        <link rel="icon" type="image/x-icon" href="/static/favicon.ico" />
        <meta name="robots" content="noindex" />
        <meta
          name="description"
          content="CodeSandbox CI has been deprecated and is no longer available."
        />
      </Head>
      <Component {...pageProps} />
    </>
  );
}
