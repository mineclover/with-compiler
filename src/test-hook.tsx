// Test file for husky hook
import React from 'react';

function TestHook() {
  const [value, setValue] = React.useState(0);
  return <div>{value}</div>;
}

export default TestHook;
