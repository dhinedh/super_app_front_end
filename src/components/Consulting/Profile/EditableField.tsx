import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './EditableFieldStyles';

interface EditableFieldProps {
  label: string;
  value: string;
  onEdit?: () => void;
}

const EditableField = ({ label, value, onEdit }: EditableFieldProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>{label}</Text>
        <TouchableOpacity onPress={onEdit}>
          <Text style={styles.editText}>Edit</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
};

export default EditableField;