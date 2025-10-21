import { Tabs } from 'expo-router';
import React from 'react';

import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useSidebar } from '@/contexts/sidebar-context';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const { openSidebar } = useSidebar();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        // hide the header completely
        headerShown: false,  
        // Remove this from here to prevent a header rendering
        // headerLeft: () => (
        //   <TouchableOpacity onPress={openSidebar} style={{ marginLeft: 16, padding: 8 }}>
        //     <IconSymbol size={24} name="line.horizontal.3" color={Colors[colorScheme ?? 'light'].text} />
        //   </TouchableOpacity>
        // ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home', // tab label only
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore', // tab label only
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      />
    </Tabs>
  );
}
