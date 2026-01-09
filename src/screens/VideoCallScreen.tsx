// /* src/screens/VideoCallScreen.tsx */
// import React from 'react';
// import { View, Text, StyleSheet } from 'react-native';
// import TopNavigationBar from '../components/TopNavigationBar';
// import { DrawerNavigationProp } from '@react-navigation/drawer';
// import { DrawerParamList } from '../routing/DrawerNavigator';

// type Props = {
//   navigation: DrawerNavigationProp<DrawerParamList, 'VideoCall'>;
// };

// export default function VideoCallScreen({ navigation }: Props) {
//   return (
//     <View style={styles.container}>
//       <TopNavigationBar navigation={navigation} showDrawer={true} appName="MyApp" />
//       <View style={styles.content}>
//         <Text style={styles.title}>Video Call Screen</Text>
//         <Text>This is the Video Call screen.</Text>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   content: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 10,
//   },
// });