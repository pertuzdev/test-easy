import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import useApi from '../../../../services/ScreenAPI/useApi';
import { colors, pixel } from '../../../../utils';
import { LikeUnlikeIcon } from '../../../../components/CommonUseIcon';
import {
  addFavoriteProduct,
  deleteFavoriteProduct,
} from '../../../../services/ScreenAPI/ProductFavoriteAPI';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

function FavoriteItem({ item }) {
  const [isFavrouite, setIsFavrouite] = useState(false);
  const { userData } = useSelector((store) => store.loginSignupReducer);

  async function handleFavourite() {
    if (!isFavrouite) {
      setIsFavrouite(!isFavrouite);
      try {
        await addFavoriteProduct({
          product_id: item?.id,
          client: {
            external_id: userData?.external_id,
            email: userData?.email,
            first_name: userData?.first_name,
            last_name: userData?.last_name,
          },
        });
      } catch (error) {
        firebase.crashlytics().log('add favorite product item failed');
        firebase.crashlytics().recordError(error);
      }
    } else {
      try {
        await deleteFavoriteProduct({ itemId: item?.id, email: userData?.email });
      } catch (error) {
        firebase.crashlytics().log('remove favorite product error');
        firebase.crashlytics().recordError(error);
      }
      setIsFavrouite(!isFavrouite);
    }
  }

  const { data } = useApi(
    `favorites?external_id=${userData?.external_id}&email=${encodeURIComponent(userData?.email)}`
  );

  useEffect(() => {
    const favourites = data?.length && data.map((d) => d.id);
    if (favourites && favourites?.length) {
      setIsFavrouite(favourites?.includes(item.id));
    }
  }, [item, data]);
  return (
    <LikeUnlikeIcon
      containerStyle={{
        height: pixel(36),
        width: pixel(36),
        backgroundColor: colors.textInputColor,
        alignItems: 'center',
        justifyContent: 'center',
      }}
      iconSize={pixel(20)}
      liked={isFavrouite}
      onPress={handleFavourite}
      likeColor={colors.labColor}
    />
  );
}

export default FavoriteItem;
