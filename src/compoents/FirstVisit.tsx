import React, { FC } from 'react';
import { View, StyleSheet, Image, Pressable } from 'react-native';
import AppText from '../ui/AppText';
import Icon from '@react-native-vector-icons/entypo';
interface Props {
  onCaputrePress?(): void;
  onSelectPress?(): void;
}

const firstVisit: FC<Props> = ({ onCaputrePress, onSelectPress }) => {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image style={styles.heroImg} source={require('../source/dice.png')} />
      </View>
      <View style={styles.bottomContainer}>
        <View>
          <AppText style={styles.title}>The Dice Game</AppText>
          <AppText style={styles.subTitle}>
            Here's the corrected version of your code with
          </AppText>
        </View>
        <View style={styles.buttonContainer}>
          <Pressable onPress={onCaputrePress} style={styles.button}>
            <Icon name="camera" color={'#ffffff'} />
            <AppText>Capture</AppText>
          </Pressable>
          <Pressable onPress={onSelectPress} style={styles.button}>
            <Icon name="image" color={'#ffffff'} />
            <AppText style={styles.butTitle}>Select</AppText>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 20 },
  imageContainer: {
    flex: 1,
  },
  bottomContainer: {
    gap: 10,
    paddingBottom: 20,
  },
  heroImg: {
    margin: 'auto',
  },
  title: {
    fontSize: 24,
    textAlign: 'left',
  },
  subTitle: {
    fontSize: 18,
    textAlign: 'left',
    paddingTop: 5,
  },
  button: {
    flex: 1,
    backgroundColor: '#40423F',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 45,
    borderRadius: 8,
    gap: 5,
  },
  buttonContainer: {
    // flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 20,
  },
  butTitle: {
    fontSize: 16,
  },
});

export default firstVisit;
