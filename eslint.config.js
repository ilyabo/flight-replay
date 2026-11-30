module.exports = [
  { ignores: ['.next/', 'out/'] },
  ...require('eslint-config-next/core-web-vitals'),
  // The animation loop deliberately drives state from effects
  {
    files: ['components/FlightMap.tsx'],
    rules: {
      'react-hooks/set-state-in-effect': 'off',
      'react-hooks/immutability': 'off',
    },
  },
];
