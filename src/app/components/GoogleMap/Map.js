import React, { createRef, useEffect, useState } from 'react';
import { Image, Linking, Platform, StyleSheet, TouchableOpacity, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { pos } from './getCurrentLocation';
import Icon from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { GoogleMaps } from '../../../assets/icons';
import { pixel } from '../../utils';

function Map({ propAdd, isDraggable = true, isEditable = true }) {
  const mapRef = createRef();

  const lat = pos?.latitude ? parseFloat(pos.latitude) : 0;
  const long = pos?.longitude ? parseFloat(pos.longitude) : 0;
  const [draggable, setDraggable] = useState(isDraggable);
  const [myMarker, setMyMarker] = useState({
    latitude: lat,
    longitude: long,
  });
  function handleMarker(e) {
    const coords = e.nativeEvent.coordinate;
    setMyMarker(coords);
  }
  useEffect(() => {
    if (propAdd) {
      setMyMarker({
        latitude: parseFloat(propAdd.latitude),
        longitude: parseFloat(propAdd.longitude),
      });
    }
  }, [propAdd]);

  const handleOpenMaps = (latitude, longitude) => {
    Linking.canOpenURL('comgooglemaps://').then((supported) => {
      if (supported) {
        Linking.openURL(`comgooglemaps://?q=${latitude},${longitude}`);
      } else {
        Linking.openURL(`https://www.google.com/maps?q=${latitude},${longitude}`);
      }
    });
  };

  useEffect(() => {
    if (myMarker && mapRef?.current) {
      mapRef.current.animateToRegion(
        {
          ...myMarker,
          latitudeDelta: 0.002,
          longitudeDelta: 0.002,
        },
        2000
      );
    }
  }, [myMarker]);
  return (
    <MapView
      ref={mapRef}
      style={{ ...StyleSheet.absoluteFillObject }}
      initialRegion={{
        ...myMarker,
        latitudeDelta: 0.002,
        longitudeDelta: 0.002,
      }}
      onPress={isEditable ? handleMarker : null}
      pitchEnabled={false}
      scrollEnabled={false}
      rotateEnabled={false}
    >
      {Platform.OS === 'android' ? (
        <Marker
          coordinate={{
            ...myMarker,
            latitudeDelta: 0.002,
            longitudeDelta: 0.002,
          }}
          draggable={isDraggable}
          onDragEnd={handleMarker}
        />
      ) : (
        <Marker
          coordinate={{
            ...myMarker,
            latitudeDelta: 0.002,
            longitudeDelta: 0.002,
          }}
          draggable={isDraggable}
          onDragEnd={handleMarker}
        >
          {isEditable ? (
            <Icon name="map-marker" size={25} color="red" />
          ) : (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Icon name="map-marker" size={25} color="red" />
              {Platform.OS == 'ios' && (
                <TouchableOpacity
                  onPress={() => handleOpenMaps(myMarker?.latitude, myMarker?.longitude)}
                  style={{ marginLeft: 10 }}
                >
                  <Image source={GoogleMaps} style={{ height: pixel(20), width: pixel(20) }} />
                </TouchableOpacity>
              )}
            </View>
          )}
        </Marker>
      )}
    </MapView>
  );
}

export default Map;
