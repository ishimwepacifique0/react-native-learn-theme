import { createStackNavigator } from "@react-navigation/stack"
import { LoginScreen } from "../screen/loginScreen";
import { SignUpScreen } from "../screen/SignUpScreen";
import { WelcomeScreen } from "../screen/Welcome";



const Tab = createStackNavigator();
export default function StackNavigation(){
    return(
        <>
        <Tab.Navigator screenOptions={{headerShown:false}} initialRouteName="Login">
            <Tab.Screen name="Welcome" component={WelcomeScreen}/>
            <Tab.Screen name="Login" component={LoginScreen}/>
            <Tab.Screen name="SignUp" component={SignUpScreen}/>
        </Tab.Navigator>
        
        </>

    )
}