import React from 'react';

export default class extends React.Component {
  static async getInitialProps({ res }) {
    res.setHeader('Content-Type', 'text/plain');
    res.write(`User-agent: *
Disallow: /`);
    res.end();
  }
}
