import { NativeTabs } from 'expo-router/unstable-native-tabs';
const Trigger = NativeTabs.Trigger as any;
import React from 'react';
import { useColorScheme } from 'react-native';

import { Colors } from '@/constants/theme';

export default function AppTabs() {
  const scheme = useColorScheme() ?? 'light';
  const colors = Colors[scheme];

  return (
    <NativeTabs
      backgroundColor={colors.background}
      indicatorColor={colors.backgroundElement}
      labelStyle={{ selected: { color: colors.text } }}>
      <Trigger name="index">
        <Trigger.Label>Home</Trigger.Label>
        <Trigger.Icon
          source={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </Trigger>

      <Trigger name="explore">
        <Trigger.Label>Explore</Trigger.Label>
        <Trigger.Icon
          source={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
        />
      </Trigger>
    </NativeTabs>
  );
}
