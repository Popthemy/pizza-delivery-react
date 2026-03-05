import { Outlet, useNavigation } from "react-router-dom"
import CartOverview from "../features/cart/CartOverview"
import Header from "./Header"
import Loader from "./Loader";


function AppLayout() {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";
  return (
    <div className="layout">
      <Header />
      {isLoading && <Loader />}

      <main>
        <Outlet />
      </main>

      <CartOverview />
    </div>
  );
}


/**
 * the outlet component is used to display 
 * a child component route within another 
 * component.
 */

export default AppLayout
