import { Image, View , StyleSheet } from 'react-native'
import { useEffect } from 'react';
function IntroScreen({navigation}){

     useEffect(() => {
        const timer = setTimeout(() => {
        navigation.replace("login"); // go to login after 2 sec
        }, 2000);

        return () => clearTimeout(timer); // cleanup
    }, []);
    
    return(
        <View style={styles.container}>
            <Image  
            source={ require('../../assets/Zomato-Logo.png')}
            style={styles.img}
            />
        </View>
    )
}


const styles = StyleSheet.create({
    container : {
        flex : 1,
        justifyContent : 'center',
        alignItems : 'center',
        backgroundColor : 'white'
    },
    img : {
        height : 400,
        width : '100%'
    }
})
export default IntroScreen

