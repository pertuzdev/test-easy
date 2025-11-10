import React, { useMemo } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, FlatList, View } from 'react-native';
// Utils
import DoctorDetailsBox from '../../../../components/detailBox/DoctorDetailsBox';
import { navigate } from '../../../../navigation/RouterServices';
import { useDispatch } from 'react-redux';
import { EmptyList } from '../../../../components';
import LoadingPerticularPage from '../../../../components/Loders/LoadingPerticularPage';
import { setDoctorId } from '../../../../redux/Appointment/AppointmentSlice';
import { ActivityIndicator } from 'react-native-paper';
import { colors, hp } from '../../../../utils';

function VerticalDoctorList({
  flatListContainer = {},
  screenNavigation = 'DoctorProfile',
  loading = false,
  doctorList = [],
  loadMore,
}) {
  const dispatch = useDispatch();
  const empty = doctorList.length === 0;
  const renderDoctorList = useMemo(() => doctorList, [doctorList]);
  let content;

  if (loading && empty) {
    content = <LoadingPerticularPage visible={loading} />;
  } else if (Array.isArray(doctorList) && empty) {
    content = <EmptyList title="No se encontró doctora" />;
  } else {
    content = (
      <FlatList
        removeClippedSubviews
        data={renderDoctorList}
        onEndReached={loadMore}
        onEndReachedThreshold={0.2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.flatListBox, flatListContainer]}
        style={{ gap: 20 }}
        renderItem={({ item }) => (
          <DoctorDetailsBox
            dataObject={item}
            onTap={async () => {
              await Promise.all([dispatch(setDoctorId(item?.id))]);
              navigate(screenNavigation);
            }}
          />
        )}
        ListFooterComponent={<ListFooter loading={loading} />}
      />
    );
  }
  return content;
}

const styles = StyleSheet.create({
  flatListBox: { gap: 20 },
  scrollBox: { width: '100%' },
});
VerticalDoctorList.propTypes = {
  flatListContainer: PropTypes.object,
  screenNavigation: PropTypes.string,
  loading: PropTypes.bool,
  doctorList: PropTypes.array,
  loadMore: PropTypes.func,
};

export default VerticalDoctorList;
function ListFooter({ loading }) {
  return (
    <View style={{ height: hp(80) }}>
      {loading && <ActivityIndicator color={colors.primaryColor} />}
    </View>
  );
}

ListFooter.propTypes = {
  loading: PropTypes.bool.isRequired,
};
