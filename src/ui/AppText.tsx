import React, { FC } from 'react';
import { StyleSheet, Text, TextProps } from 'react-native';

interface Props extends TextProps {}

const AppText: FC<Props> = ({ children, style, ...props }) => {
  return (
    <Text {...props} style={[styles.text, style]}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  text: {
    color: '#ffffff',
  },
});

export default AppText;
