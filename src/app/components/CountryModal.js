import React, { useState } from 'react';
import {
  Keyboard,
  StyleSheet,
  FlatList,
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import GenericModal from './GenericModal';

import { wp, font, colors, addressBook } from '../utils';
import Input from './input/Input';

function CountryModal({ countryModal, setCountryModal, setCountry, setCountryError, data }) {
  const [searchText, setSearchText] = useState('');

  const [filteredItems, setFilteredItems] = useState([]);
  const search = (searchText) => {
    setSearchText(searchText);
    const filteredAddressBook = addressBook.filter((item) =>
      item.name.toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredItems(filteredAddressBook);
  };
  return (
    <GenericModal
      isVisible={countryModal}
      flex
      title="Seleccionar país"
      onClose={() => setCountryModal(false)}
    >
      <View style={{ paddingHorizontal: wp(15) }}>
        <Input
          placeholder="Buscar"
          onChangeText={search}
          value={searchText}
          color={colors.textColor}
        />
      </View>

      <FlatList
        data={filteredItems && filteredItems.length > 0 ? filteredItems : data || addressBook || []}
        keyExtractor={(item, index) => index}
        renderItem={({ item }) => {
          return (
            <TouchableOpacity
              style={styles.container}
              onPress={() => {
                setCountry(item), setCountryError(false), setCountryModal(false);
                setSearchText('');
                setFilteredItems([]);
              }}
            >
              <Text style={{ ...font(400, 14, colors.textColor) }}>{item.name}</Text>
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
  },
});

export default CountryModal;
