import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { colors, font } from '../../utils';
import PropTypes from 'prop-types';
import { CustomCircleIcon } from '../CommonUseIcon';
import { ErrorItem } from '../../../assets/image';
import { RadioButton } from 'react-native-paper';
import { useTranslation } from 'react-i18next';  // Importa el hook

export default function UserDetailBox({
  userName,
  id,
  onTap,
  onDeletePress,
  imageSource,
  showDeleteIcon = true,
  isRadioButton = false,
  isChecked = false,
  age,
  sex,
  theme = 'light',
}) {
  const { t } = useTranslation();

  return (
    <TouchableOpacity
      style={theme === 'dark' ? [styles.boxContaner, { backgroundColor: colors.textInputColor }] : styles.boxContaner}
      onPress={onTap}>
      <Image
        source={imageSource ? { uri: imageSource } : ErrorItem}
        style={styles.imageContainer}
      />
      <View
        style={theme === 'dark' ? [styles.secondBoxStyle, { backgroundColor: colors.textInputColor }] : styles.secondBoxStyle}>
        <View style={{ gap: 3 }}>
          <View style={styles.nameBoxContanerStyle}>
            <Text style={styles.nameTextStyle}>{userName || ''}</Text>
          </View>
          {age && sex && (
            <>
              <View style={styles.descBoxStyle}>
                <Text style={styles.descTextStyle}>{t('user_detail_box.age')}: {age}</Text>
              </View>
              <View style={styles.descBoxStyle}>
                <Text style={styles.descTextStyle}>{t('user_detail_box.sex')}: {sex}</Text>
              </View>
            </>
          )}
          {!isRadioButton && (
            <View style={styles.descBoxStyle}>
              <Text style={styles.descTextStyle}>{t('user_detail_box.easymd_id')}: {id || '0000000000'}</Text>
            </View>
          )}
        </View>
      </View>

      {showDeleteIcon ? (
        <View style={{ position: 'absolute', right: 10, top: 12 }}>
          <CustomCircleIcon
            iconName={'trash-can-outline'}
            onPress={onDeletePress}
            iconColor={colors.whiteColor}
            containerStyle={{ backgroundColor: colors.primaryColor1 }}
          />
        </View>
      ) : null}
      {isRadioButton && (
        <View style={{ position: 'absolute', right: 10, bottom: '50%' }}>
          <RadioButton.Android
            status={isChecked ? 'checked' : 'unchecked'}
            color={colors.mainColor}
            onPress={onTap}
          />
        </View>
      )}
    </TouchableOpacity>
  );
}

UserDetailBox.propTypes = {
  userName: PropTypes.string,
  id: PropTypes.string,
  onTap: PropTypes.func,
  onDeletePress: PropTypes.func,
  imageSource: PropTypes.string,
  showDeleteIcon: PropTypes.bool,
  isRadioButton: PropTypes.bool,
  isChecked: PropTypes.bool,
  age: PropTypes.number,
  sex: PropTypes.string,
  theme: PropTypes.string,
};

const styles = StyleSheet.create({
  boxContaner: {
    width: '100%',
    backgroundColor: colors.boxColor,
    flexDirection: 'row',
    padding: 15,
    borderRadius: 10,
    gap: 10,
  },
  imageContainer: { height: 64, width: 64, backgroundColor: 'gray', borderRadius: 10 },
  secondBoxStyle: { flex: 1, backgroundColor: colors.boxColor, gap: 15 },
  nameBoxContanerStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 5,
  },
  nameTextStyle: {
    ...font(600, 14, colors.primaryColor1),
    width: '70%',
  },
  descBoxStyle: { flexDirection: 'row', justifyContent: 'space-between', gap: 5 },
  descTextStyle: { ...font(400, 12, colors.descriptionColor), width: '70%' },
});
