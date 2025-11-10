import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

// Google Address parser
function getAddress(results) {
  try {
    var city = '',
      state = '',
      zip = '',
      country = '',
      formattedAddress = '';
    var lat;
    var lng;
    const address = results.address_components;
    for (var i = 0; i < address.length; i++) {
      var addr = address[i];
      const types = addr.types[0];
      // check if this entry in address_components has a type of country
      if (types === 'country') {country = addr.long_name;}
      else if (types === 'postal_code')
        // Zip
        {zip = addr.short_name;}
      else if (types === 'administrative_area_level_1') {
        // State
        state = addr.long_name;
      } else if (types === 'locality')
        // City
        {city = addr.long_name;}
    }
    // Formatting the address
    var _address = '';
    if (results.formatted_address != null) {
      _address = results.formatted_address;
      _address = _address.split(',');
      _address = _address.slice(0, -3);
      _address = _address.join(',');
    }
    var location = results.geometry.location;
    lat = location.lat;
    lng = location.lng;
    return {
      city,
      state,
      zip,
      country,
      address: _address,
      latitude: lat,
      longitude: lng,
    };
  } catch (error) {
    alert('Error', JSON.stringify(error));
    firebase.crashlytics().log('getAddress() failure');
    firebase.crashlytics().recordError(error);
  }
}
export default getAddress;
