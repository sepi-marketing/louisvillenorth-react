import React from 'react';
import { SplitText } from '../components/Motion.jsx';
import { Button, Truss } from '../components/Bits.jsx';

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="container">
        <p className="eyebrow">Error 404</p>
        <SplitText as="h1" text="This page took a wrong exit." className="display" immediate />
        <p>The page you’re looking for isn’t here. Head back to camp and pick a new route.</p>
        <Button to="/">Back to Home</Button>
      </div>
      <div className="notfound__truss"><Truss draw /></div>
    </section>
  );
}
