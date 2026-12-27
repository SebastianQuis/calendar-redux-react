
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { AppRouter } from './router/AppRouter';
import { store } from './store/store';
import { getEnvVariables } from './helpers/getEnvVariables';

export default function CalendarApp() {


  // Call the getEnvVariables function to log the environment variables
  getEnvVariables();


  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </Provider>

  )
}
