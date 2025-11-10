import { StyleSheet } from 'react-native';
import { colors, wp, font } from '../../../../utils';

const styles = StyleSheet.create({
  containerAddress: {
    backgroundColor: colors.clinicasMainColor,
    paddingHorizontal: wp(17),
    marginHorizontal: wp(20),
    borderRadius: 10,
    paddingVertical: 10,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  houseLeftStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: wp(5),
  },
  arrowRightStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: wp(5),
  },
  container: {
    marginBottom: 10,
  },
  searchTitle: {
    ...font(400, 18, colors.descriptionColor),
  },
  searching: {
    ...font(600, 14),
    textAlign: 'center',
    marginVertical: 10,
  },
  searchBox: {
    height: 45,
    borderRadius: 20,
    backgroundColor: colors.backgroundColor,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  emptyBox: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '90%',
    padding: 10,
  },
});

export {
  styles,
};
