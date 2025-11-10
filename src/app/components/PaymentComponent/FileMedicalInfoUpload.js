import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, font, hp, pixel, wp } from '../../utils';
import { AttachIcon } from '../../../assets/icons';
import { ScrollView } from 'react-native-gesture-handler';
import { CloseIconCircle } from '../CommonUseIcon';
import { useDispatch, useSelector } from 'react-redux';
import { setUploadedFilesURLS } from '../../redux/Cart/CartSlice';

function FileMedicalInfoUpload({
  title = 'Añade un archivo',
  discription = ' (Recetas medicas, Rayos X, etc.)',
  showAttachFileIcon = true,
  pickDocument,
  filesLoading,
}) {
  const { uploadedFilesURLS } = useSelector((store) => store.cartReducer);
  const dispatch = useDispatch();
  function removeFile(file) {
    dispatch(setUploadedFilesURLS(uploadedFilesURLS.filter((f) => f != file)));
  }

  const onClose = () => {};

  return (
    <>
      <View style={styles.container}>
        <View style={styles.detailsContainer}>
          <Text style={styles.titleText}>{title}</Text>
          {Array.isArray(uploadedFilesURLS) && uploadedFilesURLS.length > 0 ? (
            <ScrollView style={{ maxHeight: hp(200) }}>
              <View
                style={{
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  width: '95%',
                  gap: 2,
                  justifyContent: 'space-between',
                }}
              >
                {uploadedFilesURLS &&
                  uploadedFilesURLS.map((file, index) => {
                    return (
                      <TouchableOpacity key={index} style={styles.pill}>
                        <Text
                          style={{ ...font(400, 12, colors.primaryColor1), width: '80%' }}
                          numberOfLines={1}
                        >
                          {file.split('/').pop()}
                        </Text>

                        <CloseIconCircle
                          iconSize={14}
                          style={{ marginLeft: 5 }}
                          onPress={() => {
                            removeFile(file);
                          }}
                        />
                      </TouchableOpacity>
                    );
                  })}
              </View>
            </ScrollView>
          ) : (
            <Text style={[styles.titleText, { ...font(400, 14, colors.descriptionColor) }]}>
              {discription}
            </Text>
          )}
        </View>
        {filesLoading ? (
          <View style={styles.arrowContainer}>
            <ActivityIndicator color={colors.primaryColor1} size={'small'} />
          </View>
        ) : showAttachFileIcon ? (
          <TouchableOpacity
            style={styles.arrowContainer}
            onPress={() => {
              pickDocument(uploadedFilesURLS, onClose);
            }}
          >
            <AttachIcon />
          </TouchableOpacity>
        ) : null}
      </View>
    </>
  );
}

export default FileMedicalInfoUpload;

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: wp(5),
    height: pixel(24),
    borderRadius: pixel(20),
    borderWidth: 1,
    borderColor: colors.mainColor,
    backgroundColor: colors.boxColor,
    justifyContent: 'space-around',
    alignItems: 'center',
    marginVertical: 6,
    flexDirection: 'row',
    width: '47%',
  },
  btn: {
    backgroundColor: colors.primaryColor,
    marginHorizontal: 20,
    width: pixel(40),
    height: pixel(40),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: pixel(10),
  },
  input: {
    backgroundColor: '#fff',
    padding: 10,
    marginVertical: 5,
    minHeight: hp(36),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    maxHeight: 200,
  },
  file_upload: {
    marginVertical: 4,
    backgroundColor: '#fff',
    paddingVertical: 10,
    borderRadius: 10,
    width: '100%',
    paddingHorizontal: 10,
  },

  //
  numberOfCount: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    width: '100%',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.mainColor,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  detailsContainer: {
    gap: 10,
    width: '90%',
  },
  titleText: {
    ...font(600, 14, colors.primaryColor1),
  },
  dataContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  itemContainer: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 15,
    marginBottom: 5,
    backgroundColor: colors.textInputColor,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemText: {
    ...font(400, 13, colors.descriptionColor),
  },
  arrowContainer: {
    height: pixel(38),
    width: pixel(38),
    borderRadius: pixel(38),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.textInputColor,
  },
  arrowIcon: {
    color: colors.primaryColor1,
    fontSize: pixel(30),
  },
});
