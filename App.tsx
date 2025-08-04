import React, { FC } from 'react';
import Home from './src/view/Home';
import { StatusBar } from 'react-native';

interface Props {}

const App: FC<Props> = () => {
  return (
    <>
      <StatusBar backgroundColor={'#181c14'} />
      <Home />;
    </>
  );
};

export default App;
