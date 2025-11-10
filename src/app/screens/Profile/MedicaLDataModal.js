import { StyleSheet, Text, View, FlatList } from 'react-native';
import React, { useState } from 'react';
import GenericModal from '../../components/GenericModal';
import { Input } from '../../components';
import { colors, wp, font } from '../../utils';
import { TouchableOpacity } from 'react-native';
import { Checkbox } from 'react-native-paper';
import { useTranslation } from 'react-i18next';

export default function MedicaLDataModal({
  title = '',
  modalVisible,
  setModalVisible,
  data,
  selectedData,
  setSelectedData,
}) {
  const [selectedItems, setSelectedItems] = useState(selectedData);
  const [searchText, setSearchText] = useState('');
  const { t } = useTranslation();

  const [filteredItems, setFilteredItems] = useState([]);
  const search = (searchText) => {
    setSearchText(searchText);
    const filteredAddressBook = data.filter((item) =>
      item.value.toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredItems(filteredAddressBook);
  };

  return (
    <GenericModal
      isVisible={modalVisible}
      flex
      title={title}
      onClose={() => {
        setSelectedData(selectedItems), setModalVisible(false);
      }}
    >
      <View style={styles.inputContainer}>
        <Input
          placeholder={t('search')}
          onChangeText={search}
          value={searchText}
          color={colors.textColor}
        />
      </View>

      <FlatList
        data={filteredItems && filteredItems.length > 0 ? filteredItems : data || []}
        keyExtractor={(item, index) => index}
        renderItem={({ item }) => {
          const isChecked = selectedItems.map((item) => item.value).includes(item.value);

          return (
            <TouchableOpacity
              style={styles.container}
              onPress={() => {
                const updatedItems = isChecked
                  ? selectedItems.filter((i) => i.key !== item.key)
                  : [...selectedItems, item];

                setSelectedItems(updatedItems);
              }}
            >
              <Checkbox.Android
                status={isChecked ? 'checked' : 'unchecked'}
                color={colors.mainColor}
              />
              <Text style={{ ...font(400, 14, colors.textColor) }}>{item.value}</Text>
            </TouchableOpacity>
          );
        }}
      />
    </GenericModal>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    borderWidth: 0.5,
    borderRadius: 5,
    marginVertical: 2,
    marginHorizontal: wp(16),
    backgroundColor: colors.boxColor,
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputContainer: { paddingHorizontal: wp(15), paddingVertical: 5 },
});
