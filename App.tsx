
import { NavigationContainer } from '@react-navigation/native'
import React from 'react'
import Routes from './src/routes'
import { PaperProvider } from 'react-native-paper'
import { LogBox } from 'react-native'
import { Provider } from 'react-redux';
import store from './src/redux/RootStore'
LogBox.ignoreAllLogs()
const App = () => {
  return (
    <Provider store={store}>
    <NavigationContainer>
      <PaperProvider>
        <Routes />
      </PaperProvider>
    </NavigationContainer>
    </Provider>
  )
}

export default App