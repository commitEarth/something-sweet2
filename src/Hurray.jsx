import React from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const App = () => {
  return (
    <DotLottieReact
    style={{ position:"absolute", fontSisze:"3rem", left:"0" ,top:"100px"}}
      src="https://lottie.host/1aaaf00c-a559-4d93-94ea-a94029fd2bd3/01kp6zHbZq.lottie"
      loop
      autoplay
    />
  );
};

export default App;