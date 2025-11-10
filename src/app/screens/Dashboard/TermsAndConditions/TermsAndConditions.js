import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { ScrollView } from 'react-native-virtualized-view';
// components
import GenericModal from '../../../components/GenericModal/GenericModal';
// router
import { goBack } from '../../../navigation/RouterServices';
// utils
import { colors, font, hp, wp } from '../../../utils';

import { TERMS } from './data';
import { useTranslation } from 'react-i18next';

const TermsAndConditions = () => {
  const [isModalVisible, setModalVisible] = useState(true);
  const { t } = useTranslation();

  const handleCloseModal = () => {
    setModalVisible(false);
    goBack();
  };

  const renderParagraph = (element, elementIndex) => (
    <Text key={elementIndex} style={styles.paragraph}>
      {element}
    </Text>
  );

  const renderTermsItem = ({ item, index }) => (
    <View key={index} style={styles.index}>
      <Text style={styles.title}>{item.title}</Text>
      <View>{item.paragraphs.map(renderParagraph)}</View>
    </View>
  );

  return (
    <GenericModal isModalVisible={isModalVisible} onClose={handleCloseModal}>
      <View style={styles.header}>
        <Text style={styles.headerText}>
          {t('terms.title')}
        </Text>
      </View>
      <ScrollView style={styles.mainContainer}>
        <FlatList data={TERMS} renderItem={renderTermsItem} />
      </ScrollView>
    </GenericModal>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  header: {
    paddingVertical: hp(10),
    borderBottomWidth: 0.5,
    marginHorizontal: wp(10),
    borderColor: colors.descriptionColor,
  },
  headerText: {
    ...font(600, 20, colors.primaryColor1),
    alignSelf: 'center',
    textAlign: 'center',
  },
  index: {
    flex: 1,
    paddingHorizontal: wp(33),
    paddingVertical: hp(10),
  },
  title: {
    ...font(600, 16, colors.textColor),
  },
  paragraph: {
    paddingVertical: hp(5),
    ...font(400, 14, colors.descriptionColor),
  },
});

export default TermsAndConditions;
