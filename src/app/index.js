
import { Redirect } from "expo-router";
import { useAuth } from "../context/AuthContext";
import HomeScreen from "../screens/HomeScreen";

export default function Index() {
  const { loggedInUser } = useAuth();

  if (!loggedInUser) {
    return <Redirect href="/login" />;
  }

  return <HomeScreen />;
}
