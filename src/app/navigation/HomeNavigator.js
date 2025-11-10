import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { homeNavigatorScreen } from './routes';
const Stack = createStackNavigator();
function HomeNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {Object.entries(homeNavigatorScreen).map(([screenName, ScreenComponent], key) => (
        <Stack.Screen key={key} name={screenName} component={ScreenComponent} />
      ))}
    </Stack.Navigator>
  );
}
export default HomeNavigator;
