import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Image, FlatList } from 'react-native';
import ModalComponent from '../../../components/GenericModal/ModalComponent';
import { colors, font, hp, wp, pixel, dimens } from '../../../utils';
import { CloseIconCircle, Input } from '../../../components';
import { Checkbox } from 'react-native-paper';
import { useTranslation } from 'react-i18next';

function MedicalHistoryDropdown({
  modalVisible,
  setModalVisible,
  selectedData,
  setSelectedData,
  onClose,
  data,
  title,
}) {
  const [filteredItems, setFilteredItems] = useState([]);
  const [selectedItems, setSelectedItems] = useState(selectedData);
  const [searchText, setSearchText] = useState('');
  const { t } = useTranslation();
  const search = (searchText) => {
    setSearchText(searchText);
    const filteredAddressBook = data.filter((item) =>
      item.value.toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredItems(filteredAddressBook);
  };

  return (
    <ModalComponent
      isVisible={modalVisible}
      onClose={() => {
        setSelectedData(selectedItems), setModalVisible(false);
      }}
      keyboardShouldPersistTaps="always"
    >
      <View style={styles.iconContainer}>
        <TouchableOpacity onPress={onClose} style={[styles.closeIconContainer]}>
          <CloseIconCircle
            containerStyle={styles.closeCircleIcon}
            onPress={() => {
              setSelectedData(selectedItems), setModalVisible(false);
            }}
            iconSize={pixel(24)}
          />
        </TouchableOpacity>
      </View>
      <View
        style={{
          flex: 1,
          backgroundColor: colors.whiteColor,
          width: dimens.width,
          borderTopRightRadius: hp(20),
          borderTopLeftRadius: hp(20),
        }}
      >
        <View style={styles.heading}>
          <Text style={font(700, 16)}>{title}</Text>
        </View>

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
            const isChecked = selectedItems.map((item) => item.key).includes(item.key);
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
      </View>
    </ModalComponent>
  );
}

const styles = StyleSheet.create({
  heading2: { ...font(500, 16), textAlign: 'center', marginTop: 10 },
  heading: {
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomColor: '#ddd',
    borderBottomWidth: 1,
    paddingVertical: 10,
  },
  countries: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    paddingBottom: 30,
    paddingTop: 20,
  },
  country: {
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 3,
    elevation: 5,
    shadowColor: '#000',
  },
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
    gap: pixel(10),
  },
  inputContainer: { paddingHorizontal: wp(15), paddingVertical: 5 },
  iconContainer: {
    marginTop: 50,
    display: 'flex',
    justifyContent: 'flex-start',
    width: dimens.width,
    alignItems: 'flex-end',
    paddingRight: 20,
    marginBottom: 7,
  },
  closeIconContainer: {
    borderRadius: 5,
    padding: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeCircleIcon: {
    backgroundColor: colors.whiteColor,
    height: pixel(34),
    width: pixel(34),
  },
});
export default MedicalHistoryDropdown;
