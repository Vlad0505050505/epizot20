import { Fragment } from 'react/jsx-runtime';
import { useSelector } from 'react-redux';

import Counter from './components/Counter';
import Header from './components/Header';
import Auth from './components/Auth';
import UserPrfile from './components/UserProfile'
function App() {
  const isAuth = useSelector(state => state.auth.isAuthenticated);
  return (
    <Fragment>
      <Header/>
      {!isAuth && <Auth/>}
      {isAuth && <UserPrfile/>}
      <Counter />
    </Fragment>
    
  );
}

export default App;
