import React, { FC } from 'react';
import { View, StyleSheet } from 'react-native';
import Page from '../ui/Page';
import FirstVisit from '../compoents/FirstVisit';

interface Props {}

const Home: FC<Props> = () => {
  return (
    <Page style={styles.container}>
      <FirstVisit />
    </Page>
  );
};

const styles = StyleSheet.create({
  container: {},
  txt: {
    color: 'red',
  },
});

export default Home;
