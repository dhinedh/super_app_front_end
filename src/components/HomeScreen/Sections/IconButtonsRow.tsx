import React from 'react';
import {StyleSheet} from 'react-native';
import {FlatList} from 'react-native-gesture-handler';
import {CompositeNavigationProp} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {StackNavigationProp} from '@react-navigation/stack';
import {EcommerceTabParamList, RootStackParamList} from '../../../types/navigation';
import homeScreenText from '../../../static/json/homeScreenText.json';
import {IconButtons} from './IconButtons';

// Composite navigation type
type IconButtonsNavigationProp = CompositeNavigationProp<
  NativeStackNavigationProp<EcommerceTabParamList, 'HomeTab'>,
  StackNavigationProp<RootStackParamList>
>;

interface IconButtonsRowProps {
  navigation: IconButtonsNavigationProp;
}

export const IconButtonsRow: React.FC<IconButtonsRowProps> = ({navigation}) => {
  const buttonList = Object.values(homeScreenText.iconButtons);

  const handleButtonPress = (navigateTo?: string) => {
    if (!navigateTo) return;

    // Navigate to parent stack screens (like Consulting)
    if (navigateTo === 'Consulting') {
      navigation.navigate('Consulting');
    } 
    // Navigate to tab screens within EcommerceTab
    else if (navigateTo === 'AllCategory' || navigateTo === 'HomeTab') {
      navigation.navigate(navigateTo as keyof EcommerceTabParamList);
    }
    // Add other navigation cases as needed
  };

  return (
    <FlatList
      data={buttonList}
      horizontal
      keyExtractor={(item, index) => item.id?.toString() || index.toString()}
      contentContainerStyle={styles.iconButtonsRow}
      showsHorizontalScrollIndicator={false}
      renderItem={({item}) => (
        <IconButtons
          buttonText={item.text}
          buttonIconName={item.icon}
          iconType={item.iconType as 'entypo' | 'fontawesome6'}
          backgroundColor={item.backgroundColor}
          onPress={() => handleButtonPress(item.navigateTo)}
        />
      )}
    />
  );
};

const styles = StyleSheet.create({
  iconButtonsRow: {
    paddingVertical: 8,
  },
});