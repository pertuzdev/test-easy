import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Image, FlatList } from 'react-native';
import { colors, dimens, font, hp, pixel, wp } from '../../utils';
import countries from './countries';
import ModalComponent from '../../components/GenericModal/ModalComponent';
import { useTranslation } from 'react-i18next';

function CountryModal({ isVisible, setisVisible, setCountry, onClose }) {
  const [filteredItems, setFilteredItems] = useState([]);
  const { t } = useTranslation();

  return (
    <ModalComponent isVisible={isVisible} onClose={onClose} keyboardShouldPersistTaps="always">
      <View
        style={{
          flex: 1,
          backgroundColor: colors.whiteColor,
          width: dimens.width,
          marginTop: hp(100),
          borderTopRightRadius: hp(20),
          borderTopLeftRadius: hp(20),
        }}
      >
        <View style={styles.heading}>
          <Text style={font(700, 16)}>{t('country_modal.select_country')}</Text>
        </View>

        <FlatList
          data={filteredItems && filteredItems.length > 0 ? filteredItems : countries || []}
          keyExtractor={(item, index) => index}
          renderItem={({ item }) => {
            return (
              <TouchableOpacity
                style={styles.container}
                onPress={() => {
                  setCountry(item), setisVisible(false);

                  setFilteredItems([]);
                }}
              >
                <Image
                  source={item.flag}
                  style={{ width: 20, height: 20, marginBottom: 5, borderRadius: 25, marginTop: 5 }}
                />
                <Text style={{ ...font(400, 14, colors.textColor) }}>{item.name}</Text>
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
});
export default CountryModal;
