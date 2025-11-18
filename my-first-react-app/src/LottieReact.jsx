// LottieReact.jsx

import React from 'react';
import { useLottie } from 'lottie-react';

/**
 * A component to display a Lottie animation.
 *
 * @param {object} props
 * @param {object} props.animationData - The parsed JSON data for the Lottie animation.
 * @param {string} props.animationFileName - The name of the animation file (for local asset path).
 */
const LottieReact = ({ animationData, animationFileName }) => {
  // 1. Define Lottie Options
  // Use 'animationData' prop if provided (for .json)
  // NOTE: For a .lottie file, you would typically fetch it first and then pass the parsed JSON.
  // We'll primarily use the animationData prop for simplicity with a local file.
  const options = {
    animationData: animationData,
    loop: true,
    autoplay: true,
    // You can set initial segment here if needed:
    // segments: [0, 100], 
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid slice' // Scale to fill
    }
  };

  // 2. Use the useLottie hook
  const { View } = useLottie(options);

  // 3. Render the animation view
  // Add styling for control
  const style = {
    height: 300,
    width: 300,
    margin: 'auto', // Center the animation
  };

  return (
    <div style={style}>
      <h2>Lottie Animation: {animationFileName}</h2>
      {View}
    </div>
  );
};

export default LottieReact;