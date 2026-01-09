import React, {useState} from 'react';
import {View, StyleSheet} from 'react-native';
import {FlatList} from 'react-native-gesture-handler';
import {PrimaryButton} from '../common/Buttons/PrimaryButton';
import {CustomCheckbox} from '../common/CustomCheckBox';

import categoriesData from '../../static/json/categories.json';
import CategoryFilterStyles from './CategoryFilterStyles';

export default function CategoryFilterScreen() {
  const categories = categoriesData.categories;

  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const toggleCategory = (id: number) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id],
    );
  };

  return (
    <View style={CategoryFilterStyles.container}>
      <FlatList
        data={categories}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <CustomCheckbox
            label={item.name}
            checked={selectedIds.includes(item.id)}
            onToggle={() => toggleCategory(item.id)}
            style={CategoryFilterStyles.checkboxListItem}
          />
        )}
        contentContainerStyle={CategoryFilterStyles.checkboxList}
        ItemSeparatorComponent={() => (
          <View style={CategoryFilterStyles.checkboxSeparator} />
        )}
      />
      <View style={CategoryFilterStyles.buttonWrapper}>
        <PrimaryButton buttonText="Apply" />
      </View>
    </View>
  );
}
